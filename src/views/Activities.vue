<template>
  <div class="activities-page">
    <Header />
    
    <div class="container">
      <div class="page-header">
        <h1>活动预告</h1>
      </div>
      
      <div class="filter-bar">
        <el-date-picker
          v-model="filterDate"
          type="date"
          placeholder="选择日期"
          clearable
          @change="handleDateChange"
          @clear="handleDateChange"
        />
        <span class="filter-tip">提示：选择日期可筛选当天的活动</span>
      </div>
      
      <div class="result-info">
        <span>共找到 {{ total }} 个活动</span>
      </div>
      
      <div class="activity-list">
        <ActivityItem
          v-for="activity in activityList"
          :key="activity.id"
          :activity="activity"
          @register="handleRegister"
        />
      </div>
      
      <Pagination
        :total="total"
        :page="currentPage"
        :page-size="pageSize"
        @change="handlePageChange"
      />
    </div>
    
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import ActivityItem from '@/components/ActivityItem.vue'
import Pagination from '@/components/Pagination.vue'
import { useActivityStore } from '@/stores/activity'

const activityStore = useActivityStore()

const filterDate = ref('')
const activityList = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

onMounted(() => {
  loadActivities()
})

const loadActivities = () => {
  const images = [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
    'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=400',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400'
  ]
  
  const titles = [
    '社区运动会',
    '亲子手工课堂',
    '社区文化节',
    '健康知识讲座',
    '书法绘画展览',
    '社区志愿服务',
    '环保主题活动',
    '传统文化体验',
    '科技创新展示',
    '音乐会演出',
    '美食文化节',
    '摄影作品展',
    '读书分享会',
    '舞蹈表演',
    '手工艺品制作'
  ]
  
  const descriptions = [
    '包含篮球、羽毛球、乒乓球等多项比赛，欢迎居民报名参加',
    '专业老师指导，制作精美手工艺品，增进亲子关系',
    '精彩节目、美食展示、互动游戏，欢迎广大居民参与',
    '邀请专业医生讲解健康知识，提供免费健康咨询',
    '展示居民书法绘画作品，传承中华传统文化',
    '组织志愿者开展社区服务，帮助需要帮助的居民',
    '垃圾分类、节能减排、绿色生活主题宣传活动',
    '体验传统手工艺、民俗文化、节日习俗等',
    '展示社区科技创新成果，激发创新创造热情',
    '邀请专业乐团演出，为居民带来高雅艺术享受',
    '品尝各地美食，了解饮食文化，促进邻里交流',
    '展示居民摄影作品，记录社区美好瞬间',
    '分享读书心得，推荐好书，营造书香社区',
    '专业舞蹈团队表演，展示舞蹈艺术魅力',
    '学习传统手工艺制作技巧，体验匠人精神'
  ]
  
  const locations = [
    '社区体育中心',
    '社区活动中心',
    '社区文化广场',
    '社区会议室',
    '社区展览馆',
    '社区服务站',
    '社区公园',
    '社区图书馆'
  ]
  
  // 生成所有活动数据
  const allData = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    title: titles[i],
    description: descriptions[i],
    cover: images[i % 8],
    startTime: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000),
    location: locations[i % 8],
    participants: Math.floor(Math.random() * 50) + 10,
    maxParticipants: 100
  }))
  
  // 根据日期筛选
  let filteredData = allData
  if (filterDate.value) {
    const selectedDate = new Date(filterDate.value)
    selectedDate.setHours(0, 0, 0, 0)
    const nextDay = new Date(selectedDate)
    nextDay.setDate(nextDay.getDate() + 1)
    
    filteredData = allData.filter(item => {
      const itemDate = new Date(item.startTime)
      itemDate.setHours(0, 0, 0, 0)
      return itemDate.getTime() === selectedDate.getTime()
    })
  }
  
  // 分页
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  activityList.value = filteredData.slice(start, end)
  total.value = filteredData.length
}

const handleDateChange = () => {
  currentPage.value = 1
  loadActivities()
}

const handleRegister = (activityId) => {
  activityStore.registerActivity(activityId)
  ElMessage.success('报名成功')
}

const handlePageChange = ({ page, pageSize: size }) => {
  currentPage.value = page
  pageSize.value = size
  loadActivities()
}
</script>

<style scoped lang="scss">
.activities-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.page-header {
  margin-bottom: 30px;
  
  h1 {
    margin: 0;
    font-size: 32px;
  }
}

.filter-bar {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.filter-tip {
  color: #909399;
  font-size: 14px;
}

.result-info {
  margin-bottom: 20px;
  color: #909399;
  font-size: 14px;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

/* 手机端适配 (< 768px) */
@media (max-width: 768px) {
  .container {
    padding: 20px 15px;
  }
  
  .page-header h1 {
    font-size: 24px;
  }
  
  .filter-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  
  .filter-tip {
    font-size: 12px;
  }
  
  .activity-list {
    gap: 15px;
  }
}
</style>
