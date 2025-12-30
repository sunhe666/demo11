<template>
  <div class="favorites-page">
    <h2>我的收藏</h2>
    
    <el-tabs v-model="activeTab">
      <el-tab-pane label="收藏资讯" name="news">
        <div v-if="favoriteNews.length > 0" class="news-grid">
          <NewsCard v-for="item in favoriteNews" :key="item.id" :news="item" />
        </div>
        <el-empty v-else description="暂无收藏的资讯" />
      </el-tab-pane>
      
      <el-tab-pane label="收藏活动" name="activities">
        <div v-if="favoriteActivities.length > 0" class="activity-list">
          <ActivityItem
            v-for="item in favoriteActivities"
            :key="item.id"
            :activity="item"
          />
        </div>
        <el-empty v-else description="暂无收藏的活动" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import NewsCard from '@/components/NewsCard.vue'
import ActivityItem from '@/components/ActivityItem.vue'

const userStore = useUserStore()
const activeTab = ref('news')

const favoriteNews = computed(() => {
  return userStore.favorites
    .filter(f => f.type === 'news')
    .map(f => ({
      id: f.id,
      title: f.title,
      summary: '',
      cover: f.cover,
      category: f.category,
      publishTime: f.time
    }))
})

const favoriteActivities = computed(() => {
  return userStore.favorites
    .filter(f => f.type === 'activity')
    .map(f => ({
      id: f.id,
      title: f.title,
      description: '',
      cover: f.cover,
      startTime: f.time,
      location: '',
      participants: 0,
      maxParticipants: 100
    }))
})
</script>

<style scoped lang="scss">
.favorites-page {
  h2 {
    margin: 0 0 20px;
  }
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>
