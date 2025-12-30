<template>
  <div class="user-page">
    <Header />
    
    <div class="container">
      <div class="user-layout">
        <aside class="user-sidebar">
          <div class="user-card">
            <img :src="userInfo?.avatar" alt="avatar" class="avatar" />
            <h3>{{ userInfo?.name }}</h3>
            <p>{{ userInfo?.email }}</p>
          </div>
          
          <nav class="user-nav">
            <router-link to="/user/profile" class="nav-item">
              <el-icon><User /></el-icon>
              个人信息
            </router-link>
            <router-link to="/user/favorites" class="nav-item">
              <el-icon><Star /></el-icon>
              我的收藏
            </router-link>
            <router-link to="/user/messages" class="nav-item">
              <el-icon><ChatDotRound /></el-icon>
              我的留言
            </router-link>
            <div class="nav-item logout" @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </div>
          </nav>
        </aside>
        
        <main class="user-content">
          <router-view />
        </main>
      </div>
    </div>
    
    <Footer />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, Star, ChatDotRound, SwitchButton } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)

const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    userStore.logout()
    ElMessage.success('已退出登录')
    router.push('/login')
  } catch {
    // 取消操作
  }
}
</script>

<style scoped lang="scss">
.user-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.user-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 30px;
}

.user-sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.user-card {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  text-align: center;
  
  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    margin-bottom: 15px;
  }
  
  h3 {
    margin: 0 0 10px;
    font-size: 18px;
  }
  
  p {
    margin: 0;
    color: #909399;
    font-size: 14px;
  }
}

.user-nav {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 20px;
  color: #606266;
  text-decoration: none;
  transition: all 0.3s;
  cursor: pointer;
  
  &:hover, &.router-link-active {
    background: #ecf5ff;
    color: #409eff;
  }
  
  &.logout {
    color: #f56c6c;
    
    &:hover {
      background: #fef0f0;
    }
  }
}

.user-content {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  min-height: 500px;
}

@media (max-width: 768px) {
  .user-layout {
    grid-template-columns: 1fr;
  }
}
</style>
