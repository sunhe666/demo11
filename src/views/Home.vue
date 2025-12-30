<template>
  <div class="home-page">
    <Header />
    
    <div class="banner">
      <el-carousel height="400px" indicator-position="outside">
        <el-carousel-item v-for="item in banners" :key="item.id">
          <div class="banner-item" :style="{ backgroundImage: `url(${item.image})` }">
            <div class="banner-content">
              <h2>{{ item.title }}</h2>
              <p>{{ item.description }}</p>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
    
    <div class="container">
      <section class="section">
        <div class="section-header">
          <h2>社区资讯</h2>
          <el-button text type="primary" @click="$router.push('/news')">
            查看更多 →
          </el-button>
        </div>
        <div class="news-grid">
          <NewsCard v-for="news in newsList" :key="news.id" :news="news" />
        </div>
      </section>
      
      <section class="section">
        <div class="section-header">
          <h2>活动预告</h2>
          <el-button text type="primary" @click="$router.push('/activities')">
            查看更多 →
          </el-button>
        </div>
        <div class="activity-list">
          <ActivityItem
            v-for="activity in activityList"
            :key="activity.id"
            :activity="activity"
            @register="handleRegister"
          />
        </div>
      </section>
      
      <section class="section">
        <div class="section-header">
          <h2>便民服务</h2>
        </div>
        <div class="service-grid">
          <ServiceCard
            v-for="service in services"
            :key="service.id"
            :service="service"
            @click="handleServiceClick"
          />
        </div>
      </section>
    </div>
    
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import NewsCard from '@/components/NewsCard.vue'
import ActivityItem from '@/components/ActivityItem.vue'
import ServiceCard from '@/components/ServiceCard.vue'
import { useActivityStore } from '@/stores/activity'

const router = useRouter()
const activityStore = useActivityStore()

const banners = ref([
  {
    id: 1,
    title: '共建美好社区',
    description: '携手共创和谐家园',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200'
  },
  {
    id: 2,
    title: '便民服务升级',
    description: '让生活更加便捷',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200'
  },
  {
    id: 3,
    title: '社区文化活动',
    description: '丰富居民文化生活',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200'
  }
])

const newsList = ref([])
const activityList = ref([])
const services = ref([])

onMounted(() => {
  loadData()
})

const loadData = () => {
  // 社区资讯数据
  newsList.value = [
    {
      id: 1,
      title: '社区环境整治活动圆满结束',
      summary: '本次活动共有200余名居民参与，清理垃圾50余吨，美化环境面积达5000平方米',
      cover: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400',
      category: '通知',
      publishTime: new Date()
    },
    {
      id: 2,
      title: '社区文化节即将开幕',
      summary: '精彩节目、美食展示、互动游戏，欢迎广大居民踊跃参与',
      cover: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400',
      category: '活动',
      publishTime: new Date()
    },
    {
      id: 3,
      title: '社区图书馆新书上架',
      summary: '本月新增图书500余册，涵盖文学、科技、儿童读物等多个类别',
      cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400',
      category: '文化',
      publishTime: new Date()
    }
  ]
  
  // 活动预告数据
  activityList.value = [
    {
      id: 1,
      title: '社区运动会',
      description: '包含篮球、羽毛球、乒乓球等多项比赛，欢迎居民报名参加',
      cover: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
      startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      location: '社区体育中心',
      participants: 45,
      maxParticipants: 100
    },
    {
      id: 2,
      title: '亲子手工课堂',
      description: '专业老师指导，制作精美手工艺品，增进亲子关系',
      cover: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
      startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      location: '社区活动中心',
      participants: 28,
      maxParticipants: 30
    }
  ]
  
  // 便民服务数据
  services.value = [
    { 
      id: 1, 
      title: '在线缴费', 
      description: '水电费、物业费在线缴纳，方便快捷', 
      icon: 'CreditCard' 
    },
    { 
      id: 2, 
      title: '报修服务', 
      description: '24小时在线报修，快速响应处理', 
      icon: 'Tools' 
    },
    { 
      id: 3, 
      title: '快递代收', 
      description: '社区快递柜，安全便捷取件', 
      icon: 'Box' 
    },
    { 
      id: 4, 
      title: '健康咨询', 
      description: '专业医生在线咨询，关爱健康', 
      icon: 'FirstAidKit' 
    },
    { 
      id: 5, 
      title: '家政服务', 
      description: '专业家政团队，提供优质服务', 
      icon: 'House' 
    },
    { 
      id: 6, 
      title: '停车管理', 
      description: '智能停车系统，车位查询预约', 
      icon: 'Van' 
    }
  ]
}

const handleRegister = (activityId) => {
  activityStore.registerActivity(activityId)
  ElMessage.success('报名成功')
}

const handleServiceClick = () => {
  router.push('/services')
}
</script>

<style scoped lang="scss">
.home-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.banner {
  .banner-item {
    height: 400px;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.3);
    }
  }
  
  .banner-content {
    position: relative;
    z-index: 1;
    text-align: center;
    color: #fff;
    
    h2 {
      font-size: 48px;
      margin: 0 0 20px;
      font-weight: bold;
    }
    
    p {
      font-size: 24px;
      margin: 0;
    }
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.section {
  margin-bottom: 60px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  
  h2 {
    margin: 0;
    font-size: 28px;
    font-weight: bold;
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

.service-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

/* iPad 适配 (768px - 1024px) */
@media (max-width: 1024px) {
  .banner-item {
    height: 350px;
  }
  
  .banner-content h2 {
    font-size: 40px;
  }
  
  .banner-content p {
    font-size: 20px;
  }
  
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .service-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 手机端适配 (< 768px) */
@media (max-width: 768px) {
  .container {
    padding: 20px 15px;
  }
  
  .section {
    margin-bottom: 40px;
  }
  
  .section-header {
    h2 {
      font-size: 22px;
    }
  }
  
  .banner-item {
    height: 250px;
  }
  
  .banner-content h2 {
    font-size: 28px;
  }
  
  .banner-content p {
    font-size: 16px;
  }
  
  .news-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .service-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .activity-list {
    gap: 15px;
  }
}

/* 小屏手机适配 (< 480px) */
@media (max-width: 480px) {
  .banner-item {
    height: 200px;
  }
  
  .banner-content h2 {
    font-size: 24px;
  }
  
  .banner-content p {
    font-size: 14px;
  }
  
  .section-header {
    h2 {
      font-size: 20px;
    }
  }
}
</style>
