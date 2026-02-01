<template>
  <div class="video-editor">
    <div class="editor-tools">
      <button @click="togglePlay" class="tool-btn">
        <i :class="isPlaying ? 'fas fa-pause' : 'fas fa-play'"></i>
        {{ isPlaying ? 'Toxtash' : 'Oynatish' }}
      </button>
      
      <div class="trim-controls">
        <input 
          type="range" 
          v-model="trimStart" 
          min="0" 
          :max="duration" 
          step="0.1"
          class="trim-slider"
        >
        <button @click="applyTrim" class="tool-btn">
          <i class="fas fa-cut"></i> Kesish
        </button>
      </div>
      
      <div class="split-controls">
        <input 
          type="number" 
          v-model="splitTime" 
          min="0" 
          :max="duration" 
          step="0.1"
          placeholder="Vaqt (soniya)"
          class="time-input"
        >
        <button @click="splitVideo" class="tool-btn">
          <i class="fas fa-code-branch"></i> Bo'lish
        </button>
      </div>
      
      <div class="crop-controls">
        <select v-model="cropRatio" class="ratio-select">
          <option value="16:9">16:9</option>
          <option value="4:3">4:3</option>
          <option value="1:1">1:1</option>
          <option value="9:16">9:16 (Vertikal)</option>
        </select>
        <button @click="applyCrop" class="tool-btn">
          <i class="fas fa-crop"></i> Kesish
        </button>
      </div>
    </div>
    
    <div class="video-container" ref="videoContainer">
      <video 
        ref="videoPlayer"
        :src="videoSrc"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMetadata"
        class="video-preview"
      ></video>
      
      <div class="video-overlay">
        <div class="current-time">{{ formatTime(currentTime) }}</div>
        <div class="video-duration">{{ formatTime(duration) }}</div>
      </div>
    </div>
    
    <div class="editor-progress">
      <input 
        type="range" 
        v-model="currentTime" 
        min="0" 
        :max="duration" 
        step="0.1"
        class="progress-slider"
        @input="seekVideo"
      >
    </div>
  </div>
</template>

<script>
export default {
  name: 'VideoEditor',
  props: {
    videoSrc: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      trimStart: 0,
      trimEnd: 0,
      splitTime: 0,
      cropRatio: '16:9'
    }
  },
  methods: {
    togglePlay() {
      if (this.videoSrc) {
        const video = this.$refs.videoPlayer
        if (this.isPlaying) {
          video.pause()
        } else {
          video.play()
        }
        this.isPlaying = !this.isPlaying
      }
    },
    onTimeUpdate() {
      this.currentTime = this.$refs.videoPlayer.currentTime
    },
    onLoadedMetadata() {
      this.duration = this.$refs.videoPlayer.duration
      this.trimEnd = this.duration
    },
    applyTrim() {
      this.$emit('trim', {
        start: this.trimStart,
        end: this.trimEnd
      })
    },
    splitVideo() {
      this.$emit('split', this.splitTime)
    },
    applyCrop() {
      this.$emit('crop', this.cropRatio)
    },
    seekVideo() {
      this.$refs.videoPlayer.currentTime = this.currentTime
    },
    formatTime(seconds) {
      const mins = Math.floor(seconds / 60)
      const secs = Math.floor(seconds % 60)
      return `${mins}:${secs.toString().padStart(2, '0')}`
    }
  },
  watch: {
    videoSrc() {
      this.isPlaying = false
      this.currentTime = 0
      if (this.$refs.videoPlayer) {
        this.$refs.videoPlayer.load()
      }
    }
  }
}
</script>

<style scoped>
.video-editor {
  background: #0f172a;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
}

.editor-tools {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.tool-btn {
  background: #334155;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background 0.3s ease;
}

.tool-btn:hover {
  background: #475569;
}

.trim-slider, .progress-slider {
  width: 200px;
  height: 6px;
  -webkit-appearance: none;
  background: #475569;
  border-radius: 3px;
  outline: none;
}

.trim-slider::-webkit-slider-thumb,
.progress-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
}

.time-input, .ratio-select {
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #475569;
  background: #1e293b;
  color: white;
  width: 120px;
}

.video-container {
  position: relative;
  width: 100%;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 1rem;
}

.video-preview {
  width: 100%;
  max-height: 400px;
  display: block;
}

.video-overlay {
  position: absolute;
  bottom: 10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 1rem;
  color: white;
  font-size: 0.875rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
}

.editor-progress {
  padding: 0 1rem;
}

.progress-slider {
  width: 100%;
}
</style>