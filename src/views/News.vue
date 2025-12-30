<template>
  <div class="news-page">
    <Header />
    
    <div class="container">
      <div class="page-header">
        <h1>社区资讯</h1>
      </div>
      
      <div class="filter-bar">
        <NavTab
          v-model="currentCategory"
          :tabs="categories"
          @change="handleCategoryChange"
        />
        <SearchInput @search="handleSearch" />
      </div>
      
      <div class="result-info">
        <span v-if="searchKeyword">
          搜索"{{ searchKeyword }}"，共找到 {{ total }} 条资讯
        </span>
        <span v-else>
          共找到 {{ total }} 条资讯
        </span>
      </div>
      
      <div class="news-grid">
        <NewsCard v-for="news in newsList" :key="news.id" :news="news" />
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
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import NavTab from '@/components/NavTab.vue'
import SearchInput from '@/components/SearchInput.vue'
import NewsCard from '@/components/NewsCard.vue'
import Pagination from '@/components/Pagination.vue'
import { useNewsStore } from '@/stores/news'

const newsStore = useNewsStore()

const categories = [
  { label: '全部', value: 'all' },
  { label: '通知', value: 'notice' },
  { label: '活动', value: 'activity' },
  { label: '文化', value: 'culture' }
]

const currentCategory = ref('all')
const searchKeyword = ref('')
const newsList = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

onMounted(() => {
  loadNews()
})

const loadNews = () => {
  const images = [
    'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400',
    'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400',
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
    'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=400',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400'
  ]
  
  const titles = [
    '社区环境整治活动圆满结束',
    '社区文化节即将开幕',
    '社区图书馆新书上架',
    '社区健康讲座通知',
    '社区运动会报名开始',
    '社区志愿者招募',
    '社区安全知识讲座',
    '社区亲子活动预告',
    '社区便民服务升级',
    '社区文化展览开幕',
    '社区停车位调整通知',
    '社区春节联欢晚会',
    '社区书画作品展',
    '社区消防演练通知',
    '社区篮球比赛开始',
    '社区传统文化讲座',
    '社区物业费缴纳通知',
    '社区儿童节活动',
    '社区艺术展览开幕',
    '社区垃圾分类宣传'
  ]
  
  const summaries = [
    '本次活动共有200余名居民参与，清理垃圾50余吨，美化环境面积达5000平方米',
    '精彩节目、美食展示、互动游戏，欢迎广大居民踊跃参与',
    '本月新增图书500余册，涵盖文学、科技、儿童读物等多个类别',
    '邀请专业医生讲解健康知识，提供免费健康咨询服务',
    '包含篮球、羽毛球、乒乓球等多项比赛，欢迎居民报名参加',
    '招募社区志愿者，为居民提供更好的服务',
    '消防安全、用电安全、防盗防骗等知识讲解',
    '亲子手工、亲子游戏、亲子阅读等丰富活动',
    '在线缴费、报修服务、快递代收等功能全面升级',
    '展示社区文化成果，传承优秀传统文化',
    '为方便居民停车，社区停车位进行优化调整',
    '精彩节目表演，欢迎居民参加，共度佳节',
    '展示居民书画作品，弘扬传统艺术文化',
    '提高居民消防安全意识，组织消防演练活动',
    '社区篮球比赛火热进行中，欢迎组队参加',
    '邀请专家讲解传统文化知识，传承中华文明',
    '请居民按时缴纳物业费，维护社区正常运营',
    '丰富多彩的儿童节活动，让孩子们快乐成长',
    '当代艺术作品展览，提升居民艺术鉴赏能力',
    '垃圾分类从我做起，共建美好绿色家园'
  ]
  
  // 生成所有数据
  const allData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    title: titles[i],
    summary: summaries[i],
    cover: images[i % 10],
    category: ['通知', '活动', '文化'][i % 3],
    publishTime: new Date(Date.now() - i * 24 * 60 * 60 * 1000)
  }))
  
  // 根据分类筛选
  let filteredData = allData
  if (currentCategory.value !== 'all') {
    const categoryMap = {
      'notice': '通知',
      'activity': '活动',
      'culture': '文化'
    }
    const targetCategory = categoryMap[currentCategory.value]
    filteredData = allData.filter(item => item.category === targetCategory)
  }
  
  // 根据关键词搜索
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    filteredData = filteredData.filter(item => 
      item.title.toLowerCase().includes(keyword) || 
      item.summary.toLowerCase().includes(keyword)
    )
  }
  
  // 分页
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  newsList.value = filteredData.slice(start, end)
  total.value = filteredData.length
}

const handleCategoryChange = (category) => {
  currentCategory.value = category
  currentPage.value = 1
  loadNews()
}

const handleSearch = (keyword) => {
  searchKeyword.value = keyword
  currentPage.value = 1
  loadNews()
}

const handlePageChange = ({ page, pageSize: size }) => {
  currentPage.value = page
  pageSize.value = size
  loadNews()
}
</script>

<style scoped lang="scss">
.news-page {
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.result-info {
  margin-bottom: 20px;
  color: #909399;
  font-size: 14px;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

/* iPad 适配 (768px - 1024px) */
@media (max-width: 1024px) {
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }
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
    gap: 15px;
    align-items: stretch;
  }
  
  .news-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
}
</style>
