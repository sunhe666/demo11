<template>
  <div class="news-detail-page">
    <Header />
    
    <div class="container">
      <el-button @click="$router.back()" class="back-btn">
        <el-icon><ArrowLeft /></el-icon>
        返回
      </el-button>
      
      <article class="news-article">
        <div class="article-header">
          <h1>{{ news.title }}</h1>
          <el-button 
            :type="isFavorited ? 'danger' : 'primary'" 
            :icon="isFavorited ? StarFilled : Star"
            @click="toggleFavorite"
          >
            {{ isFavorited ? '已收藏' : '收藏' }}
          </el-button>
        </div>
        <div class="news-meta">
          <span>发布时间: {{ formatDate(news.publishTime) }}</span>
          <el-tag :type="getCategoryType(news.category)">{{ news.category }}</el-tag>
        </div>
        <img :src="news.cover" :alt="news.title" class="news-cover" />
        <div class="news-content" v-html="news.content"></div>
      </article>
    </div>
    
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Star, StarFilled } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const news = ref({
  id: 1,
  title: '',
  category: '',
  publishTime: new Date(),
  cover: '',
  content: ''
})

const isFavorited = computed(() => {
  if (!userStore.userInfo) return false
  return userStore.favorites.some(f => f.type === 'news' && f.id === news.value.id)
})

onMounted(() => {
  loadNewsDetail()
})

const loadNewsDetail = () => {
  const id = parseInt(route.params.id)
  
  // 模拟数据（与 News.vue 中的数据保持一致）
  const images = [
    'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800',
    'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=800',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800'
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
  
  const contents = [
    `<h2>活动概况</h2>
    <p>本次社区环境整治活动于2025年12月20日圆满结束。活动期间，共有200余名居民积极参与，清理垃圾50余吨，美化环境面积达5000平方米。</p>
    <h2>活动亮点</h2>
    <p>1. 居民参与度高：本次活动得到了广大居民的积极响应，参与人数创历史新高。</p>
    <p>2. 清理效果显著：经过大家的共同努力，社区环境得到了明显改善。</p>
    <p>3. 环保意识提升：通过活动，居民的环保意识得到了进一步提升。</p>
    <h2>后续计划</h2>
    <p>社区将继续组织类似活动，希望更多居民参与到社区建设中来，共同打造美好家园。</p>`,
    
    `<h2>活动时间</h2>
    <p>2025年12月28日-30日，为期三天。</p>
    <h2>活动内容</h2>
    <p>1. 文艺演出：精彩的歌舞表演、戏曲演出等。</p>
    <p>2. 美食展示：各地特色美食，让您大饱口福。</p>
    <p>3. 互动游戏：丰富多彩的互动游戏，奖品丰厚。</p>
    <p>4. 文化展览：展示社区文化成果，传承优秀传统。</p>
    <h2>参与方式</h2>
    <p>欢迎广大居民踊跃参与，现场报名即可。</p>`,
    
    `<h2>新书介绍</h2>
    <p>本月社区图书馆新增图书500余册，涵盖文学、科技、儿童读物等多个类别。</p>
    <h2>推荐书目</h2>
    <p>1. 《人生海海》- 麦家著，讲述一个传奇人物的故事。</p>
    <p>2. 《三体》- 刘慈欣著，科幻小说经典之作。</p>
    <p>3. 《小王子》- 圣埃克苏佩里著，适合全家阅读。</p>
    <h2>借阅须知</h2>
    <p>持社区图书卡即可免费借阅，每次最多借阅5本，借期30天。</p>`,
    
    `<h2>讲座主题</h2>
    <p>本次讲座将邀请专业医生讲解健康知识，提供免费健康咨询服务。</p>
    <h2>讲座内容</h2>
    <p>1. 常见疾病预防</p>
    <p>2. 健康饮食指导</p>
    <p>3. 运动养生方法</p>
    <p>4. 心理健康维护</p>
    <h2>时间地点</h2>
    <p>时间：2025年12月27日 下午2:00</p>
    <p>地点：社区会议室</p>`,
    
    `<h2>比赛项目</h2>
    <p>本次运动会包含篮球、羽毛球、乒乓球等多项比赛，欢迎居民报名参加。</p>
    <h2>报名方式</h2>
    <p>1. 现场报名：社区服务中心</p>
    <p>2. 线上报名：社区服务平台</p>
    <p>3. 报名截止：2025年12月25日</p>
    <h2>奖项设置</h2>
    <p>各项目设一、二、三等奖，颁发奖杯和奖品。</p>`,
    
    `<h2>招募要求</h2>
    <p>1. 热心公益，乐于助人</p>
    <p>2. 身体健康，有时间参与志愿服务</p>
    <p>3. 年龄18-65岁</p>
    <h2>服务内容</h2>
    <p>1. 社区环境维护</p>
    <p>2. 帮助老人和残疾人</p>
    <p>3. 组织社区活动</p>
    <p>4. 其他志愿服务</p>
    <h2>报名方式</h2>
    <p>请到社区服务中心填写志愿者登记表。</p>`,
    
    `<h2>讲座内容</h2>
    <p>本次讲座将重点讲解消防安全、用电安全、防盗防骗等知识。</p>
    <h2>主要内容</h2>
    <p>1. 家庭消防安全知识</p>
    <p>2. 安全用电注意事项</p>
    <p>3. 防盗防骗技巧</p>
    <p>4. 应急处理方法</p>
    <h2>时间地点</h2>
    <p>时间：2025年12月26日 下午3:00</p>
    <p>地点：社区活动中心</p>`,
    
    `<h2>活动内容</h2>
    <p>本次活动包含亲子手工、亲子游戏、亲子阅读等丰富内容。</p>
    <h2>活动安排</h2>
    <p>1. 亲子手工：制作精美手工艺品</p>
    <p>2. 亲子游戏：增进亲子关系的互动游戏</p>
    <p>3. 亲子阅读：共读经典绘本</p>
    <h2>报名方式</h2>
    <p>适合3-12岁儿童及家长，请提前报名。</p>`,
    
    `<h2>升级内容</h2>
    <p>社区便民服务全面升级，包括在线缴费、报修服务、快递代收等功能。</p>
    <h2>新增功能</h2>
    <p>1. 在线缴费：水电费、物业费在线缴纳</p>
    <p>2. 报修服务：24小时在线报修</p>
    <p>3. 快递代收：社区快递柜服务</p>
    <p>4. 健康咨询：在线健康咨询服务</p>
    <h2>使用方式</h2>
    <p>请下载社区服务APP或访问社区服务平台。</p>`,
    
    `<h2>展览内容</h2>
    <p>本次展览将展示社区文化成果，传承优秀传统文化。</p>
    <h2>展品介绍</h2>
    <p>1. 书法作品：居民书法作品展示</p>
    <p>2. 绘画作品：居民绘画作品展示</p>
    <p>3. 摄影作品：社区美景摄影展</p>
    <p>4. 手工艺品：传统手工艺品展示</p>
    <h2>开放时间</h2>
    <p>每天9:00-17:00，免费参观。</p>`
  ]
  
  const index = id - 1
  if (index >= 0 && index < titles.length) {
    news.value = {
      id: id,
      title: titles[index],
      category: ['通知', '活动', '文化'][index % 3],
      publishTime: new Date(Date.now() - index * 24 * 60 * 60 * 1000),
      cover: images[index % 10],
      content: contents[index % 10]
    }
  }
}

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN')
}

