import {
  trimVideo,
  mergeVideos,
  changeQuality,
  rotateVideo,
  getVideoMetadata,
  initFFmpeg
} from './ffmpegService'

class VideoService {
  constructor() {
    this.videoElement = null
  }

  async loadFFmpeg() {
    try {
      await initFFmpeg()
      return true
    } catch (error) {
      console.error('FFmpeg yuklanishda xatolik:', error)
      return false
    }
  }

  async trimVideo(file, startTime, endTime) {
    const blob = await trimVideo(file, startTime, endTime)
    return blob
  }

  async mergeVideos(files) {
    const blob = await mergeVideos(files)
    return blob
  }

  async applyFilter(videoBlob, filter) {
    // Filter uchun FFmpeg komandasi
    if (!this.videoElement) {
      this.videoElement = document.createElement('video')
    }
    // Bu client-side dagi canvas based filters bilan ishlanadi
    return videoBlob
  }

  async extractAudio(videoBlob) {
    // Audio ekstraktlash
    return videoBlob
  }

  async addWatermark(videoBlob, watermarkText) {
    // Watermark qo'shish
    return videoBlob
  }

  async getVideoInfo(file) {
    return new Promise((resolve) => {
      const video = document.createElement('video')
      video.preload = 'metadata'
      
      video.onloadedmetadata = () => {
        resolve({
          duration: video.duration,
          width: video.videoWidth,
          height: video.videoHeight,
          size: file.size,
          type: file.type
        })
      }
      
      video.src = URL.createObjectURL(file)
    })
  }

  createThumbnail(videoUrl, time = 0) {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video')
      video.crossOrigin = 'anonymous'
      
      video.addEventListener('loadeddata', () => {
        video.currentTime = time
      })
      
      video.addEventListener('seeked', () => {
        const canvas = document.createElement('canvas')
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        
        const ctx = canvas.getContext('2d')
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
        
        canvas.toBlob((blob) => {
          resolve(blob)
        }, 'image/jpeg')
      })
      
      video.addEventListener('error', reject)
      
      video.src = videoUrl
    })
  }
}

export default new VideoService()