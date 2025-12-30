<template>
  <header class="app-header">
    <div class="header-container">
      <div class="logo" @click="$router.push('/')">
        <el-icon><House /></el-icon>
        <span class="logo-text">社区服务平台</span>
      </div>
      
      <!-- 移动端菜单按钮 -->
      <el-button 
        class="mobile-menu-btn" 
        :icon="Menu" 
        @click="mobileMenuVisible = !mobileMenuVisible"
        text
      />
      
      <!-- 桌面端导航 -->
      <nav class="nav-menu desktop-nav">
        <router-link to="/" class="nav-item">首页</router-link>
        <router-link to="/news" class="nav-item">社区资讯</router-link>
        <router-link to="/activities" class="nav-item">活动预告</router-link>
        <router-link to="/services" class="nav-item">便民服务</router-link>
        <router-link to="/message-board" class="nav-item">留言板</router-link>
      </nav>

      <div class="user-section">
        <div v-if="isLoggedIn" class="user-info" @click="$router.push('/user/profile')">
          <el-icon><User /></el-icon>
          <span class="user-name">{{ userInfo?.name || '用户' }}</span>
        </div>
        <el-button v-else type="primary" size="small" @click="$router.push('/login')">
          登录
        </el-button>
      </div>
    </div>
    
    <!-- 移动端菜单 -->
    <transition name="slide">
      <nav v-if="mobileMenuVisible" class="mobile-nav">
        <router-link to="/" class="mobile-nav-item" @click="mobileMenuVisible = false">首页</router-link>
        <router-link to="/news" class="mobile-nav-item" @click="mobileMenuVisible = false">社区资讯</router-link>
        <router-link to="/activities" class="mobile-nav-item" @click="mobileMenuVisible = false">活动预告</router-link>
        <router-link to="/services" class="mobile-nav-item" @click="mobileMenuVisible = false">便民服务</router-link>
        <router-link to="/message-board" class="mobile-nav-item" @click="mobileMenuVisible = false">留言板</router-link>
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { House, User, Menu } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const mobileMenuVisible = ref(false)

const isLoggedIn = computed(() => userStore.isLoggedIn)
const userInfo = computed(() => userStore.userInfo)
</script>

<style scoped lang="scss">
.app-header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: bold;
  color: #409eff;
  cursor: pointer;
  
  .el-icon {
    font-size: 24px;
  }
}

.mobile-menu-btn {
  display: none;
  font-size: 24px;
}

.desktop-nav {
  display: flex;
  gap: 30px;
  flex: 1;
  justify-content: center;
}

.nav-item {
  color: #333;
  text-decoration: none;
  transition: color 0.3s;
  white-space: nowrap;
  
  &:hover, &.router-link-active {
    color: #409eff;
  }
}

.user-section {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  color: #606266;
  
  &:hover {
    color: #409eff;
  }
}

.mobile-nav {
  display: none;
}

/* iPad 适配 (768px - 1024px) */
@media (max-width: 1024px) {
  .desktop-nav {
    gap: 20px;
  }
  
  .nav-item {
    font-size: 14px;
  }
}

/* 手机端适配 (< 768px) */
@media (max-width: 768px) {
  .header-container {
    padding: 0 15px;
  }
  
  .logo-text {
    font-size: 16px;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  .desktop-nav {
    display: none;
  }
  
  .user-name {
    display: none;
  }
  
  .mobile-nav {
    display: flex;
    flex-direction: column;
    background: #fff;
    border-top: 1px solid #e4e7ed;
    padding: 10px 0;
  }
  
  .mobile-nav-item {
    padding: 12px 20px;
    color: #333;
    text-decoration: none;
    transition: all 0.3s;
    
    &:hover, &.router-link-active {
      background: #f5f7fa;
      color: #409eff;
    }
  }
}

/* 动画 */
.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from, .slide-leave-to {
  max-height: 0;
  opacity: 0;
}

.slide-enter-to, .slide-leave-from {
  max-height: 300px;
  opacity: 1;
}
</style>