const getCategoryType = (category) => {
  const typeMap = {
    '通知': 'warning',
    '活动': 'success',
    '文化': 'primary'
  }
  return typeMap[category] || 'info'
}

const toggleFavorite = () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  
  if (isFavorited.value) {
    userStore.removeFavorite('news', news.value.id)
    ElMessage.success('已取消收藏')
  } else {
    userStore.addFavorite({
      type: 'news',
      id: news.value.id,
      title: news.value.title,
      cover: news.value.cover,
      category: news.value.category,
      time: news.value.publishTime
    })
    ElMessage.success('收藏成功')
  }
}
</script>

<style scoped lang="scss">
.news-detail-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
}

.back-btn {
  margin-bottom: 20px;
}

.news-article {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
}

.article-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  h1 {
    margin: 0;
    font-size: 32px;
    flex: 1;
  }
}

.news-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid #e4e7ed;
  color: #909399;
}

.news-cover {
  width: 100%;
  border-radius: 8px;
  margin-bottom: 30px;
}

.news-content {
  line-height: 1.8;
  font-size: 16px;
  color: #333;
  
  h2 {
    margin: 30px 0 15px;
    font-size: 24px;
    color: #333;
    border-left: 4px solid #409eff;
    padding-left: 15px;
  }
  
  p {
    margin: 15px 0;
    text-indent: 2em;
  }
  
  ul, ol {
    margin: 15px 0;
    padding-left: 40px;
  }
  
  li {
    margin: 10px 0;
  }
}

@media (max-width: 768px) {
  .news-article {
    padding: 20px;
  }
  
  .article-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
    
    h1 {
      font-size: 24px;
    }
  }
  
  .news-content {
    font-size: 14px;
    
    h2 {
      font-size: 20px;
    }
  }
}
</style>
