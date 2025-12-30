<template>
  <div class="activity-detail-page">
    <Header />
    
    <div class="container">
      <div class="back-btn">
        <el-button @click="goBack" text>
          <el-icon><ArrowLeft /></el-icon>
          返回列表
        </el-button>
      </div>
      
      <div v-if="activity" class="activity-detail">
        <div class="detail-header">
          <h1>{{ activity.title }}</h1>
          <div class="header-actions">
            <el-button 
              :type="isFavorited ? 'danger' : 'primary'" 
              :icon="isFavorited ? StarFilled : Star"
              @click="toggleFavorite"
            >
              {{ isFavorited ? '已收藏' : '收藏' }}
            </el-button>
            <el-button 
              type="success" 
              :icon="Check"
              @click="handleRegister"
              :disabled="isRegistered"
            >
              {{ isRegistered ? '已报名' : '立即报名' }}
            </el-button>
          </div>
        </div>
        
        <div class="detail-cover">
          <img :src="activity.cover" :alt="activity.title" />
        </div>
        
        <div class="detail-info">
          <div class="info-item">
            <el-icon><Clock /></el-icon>
            <span class="label">活动时间：</span>
            <span class="value">{{ formatDate(activity.startTime) }}</span>
          </div>
          <div class="info-item">
            <el-icon><Location /></el-icon>
            <span class="label">活动地点：</span>
            <span class="value">{{ activity.location }}</span>
          </div>
          <div class="info-item">
            <el-icon><User /></el-icon>
            <span class="label">报名人数：</span>
            <span class="value">{{ activity.participants }} / {{ activity.maxParticipants }}</span>
          </div>
          <div class="info-item">
            <el-icon><Calendar /></el-icon>
            <span class="label">活动类型：</span>
            <span class="value">{{ activity.type }}</span>
          </div>
        </div>
        
        <div class="detail-content">
          <h2>活动详情</h2>
          <div class="content-text" v-html="activity.content"></div>
        </div>
        
        <div class="detail-organizer">
          <h2>主办方信息</h2>
          <div class="organizer-info">
            <p><strong>主办单位：</strong>{{ activity.organizer }}</p>
            <p><strong>联系电话：</strong>{{ activity.contact }}</p>
            <p><strong>联系邮箱：</strong>{{ activity.email }}</p>
          </div>
        </div>
      </div>
      
      <div v-else class="loading">
        <Loading />
      </div>
    </div>
    
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Star, StarFilled, Check, Clock, Location, User, Calendar } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useActivityStore } from '@/stores/activity'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import Loading from '@/components/Loading.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const activityStore = useActivityStore()

const activity = ref(null)

const isFavorited = computed(() => {
  if (!userStore.userInfo || !activity.value) return false
  return userStore.favorites.some(f => f.type === 'activity' && f.id === activity.value.id)
})

const isRegistered = computed(() => {
  if (!activity.value) return false
  return activityStore.registeredActivities.includes(activity.value.id)
})

onMounted(() => {
  loadActivity()
})

const loadActivity = () => {
  const id = parseInt(route.params.id)
  
  // 模拟活动详情数据
  const activities = generateActivities()
  activity.value = activities.find(a => a.id === id)
}

