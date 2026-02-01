<template>
  <div class="media-library">
    <div class="library-header">
      <h3><i class="fas fa-photo-video"></i> Media Kutubxonasi</h3>
      <button @click="openFilePicker" class="upload-btn">
        <i class="fas fa-upload"></i> Yuklash
      </button>
    </div>
    
    <div class="media-tabs">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        :class="['tab-btn', { active: activeTab === tab.id }]"
        @click="activeTab = tab.id"
      >
        <i :class="tab.icon"></i> {{ tab.label }}
      </button>
    </div>
    
    <div class="media-grid">
      <div 
        v-for="item in filteredMedia"
        :key="item.id"
        class="media-item"
        @click="selectMedia(item)"
      >
        <div class="media-preview">
          <i v-if="item.type === 'video'" class="fas fa-video"></i>
          <i v-else-if="item.type === 'audio'" class="fas fa-music"></i>
          <i v-else class="fas fa-image"></i>
        </div>
        <div class="media-info">
          <div class="media-name">{{ item.name }}</div>
          <div class="media-duration" v-if="item.duration">
            {{ formatDuration(item.duration) }}
          </div>
        </div>
      </div>
      
      <div class="empty-state" v-if="filteredMedia.length === 0">
        <i class="fas fa-inbox"></i>
        <p>Media fayllar topilmadi</p>
        <button @click="openFilePicker" class="btn-primary">
          <i class="fas fa-plus"></i> Fayl qo'shish
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MediaLibrary',
  data() {
    return {
      activeTab: 'all',
      mediaItems: [
        {
          id: 1,
          name: 'Namuna Video 1',
          type: 'video',
          src: 'sample1.mp4',
          duration: 30
        },
        {
          id: 2,
          name: 'Fon Musiqasi',
          type: 'audio',
          src: 'background.mp3',
          duration: 120
        },
        {
          id: 3,
          name: 'Namuna Video 2',
          type: 'video',
          src: 'sample2.mp4',
          duration: 45
        },
        {
          id: 4,
          name: 'Effekt Musiqasi',
          type: 'audio',
          src: 'effect.mp3',
          duration: 15
        }
      ],
      tabs: [
        { id: 'all', label: 'Hammasi', icon: 'fas fa-th' },
        { id: 'video', label: 'Videolar', icon: 'fas fa-video' },
        { id: 'audio', label: 'Audio', icon: 'fas fa-music' },
        { id: 'image', label: 'Rasmlar', icon: 'fas fa-image' }
      ]
    }
  },
  computed: {
    filteredMedia() {
      if (this.activeTab === 'all') return this.mediaItems
      return this.mediaItems.filter(item => item.type === this.activeTab)
    }
  },
  methods: {
    openFilePicker() {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'video/*,audio/*,image/*'
      input.multiple = true
      input.onchange = (e) => {
        const files = Array.from(e.target.files)
        files.forEach((file, index) => {
          const newItem = {
            id: Date.now() + index,
            name: file.name,
            type: this.getFileType(file.type),
            src: URL.createObjectURL(file),
            duration: null
          }
          this.mediaItems.unshift(newItem)
        })
      }
      input.click()
    },
    getFileType(mimeType) {
      if (mimeType.startsWith('video/')) return 'video'
      if (mimeType.startsWith('audio/')) return 'audio'
      if (mimeType.startsWith('image/')) return 'image'
      return 'other'
    },
    selectMedia(item) {
      this.$emit('select-media', item)
    },
    formatDuration(seconds) {
      const mins = Math.floor(seconds / 60)
      const secs = Math.floor(seconds % 60)
      return `${mins}:${secs.toString().padStart(2, '0')}`
    }
  }
}
</script>

<style scoped>
.media-library {
  background: #0f172a;
  border-radius: 12px;
  padding: 1.5rem;
  height: 400px;
  display: flex;
  flex-direction: column;
}

.library-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #334155;
}

.library-header h3 {
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.upload-btn {
  background: #3b82f6;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  transition: background 0.3s ease;
}

.upload-btn:hover {
  background: #2563eb;
}

.media-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.tab-btn {
  background: #334155;
  color: #94a3b8;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  transition: all 0.3s ease;
}

.tab-btn.active {
  background: #3b82f6;
  color: white;
}

.tab-btn:hover:not(.active) {
  background: #475569;
}

.media-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 1rem;
  overflow-y: auto;
  padding: 0.5rem;
}

.media-item {
  background: #1e293b;
  border-radius: 8px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.media-item:hover {
  background: #334155;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.media-preview {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
}

.media-info {
  text-align: center;
}

.media-name {
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.25rem;
  word-break: break-word;
}

.media-duration {
  font-size: 0.75rem;
  color: #94a3b8;
}

.empty-state {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  color: #94a3b8;
  text-align: center;
}

.empty-state i {
  font-size: 3rem;
  opacity: 0.5;
}

.empty-state p {
  font-size: 1rem;
}
</style>