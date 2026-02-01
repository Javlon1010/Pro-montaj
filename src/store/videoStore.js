import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useVideoStore = defineStore('video', () => {
  const videos = ref([])
  const currentProject = ref(null)
  const timelineClips = ref([])
  const effects = ref([])

  const totalDuration = computed(() => {
    return timelineClips.value.reduce((sum, clip) => sum + (clip.duration || 0), 0)
  })

  const addVideo = (video) => {
    videos.value.push(video)
  }

  const addClip = (clip) => {
    timelineClips.value.push(clip)
  }

  const removeClip = (index) => {
    timelineClips.value.splice(index, 1)
  }

  const reorderClips = (oldIndex, newIndex) => {
    const clip = timelineClips.value.splice(oldIndex, 1)[0]
    timelineClips.value.splice(newIndex, 0, clip)
  }

  const applyEffect = (clipIndex, effect) => {
    if (timelineClips.value[clipIndex]) {
      timelineClips.value[clipIndex].effects = timelineClips.value[clipIndex].effects || []
      timelineClips.value[clipIndex].effects.push(effect)
    }
  }

  const clearProject = () => {
    videos.value = []
    timelineClips.value = []
    currentProject.value = null
    effects.value = []
  }

  return {
    videos,
    currentProject,
    timelineClips,
    effects,
    totalDuration,
    addVideo,
    addClip,
    removeClip,
    reorderClips,
    applyEffect,
    clearProject
  }
})

export default useVideoStore
