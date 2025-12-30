<template>
  <div class="activity-item" @click="goToDetail">
    <div class="activity-image">
      <img :src="activity.cover" :alt="activity.title" />
      <div v-if="isRegistered" class="registered-badge">已报名</div>
    </div>
    <div class="activity-info">
      <h3>{{ activity.title }}</h3>
      <div class="activity-detail">
        <div class="detail-item">
          <el-icon><Clock /></el-icon>
          <span>{{ formatDate(activity.startTime) }}</span>
        </div>
        <div class="detail-item">
          <el-icon><Location /></el-icon>
          <span>{{ activity.location }}</span>
        </div>
      </div>
      <p class="activity-desc">{{ activity.description }}</p>
      <div class="activity-footer">
        <span class="participant-count">{{ activity.participants }}/{{ activity.maxParticipants }}人</span>
        <el-button 
          type="primary" 
          size="small" 
          :disabled="isRegistered || activity.participants >= activity.maxParticipants"
          @click.stop="handleRegister"
        >
          {{ isRegistered ? '已报名' : '立即报名' }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Clock, Location } from '@element-plus/icons-vue'
import { useActivityStore } from '@/stores/activity'

const router = useRouter()

const props = defineProps({
  activity: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['register'])

const activityStore = useActivityStore()

const isRegistered = computed(() => activityStore.isRegistered(props.activity.id))

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN')
}

const handleRegister = () => {
  emit('register', props.activity.id)
}

const goToDetail = () => {
  router.push(`/activities/${props.activity.id}`)
}
</script>

<style scoped lang="scss">
.activity-item {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  gap: 20px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  cursor: pointer;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
}

.activity-image {
  width: 200px;
  height: 150px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.registered-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #67c23a;
  color: #fff;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.activity-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  
  h3 {
    margin: 0 0 10px;
    font-size: 18px;
  }
}

.activity-detail {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #666;
  font-size: 14px;
}

.activity-desc {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.activity-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
}

.participant-count {
  color: #999;
  font-size: 14px;
}

@media (max-width: 768px) {
  .activity-item {
    flex-direction: column;
  }
  
  .activity-image {
    width: 100%;
  }
}
</style>
