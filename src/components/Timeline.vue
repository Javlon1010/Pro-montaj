<template>
  <div class="timeline">
    <div class="timeline-header">
      <h3><i class="fas fa-stream"></i> Vaqt Jadvali</h3>
      <span class="clip-count">{{ clips.length }} ta klip</span>
    </div>
    
    <div class="timeline-tracks" ref="timelineTracks">
      <div 
        v-for="clip in clips" 
        :key="clip.id"
        class="timeline-clip"
        :style="{ width: calculateWidth(clip.duration) }"
        draggable="true"
        @dragstart="onDragStart($event, clip.id)"
        @dragover.prevent
        @drop="onDrop($event, clip.id)"
      >
        <div class="clip-header">
          <span class="clip-type">
            <i :class="getClipIcon(clip.type)"></i>
          </span>
          <button @click="removeClip(clip.id)" class="clip-remove">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="clip-preview">
          {{ clip.type === 'video' ? '🎬' : '🎵' }}
        </div>
        <div class="clip-info">
          <div class="clip-duration">{{ formatDuration(clip.duration) }}</div>
          <div v-if="clip.effects.length > 0" class="clip-effects">
            <i class="fas fa-magic"></i> {{ clip.effects.length }}
          </div>
        </div>
      </div>
    </div>
    
    <div class="timeline-controls">
      <button @click="zoomIn" class="control-btn">
        <i class="fas fa-search-plus"></i>
      </button>
      <button @click="zoomOut" class="control-btn">
        <i class="fas fa-search-minus"></i>
      </button>
      <div class="timeline-ruler">
        <div 
          v-for="mark in timeMarks" 
          :key="mark"
          class="time-mark"
          :style="{ left: (mark * zoomLevel) + 'px' }"
        >
          {{ formatTime(mark) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Timeline',
  props: {
    clips: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      zoomLevel: 50,
      draggedClipId: null,
      timeMarks: []
    }
  },
  methods: {
    calculateWidth(duration) {
      return (duration * this.zoomLevel) + 'px'
    },
    formatDuration(seconds) {
      const mins = Math.floor(seconds / 60)
      const secs = Math.floor(seconds % 60)
      return `${mins}m ${secs}s`
    },
    formatTime(seconds) {
      const mins = Math.floor(seconds / 60)
      const secs = Math.floor(seconds % 60)
      return `${mins}:${secs.toString().padStart(2, '0')}`
    },
    getClipIcon(type) {
      return type === 'video' ? 'fas fa-video' : 'fas fa-music'
    },
    removeClip(id) {
      this.$emit('remove', id)
    },
    zoomIn() {
      this.zoomLevel = Math.min(this.zoomLevel + 10, 200)
    },
    zoomOut() {
      this.zoomLevel = Math.max(this.zoomLevel - 10, 20)
    },
    onDragStart(event, clipId) {
      this.draggedClipId = clipId
      event.dataTransfer.setData('text/plain', clipId)
    },
    onDrop(event, targetClipId) {
      event.preventDefault()
      if (this.draggedClipId && this.draggedClipId !== targetClipId) {
        const newClips = [...this.clips]
        const draggedIndex = newClips.findIndex(c => c.id === this.draggedClipId)
        const targetIndex = newClips.findIndex(c => c.id === targetClipId)
        
        const [draggedClip] = newClips.splice(draggedIndex, 1)
        newClips.splice(targetIndex, 0, draggedClip)
        
        this.$emit('reorder', newClips)
      }
    },
    generateTimeMarks() {
      const totalDuration = this.clips.reduce((sum, clip) => sum + clip.duration, 0)
      const marks = []
      for (let i = 0; i <= totalDuration; i += 5) {
        marks.push(i)
      }
      this.timeMarks = marks
    }
  },
  watch: {
    clips: {
      deep: true,
      handler() {
        this.generateTimeMarks()
      }
    }
  },
  mounted() {
    this.generateTimeMarks()
  }
}
</script>

<style scoped>
.timeline {
  background: #0f172a;
  border-radius: 12px;
  padding: 1.5rem;
  height: 300px;
  display: flex;
  flex-direction: column;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #334155;
}

.timeline-header h3 {
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.clip-count {
  background: #334155;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
}

.timeline-tracks {
  flex: 1;
  background: #1e293b;
  border-radius: 8px;
  padding: 1rem;
  overflow-x: auto;
  display: flex;
  gap: 0.5rem;
  min-height: 150px;
}

.timeline-clip {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 6px;
  padding: 0.75rem;
  min-width: 80px;
  cursor: move;
  transition: transform 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.timeline-clip:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.clip-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.clip-type {
  font-size: 0.875rem;
}

.clip-remove {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.75rem;
  transition: background 0.2s ease;
}

.clip-remove:hover {
  background: rgba(239, 68, 68, 0.8);
}

.clip-preview {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
}

.clip-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.7);
}

.clip-effects {
  background: rgba(168, 85, 247, 0.2);
  padding: 0.125rem 0.5rem;
  border-radius: 10px;
}

.timeline-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #334155;
}

.control-btn {
  background: #334155;
  border: none;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.3s ease;
}

.control-btn:hover {
  background: #475569;
}

.timeline-ruler {
  flex: 1;
  height: 30px;
  background: #1e293b;
  border-radius: 4px;
  position: relative;
  overflow-x: auto;
}

.time-mark {
  position: absolute;
  top: 0;
  height: 100%;
  width: 1px;
  background: #475569;
  font-size: 0.75rem;
  color: #94a3b8;
  padding-left: 4px;
}
</style>