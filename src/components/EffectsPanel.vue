<template>
  <div class="effects-panel">
    <div class="effects-header">
      <h3><i class="fas fa-magic"></i> Effektlar</h3>
    </div>
    
    <div class="effects-categories">
      <button 
        v-for="category in categories" 
        :key="category.id"
        :class="['category-btn', { active: activeCategory === category.id }]"
        @click="activeCategory = category.id"
      >
        <i :class="category.icon"></i>
        <span>{{ category.name }}</span>
      </button>
    </div>
    
    <div class="effects-grid">
      <div 
        v-for="effect in filteredEffects"
        :key="effect.id"
        class="effect-item"
        @click="applyEffect(effect)"
      >
        <div class="effect-icon">
          <i :class="effect.icon"></i>
        </div>
        <div class="effect-info">
          <div class="effect-name">{{ effect.name }}</div>
          <div class="effect-desc">{{ effect.description }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EffectsPanel',
  data() {
    return {
      activeCategory: 'filters',
      categories: [
        { id: 'filters', name: 'Filtrlar', icon: 'fas fa-sliders-h' },
        { id: 'transitions', name: "O'tishlar", icon: 'fas fa-exchange-alt' },
        { id: 'text', name: 'Matn', icon: 'fas fa-font' },
        { id: 'audio', name: 'Audio', icon: 'fas fa-volume-up' }
      ],
      effects: [
        {
          id: 1,
          category: 'filters',
          name: 'Sepia',
          icon: 'fas fa-sun',
          description: 'Qadimgi film efekti',
          type: 'filter',
          value: 'sepia(1)'
        },
        {
          id: 2,
          category: 'filters',
          name: 'Qora va Oq',
          icon: 'fas fa-moon',
          description: 'Oq-qora rang efekti',
          type: 'filter',
          value: 'grayscale(1)'
        },
        {
          id: 3,
          category: 'filters',
          name: 'Yorqinlik',
          icon: 'fas fa-adjust',
          description: 'Yorqinlikni oshirish',
          type: 'filter',
          value: 'brightness(1.2)'
        },
        {
          id: 4,
          category: 'transitions',
          name: "O'tish",
          icon: 'fas fa-arrows-alt-h',
          description: 'Yumshoq o\'tish',
          type: 'transition',
          value: 'fade'
        },
        {
          id: 5,
          category: 'transitions',
          name: 'Slayd',
          icon: 'fas fa-sliders-h',
          description: 'Slayd o\'tishi',
          type: 'transition',
          value: 'slide'
        },
        {
          id: 6,
          category: 'text',
          name: 'Sarlavha',
          icon: 'fas fa-heading',
          description: 'Bosh sarlavha qo\'shish',
          type: 'text',
          value: 'title'
        },
        {
          id: 7,
          category: 'text',
          name: 'Subtitr',
          icon: 'fas fa-closed-captioning',
          description: 'Subtitr qo\'shish',
          type: 'text',
          value: 'subtitle'
        },
        {
          id: 8,
          category: 'audio',
          name: 'Echo',
          icon: 'fas fa-wave-square',
          description: 'Echo efekti',
          type: 'audio',
          value: 'echo'
        },
        {
          id: 9,
          category: 'audio',
          name: 'Bass Boost',
          icon: 'fas fa-volume-up',
          description: 'Bassni oshirish',
          type: 'audio',
          value: 'bass'
        }
      ]
    }
  },
  computed: {
    filteredEffects() {
      return this.effects.filter(effect => effect.category === this.activeCategory)
    }
  },
  methods: {
    applyEffect(effect) {
      this.$emit('apply-effect', effect)
    }
  }
}
</script>

<style scoped>
.effects-panel {
  background: #0f172a;
  border-radius: 12px;
  padding: 1.5rem;
  height: 400px;
  display: flex;
  flex-direction: column;
}

.effects-header {
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #334155;
}

.effects-header h3 {
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.effects-categories {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.category-btn {
  background: #334155;
  color: #94a3b8;
  padding: 0.75rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-size: 0.875rem;
}

.category-btn.active {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
}

.category-btn:hover:not(.active) {
  background: #475569;
}

.category-btn i {
  font-size: 1.25rem;
}

.effects-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;
  overflow-y: auto;
  padding: 0.5rem;
}

.effect-item {
  background: #1e293b;
  border-radius: 8px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.effect-item:hover {
  background: #334155;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.effect-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
}

.effect-info {
  flex: 1;
}

.effect-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
  font-size: 0.875rem;
}

.effect-desc {
  font-size: 0.75rem;
  color: #94a3b8;
  line-height: 1.3;
}
</style>