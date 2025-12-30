<template>
  <div class="services-page">
    <Header />
    
    <div class="container">
      <div class="page-header">
        <h1>便民服务</h1>
        <p>为您提供便捷的社区服务</p>
      </div>
      
      <div class="service-grid">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :service="service"
          @click="handleServiceClick"
        />
      </div>
    </div>
    
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import ServiceCard from '@/components/ServiceCard.vue'

const services = ref([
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
])

const handleServiceClick = (service) => {
  ElMessage.info(`${service.title}功能开发中...`)
}
</script>

<style scoped lang="scss">
.services-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.page-header {
  margin-bottom: 40px;
  text-align: center;
  
  h1 {
    margin: 0 0 10px;
    font-size: 32px;
  }
  
  p {
    margin: 0;
    color: #909399;
    font-size: 16px;
  }
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}

/* iPad 适配 (768px - 1024px) */
@media (max-width: 1024px) {
  .service-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}

/* 手机端适配 (< 768px) */
@media (max-width: 768px) {
  .container {
    padding: 20px 15px;
  }
  
  .page-header {
    margin-bottom: 30px;
    
    h1 {
      font-size: 24px;
    }
    
    p {
      font-size: 14px;
    }
  }
  
  .service-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
}
</style>