const generateActivities = () => {
  const images = [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=800',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800'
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
  
  const contents = [
    '<p>本次社区运动会旨在增强居民体质，促进邻里交流，营造健康向上的社区氛围。</p><h3>活动项目</h3><ul><li>篮球比赛：3对3篮球赛，分男子组和女子组</li><li>羽毛球比赛：单打和双打项目</li><li>乒乓球比赛：单打项目，不限年龄</li><li>趣味运动：拔河、接力跑等团体项目</li></ul><h3>奖项设置</h3><p>各项目设一、二、三等奖，颁发奖杯和奖品。所有参与者均可获得纪念品一份。</p><h3>报名须知</h3><p>1. 报名时间：即日起至活动前3天<br>2. 参赛者需身体健康，无运动禁忌<br>3. 请穿着运动服装和运动鞋<br>4. 自备水杯，现场提供饮用水</p>',
    '<p>亲子手工课堂是专为家长和孩子设计的互动活动，通过手工制作增进亲子感情，培养孩子的动手能力和创造力。</p><h3>课程内容</h3><ul><li>折纸艺术：学习各种动物、花卉的折纸技巧</li><li>黏土制作：用彩色黏土制作可爱的卡通形象</li><li>绘画创作：在帆布袋、T恤上进行创意绘画</li><li>串珠手工：制作手链、项链等饰品</li></ul><h3>活动特色</h3><p>1. 专业老师现场指导<br>2. 提供所有材料和工具<br>3. 作品可以带回家留念<br>4. 优秀作品将在社区展示</p><h3>适合年龄</h3><p>3-12岁儿童及家长</p>',
    '<p>社区文化节是展示社区文化特色、促进居民交流的大型活动，包含文艺演出、美食展示、互动游戏等多个环节。</p><h3>活动安排</h3><p><strong>上午场（9:00-12:00）</strong></p><ul><li>开幕式及文艺演出</li><li>书画作品展览</li><li>传统手工艺展示</li></ul><p><strong>下午场（14:00-17:00）</strong></p><ul><li>美食文化展示</li><li>亲子互动游戏</li><li>才艺表演</li></ul><h3>精彩看点</h3><p>1. 20余个精彩节目轮番上演<br>2. 30多种特色美食免费品尝<br>3. 丰富奖品等你来拿<br>4. 专业摄影师免费拍照</p>',
    '<p>邀请三甲医院专家为社区居民讲解健康知识，提供免费健康咨询服务。</p><h3>讲座主题</h3><ul><li>慢性病预防与管理</li><li>合理膳食与营养搭配</li><li>科学运动与健康生活</li><li>常见疾病的预防</li></ul><h3>专家介绍</h3><p>主讲专家：李医生，从事内科临床工作20余年，擅长慢性病管理和健康指导。</p><h3>免费服务</h3><p>1. 血压测量<br>2. 血糖检测<br>3. 健康咨询<br>4. 发放健康手册</p><h3>温馨提示</h3><p>建议空腹前来，以便进行血糖检测。</p>',
    '<p>展示社区居民的书法绘画作品，传承和弘扬中华传统文化艺术。</p><h3>展览内容</h3><ul><li>书法作品：楷书、行书、草书等各种字体</li><li>国画作品：山水、花鸟、人物等题材</li><li>儿童画作：充满童趣的创意作品</li><li>硬笔书法：钢笔字、铅笔字作品</li></ul><h3>展览亮点</h3><p>1. 汇集社区50余位书画爱好者的精品力作<br>2. 现场有书法家进行创作演示<br>3. 提供笔墨纸砚，观众可现场体验<br>4. 部分作品可供收藏（需预约）</p><h3>参观须知</h3><p>免费参观，请保持安静，爱护展品。</p>',
    '<p>组织社区志愿者开展各类公益服务活动，帮助需要帮助的居民，传递社区温暖。</p><h3>服务内容</h3><ul><li>为独居老人提供生活帮助</li><li>社区环境清洁维护</li><li>交通文明劝导</li><li>爱心义卖活动</li></ul><h3>志愿者要求</h3><p>1. 年满18周岁，身体健康<br>2. 有爱心、责任心和奉献精神<br>3. 能够保证服务时间<br>4. 服从组织安排</p><h3>志愿者权益</h3><p>1. 颁发志愿者证书<br>2. 提供志愿者保险<br>3. 优秀志愿者表彰<br>4. 志愿服务时长认证</p>',
    '<p>开展环保主题宣传活动，提高居民环保意识，倡导绿色生活方式。</p><h3>活动内容</h3><ul><li>垃圾分类知识讲座</li><li>环保手工制作（废物利用）</li><li>绿色出行倡议</li><li>节能减排宣传</li></ul><h3>互动环节</h3><p>1. 垃圾分类小游戏<br>2. 环保知识问答<br>3. 旧物改造展示<br>4. 绿植领养活动</p><h3>活动意义</h3><p>通过活动让居民了解环保的重要性，掌握垃圾分类方法，养成绿色生活习惯，共同建设美丽社区。</p>',
    '<p>体验中华传统文化，感受传统手工艺的魅力，传承民族文化精髓。</p><h3>体验项目</h3><ul><li>剪纸艺术：学习传统剪纸技法</li><li>中国结编织：制作各式中国结</li><li>茶艺表演：了解茶文化，品味茶香</li><li>汉服体验：穿汉服，学礼仪</li></ul><h3>文化讲解</h3><p>邀请民俗专家现场讲解传统文化知识，让大家在体验中学习，在学习中传承。</p><h3>适合人群</h3><p>所有对传统文化感兴趣的居民，特别欢迎带孩子参加。</p>',
    '<p>展示社区科技创新成果，激发居民创新创造热情，推动科技进步。</p><h3>展示内容</h3><ul><li>智能家居系统演示</li><li>3D打印技术展示</li><li>机器人互动体验</li><li>VR虚拟现实体验</li></ul><h3>科普讲座</h3><p>邀请科技专家讲解前沿科技知识，解答科技疑问。</p><h3>青少年专区</h3><p>设置青少年科技体验区，提供编程、机器人等互动项目，培养科技兴趣。</p>',
    '<p>邀请专业乐团为社区居民带来高雅的音乐享受，丰富文化生活。</p><h3>演出曲目</h3><ul><li>经典交响乐选段</li><li>民族音乐作品</li><li>流行音乐改编</li><li>电影主题曲</li></ul><h3>乐团介绍</h3><p>演出乐团由专业音乐学院毕业生组成，演奏水平高超，曾多次获得音乐比赛奖项。</p><h3>观演须知</h3><p>1. 请提前15分钟入场<br>2. 演出期间请保持安静<br>3. 请将手机调至静音<br>4. 禁止录音录像</p>',
    '<p>汇聚各地特色美食，让居民在品尝美食的同时了解饮食文化，促进邻里交流。</p><h3>美食种类</h3><ul><li>地方特色小吃</li><li>传统糕点</li><li>异国风味</li><li>健康素食</li></ul><h3>活动亮点</h3><p>1. 30余种美食免费品尝<br>2. 美食制作现场演示<br>3. 厨艺比赛<br>4. 美食摄影大赛</p><h3>互动环节</h3><p>居民可以报名参加厨艺比赛，展示自己的拿手菜，优胜者将获得丰厚奖品。</p>',
    '<p>展示社区居民的摄影作品，记录社区生活的美好瞬间，分享摄影艺术。</p><h3>展览主题</h3><ul><li>社区风光</li><li>人文纪实</li><li>自然生态</li><li>创意摄影</li></ul><h3>作品征集</h3><p>欢迎社区居民投稿，优秀作品将在展览中展出，并有机会获得奖项。</p><h3>摄影讲座</h3><p>邀请专业摄影师分享摄影技巧，指导摄影爱好者提升拍摄水平。</p>',
    '<p>分享读书心得，推荐优秀书籍，营造书香社区氛围。</p><h3>活动形式</h3><ul><li>读书心得分享</li><li>好书推荐</li><li>作者见面会</li><li>朗读表演</li></ul><h3>推荐书目</h3><p>涵盖文学、历史、科普、儿童读物等多个类别，满足不同年龄段读者需求。</p><h3>互动环节</h3><p>1. 读书问答<br>2. 书籍交换<br>3. 读书笔记展示<br>4. 赠书活动</p>',
    '<p>专业舞蹈团队带来精彩的舞蹈表演，展示舞蹈艺术的魅力。</p><h3>演出节目</h3><ul><li>民族舞：展现民族文化特色</li><li>现代舞：充满时尚气息</li><li>芭蕾舞：优雅高贵</li><li>街舞：活力四射</li></ul><h3>舞蹈团介绍</h3><p>演出团队由专业舞蹈演员组成，多次参加国内外演出，获得广泛好评。</p><h3>互动体验</h3><p>演出后设置互动环节，观众可以跟随演员学习简单的舞蹈动作。</p>',
    '<p>学习传统手工艺制作技巧，体验匠人精神，制作精美的手工艺品。</p><h3>制作项目</h3><ul><li>陶艺制作：拉坯、上釉、烧制</li><li>木工制作：制作小木凳、收纳盒等</li><li>布艺制作：缝制布包、玩偶等</li><li>编织工艺：编织篮子、杯垫等</li></ul><h3>课程安排</h3><p>每个项目由专业老师指导，从基础技法到成品制作，全程教学。</p><h3>材料提供</h3><p>所有材料和工具由活动方提供，作品可以带回家。</p>'
  ]
  
  const types = ['体育运动', '亲子活动', '文化活动', '健康讲座', '艺术展览', '志愿服务', '环保活动', '文化体验', '科技展示', '文艺演出', '美食活动', '摄影展览', '读书活动', '文艺演出', '手工制作']
  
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
  
  return Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    title: titles[i],
    description: descriptions[i],
    cover: images[i % 8],
    startTime: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000),
    location: locations[i % 8],
    participants: Math.floor(Math.random() * 50) + 10,
    maxParticipants: 100,
    type: types[i],
    content: contents[i],
    organizer: '社区服务中心',
    contact: '010-12345678',
    email: 'service@community.com'
  }))
}

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const toggleFavorite = () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  
  if (isFavorited.value) {
    userStore.removeFavorite('activity', activity.value.id)
    ElMessage.success('已取消收藏')
  } else {
    userStore.addFavorite({
      type: 'activity',
      id: activity.value.id,
      title: activity.value.title,
      cover: activity.value.cover,
      time: activity.value.startTime
    })
    ElMessage.success('收藏成功')
  }
}

