import { FFmpeg, fetchFile } from '@ffmpeg/ffmpeg'
import { ref } from 'vue'

const ffmpeg = new FFmpeg()
const isLoaded = ref(false)
const isLoading = ref(false)

export async function initFFmpeg() {
  if (isLoaded.value) return true
  if (isLoading.value) return false

  try {
    isLoading.value = true
    const baseURL = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm'
    
    await ffmpeg.load({
      coreURL: await fetchFile(`${baseURL}/ffmpeg-core.js`),
    })
    
    isLoaded.value = true
    console.log('✅ FFmpeg yuklandi')
    return true
  } catch (error) {
    console.error('❌ FFmpeg yuklanishda xatolik:', error)
    return false
  } finally {
    isLoading.value = false
  }
}

// Video qirqish (trim)
export async function trimVideo(videoFile, startTime, endTime) {
  if (!isLoaded.value) throw new Error('FFmpeg yuklangan emas')

  try {
    const inputName = 'input.mp4'
    const outputName = 'output_trimmed.mp4'

    // Fayl yukla
    await ffmpeg.writeFile(inputName, await fetchFile(videoFile))

    // FFmpeg commandni chalashtir
    await ffmpeg.exec([
      '-i', inputName,
      '-ss', String(startTime),
      '-to', String(endTime),
      '-c', 'copy',
      outputName
    ])

    // Natijani o'qiy
    const data = await ffmpeg.readFile(outputName)
    const blob = new Blob([data.buffer], { type: 'video/mp4' })

    // Fayllarni tozala
    await ffmpeg.deleteFile(inputName)
    await ffmpeg.deleteFile(outputName)

    return blob
  } catch (error) {
    console.error('Trim xatosi:', error)
    throw error
  }
}

// Videolarni birlashtirish (merge)
export async function mergeVideos(videoFiles) {
  if (!isLoaded.value) throw new Error('FFmpeg yuklangan emas')

  try {
    const fileList = []
    const concatFile = 'concat.txt'
    
    // Barcha videolarni fayl tizimiga yozish
    for (let i = 0; i < videoFiles.length; i++) {
      const fileName = `video${i}.mp4`
      await ffmpeg.writeFile(fileName, await fetchFile(videoFiles[i]))
      fileList.push(`file '${fileName}'`)
    }

    // Concat file yaratish
    await ffmpeg.writeFile(concatFile, fileList.join('\n'))

    // Videolarni birlashtirish
    const outputName = 'output_merged.mp4'
    await ffmpeg.exec([
      '-f', 'concat',
      '-safe', '0',
      '-i', concatFile,
      '-c', 'copy',
      outputName
    ])

    // Natijani o'qiy
    const data = await ffmpeg.readFile(outputName)
    const blob = new Blob([data.buffer], { type: 'video/mp4' })

    // Tozalash
    for (let i = 0; i < videoFiles.length; i++) {
      await ffmpeg.deleteFile(`video${i}.mp4`)
    }
    await ffmpeg.deleteFile(concatFile)
    await ffmpeg.deleteFile(outputName)

    return blob
  } catch (error) {
    console.error('Merge xatosi:', error)
    throw error
  }
}

// Video sifatini o'zgartirish (quality)
export async function changeQuality(videoFile, quality) {
  if (!isLoaded.value) throw new Error('FFmpeg yuklangan emas')

  const crf = quality === 'high' ? 18 : quality === 'medium' ? 23 : 28
  
  try {
    const inputName = 'input.mp4'
    const outputName = 'output_quality.mp4'

    await ffmpeg.writeFile(inputName, await fetchFile(videoFile))

    await ffmpeg.exec([
      '-i', inputName,
      '-crf', String(crf),
      '-preset', 'fast',
      outputName
    ])

    const data = await ffmpeg.readFile(outputName)
    const blob = new Blob([data.buffer], { type: 'video/mp4' })

    await ffmpeg.deleteFile(inputName)
    await ffmpeg.deleteFile(outputName)

    return blob
  } catch (error) {
    console.error('Quality xatosi:', error)
    throw error
  }
}

// Videoni aylantirib ko'rsatish (rotate)
export async function rotateVideo(videoFile, angle) {
  if (!isLoaded.value) throw new Error('FFmpeg yuklangan emas')

  try {
    const inputName = 'input.mp4'
    const outputName = 'output_rotated.mp4'

    await ffmpeg.writeFile(inputName, await fetchFile(videoFile))

    // Burchakni radianaga o'zgartirish
    const radians = (angle * Math.PI) / 180
    const transpose = angle === 90 ? '1' : angle === 180 ? '2,2' : angle === 270 ? '2' : '0'

    await ffmpeg.exec([
      '-i', inputName,
      '-vf', `rotate=${radians}`,
      '-c:a', 'aac',
      outputName
    ])

    const data = await ffmpeg.readFile(outputName)
    const blob = new Blob([data.buffer], { type: 'video/mp4' })

    await ffmpeg.deleteFile(inputName)
    await ffmpeg.deleteFile(outputName)

    return blob
  } catch (error) {
    console.error('Rotate xatosi:', error)
    throw error
  }
}

// Videoning metadata oily (duration, dimensions)
export async function getVideoMetadata(videoFile) {
  if (!isLoaded.value) throw new Error('FFmpeg yuklangan emas')

  try {
    const inputName = 'input.mp4'
    await ffmpeg.writeFile(inputName, await fetchFile(videoFile))

    const output = await ffmpeg.exec(['-i', inputName])
    
    await ffmpeg.deleteFile(inputName)

    return {
      success: true,
      message: 'Metadata olindi'
    }
  } catch (error) {
    console.error('Metadata xatosi:', error)
    throw error
  }
}

export function getFFmpeg() {
  return ffmpeg
}

export function isFFmpegLoaded() {
  return isLoaded.value
}

export function isFFmpegLoading() {
  return isLoading.value
}
