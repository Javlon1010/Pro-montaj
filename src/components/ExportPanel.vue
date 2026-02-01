<template>
  <div class="export-panel">
    <div class="export-header">
      <h3><i class="fas fa-download"></i> Eksport Qilish</h3>
    </div>
    
    <div class="export-settings">
      <div class="setting-group">
        <label class="setting-label">
          <i class="fas fa-file-video"></i> Format
        </label>
        <select v-model="exportSettings.format" class="setting-select">
          <option value="mp4">MP4</option>
          <option value="avi">AVI</option>
          <option value="mov">MOV</option>
          <option value="webm">WebM</option>
        </select>
      </div>
      
      <div class="setting-group">
        <label class="setting-label">
          <i class="fas fa-expand-alt"></i> O'lcham
        </label>
        <select v-model="exportSettings.resolution" class="setting-select">
          <option value="4k">4K (3840x2160)</option>
          <option value="1080p">1080p (1920x1080)</option>
          <option value="720p">720p (1280x720)</option>
          <option value="480p">480p (854x480)</option>
        </select>
      </div>
      
      <div class="setting-group">
        <label class="setting-label">
          <i class="fas fa-tachometer-alt"></i> Sifati
        </label>
        <select v-model="exportSettings.quality" class="setting-select">
          <option value="high">Yuqori</option>
          <option value="medium">O'rta</option>
          <option value="low">Past</option>
        </select>
      </div>
      
      <div class="setting-group">
        <label class="setting-label">
          <i class="fas fa-music"></i> Audio Bitrate
        </label>
        <select v-model="exportSettings.audioBitrate" class="setting-select">
          <option value="320">320 kbps</option>
          <option value="256">256 kbps</option>
          <option value="192">192 kbps</option>
          <option value="128">128 kbps</option>
        </select>
      </div>
      
      <div class="duration-info">
        <div class="info-item">
          <span class="info-label">Umumiy davomiylik:</span>
          <span class="info-value">{{ formatDuration(duration) }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Taxminiy hajm:</span>
          <span class="info-value">{{ calculateFileSize() }}</span>
        </div>
      </div>
    </div>
    
    <button @click="startExport" class="export-btn">
      <i class="fas fa-rocket"></i> Eksportni Boshlash
    </button>
  </div>
</template>

<script>
export default {
  name: 'ExportPanel',
  props: {
    duration: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      exportSettings: {
        format: 'mp4',
        resolution: '1080p',
        quality: 'high',
        audioBitrate: '320'
      }
    }
  },
  methods: {
    formatDuration(seconds) {
      const mins = Math.floor(seconds / 60)
      const secs = Math.floor(seconds % 60)
      return `${mins} daqiqa ${secs} soniya`
    },
    calculateFileSize() {
      const baseSize = this.duration * 5
      const multipliers = {
        '4k': 4,
        '1080p': 2,
        '720p': 1,
        '480p': 0.5
      }
      const multiplier = multipliers[this.exportSettings.resolution] || 1
      const sizeMB = Math.round(baseSize * multiplier)
      return `${sizeMB} MB`
    },
    startExport() {
      this.$emit('export', this.exportSettings)
    }
  }
}
</script>

<style scoped>
.export-panel {
  background: #0f172a;
  border-radius: 12px;
  padding: 1.5rem;
  height: 400px;
  display: flex;
  flex-direction: column;
}

.export-header {
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #334155;
}

.export-header h3 {
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.export-settings {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.setting-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.setting-label {
  font-size: 0.875rem;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.setting-select {
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid #475569;
  background: #1e293b;
  color: white;
  font-size: 0.875rem;
  cursor: pointer;
  transition: border-color 0.3s ease;
}

.setting-select:focus {
  outline: none;
  border-color: #3b82f6;
}

.duration-info {
  margin-top: 1rem;
  padding: 1rem;
  background: #1e293b;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-label {
  font-size: 0.875rem;
  color: #94a3b8;
}

.info-value {
  font-weight: 600;
  color: white;
}

.export-btn {
  background: linear-gradient(135deg, #10b981, #3b82f6);
  color: white;
  padding: 1rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  margin-top: 1rem;
}

.export-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
}

.export-btn:active {
  transform: translateY(0);
}
</style>