const handleRegister = () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  
  activityStore.registerActivity(activity.value.id)
  ElMessage.success('报名成功')
}

const goBack = () => {
  router.back()
}
</script>

<style scoped lang="scss">
.activity-detail-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.back-btn {
  margin-bottom: 20px;
}

.activity-detail {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.detail-header {
  padding: 30px;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  h1 {
    margin: 0;
    font-size: 32px;
    color: #303133;
  }
  
  .header-actions {
    display: flex;
    gap: 10px;
  }
}

.detail-cover {
  width: 100%;
  height: 500px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.detail-info {
  padding: 30px;
  background: #f5f7fa;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  
  .el-icon {
    color: #409eff;
    font-size: 20px;
  }
  
  .label {
    color: #909399;
  }
  
  .value {
    color: #303133;
    font-weight: 500;
  }
}

.detail-content,
.detail-organizer {
  padding: 30px;
  
  h2 {
    margin: 0 0 20px;
    font-size: 24px;
    color: #303133;
    padding-bottom: 10px;
    border-bottom: 2px solid #409eff;
  }
}

.content-text {
  line-height: 1.8;
  color: #606266;
  font-size: 16px;
  
  :deep(h3) {
    margin: 20px 0 10px;
    font-size: 18px;
    color: #303133;
  }
  
  :deep(p) {
    margin: 10px 0;
  }
  
  :deep(ul) {
    margin: 10px 0;
    padding-left: 20px;
  }
  
  :deep(li) {
    margin: 5px 0;
  }
}

.organizer-info {
  p {
    margin: 10px 0;
    font-size: 16px;
    color: #606266;
    
    strong {
      color: #303133;
      margin-right: 10px;
    }
  }
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

@media (max-width: 768px) {
  .detail-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    
    h1 {
      font-size: 24px;
    }
  }
  
  .detail-cover {
    height: 300px;
  }
  
  .detail-info {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .info-item {
    font-size: 14px;
  }
}
</style>
