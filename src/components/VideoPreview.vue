<template>
  <div class="video-preview">
    <div class="preview-header">
      <h3><i class="fas fa-eye"></i> Oldindan Ko'rish</h3>
      <div class="preview-controls">
        <button @click="toggleFullscreen" class="control-btn">
          <i class="fas fa-expand"></i>
        </button>
      </div>
    </div>
    
    <div class="preview-container" ref="previewContainer">
      <div v-if="!videoUrl" class="no-video">
        <i class="fas fa-video-slash"></i>
        <p>Video tanlanmagan</p>
        <p class="hint">Media kutubxonasidan video tanlang yoki yuklang</p>
      </div>
      <video 
        v-else
        :src="videoUrl"
        controls
        class="preview-video"
        ref="videoElement"
      ></video>
      
      <div v-if="videoUrl" class="preview-info">
        <div class="info-item">
          <span>Format:</span>
          <span>{{ getFileFormat(videoUrl) }}</span>
        </div>
        <div class="info-item">
          <span>O'lcham:</span>
          <span>{{ getVideoDimensions() }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VideoPreview',
  props: {
    videoUrl: {
      type: String,
      default: null
    }
  },
  methods: {
    toggleFullscreen() {
      const container = this.$refs.previewContainer
      if (!document.fullscreenElement) {
        container.requestFullscreen().catch(err => {
          console.error('Fullscreen error:', err)
        })
      } else {
        document.exitFullscreen()
      }
    },
    getFileFormat(url) {
      const extension = url.split('.').pop().toLowerCase()
      return extension.toUpperCase()
    },
    getVideoDimensions() {
      const video = this.$refs.videoElement
      if (video && video.videoWidth) {
        return `${video.videoWidth}×${video.videoHeight}`
      }
      return 'Noma\'lum'
    }
  },
  watch: {
    videoUrl(newUrl) {
      if (newUrl && this.$refs.videoElement) {
        this.$refs.videoElement.load()
      }
    }
  }
}
</script>

<style scoped>
.video-preview {
  background: #0f172a;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  height: 350px;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #334155;
}

.preview-header h3 {
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.preview-controls {
  display: flex;
  gap: 0.5rem;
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

.preview-container {
  flex: 1;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
}

.no-video {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: #94a3b8;
  text-align: center;
  padding: 2rem;
}

.no-video i {
  font-size: 4rem;
  opacity: 0.3;
}

.no-video p {
  font-size: 1.1rem;
}

.no-video .hint {
  font-size: 0.875rem;
  opacity: 0.7;
}

.preview-video {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #000;
}

.preview-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.8);
  padding: 0.75rem 1rem;
  display: flex;
  gap: 2rem;
  font-size: 0.875rem;
}

.preview-info .info-item {
  display: flex;
  gap: 0.5rem;
}

.preview-info span:first-child {
  color: #94a3b8;
}

.preview-info span:last-child {
  font-weight: 600;
  color: white;
}
</style>