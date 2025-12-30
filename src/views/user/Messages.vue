<template>
  <div class="messages-page">
    <h2>我的留言</h2>
    
    <div v-if="messages.length > 0" class="message-list">
      <div v-for="message in messages" :key="message.id" class="message-item">
        <div class="message-header">
          <span class="time">{{ formatDate(message.createTime) }}</span>
          <el-tag :type="message.status === 'replied' ? 'success' : 'warning'" size="small">
            {{ message.status === 'replied' ? '已回复' : '待回复' }}
          </el-tag>
        </div>
        <div class="message-content">{{ message.content }}</div>
        <div v-if="message.reply" class="message-reply">
          <div class="reply-header">
            <el-icon><ChatDotRound /></el-icon>
            <span class="reply-label">管理员回复</span>
            <span class="reply-time">{{ formatDate(message.replyTime) }}</span>
          </div>
          <div class="reply-content">{{ message.reply }}</div>
        </div>
      </div>
    </div>
    
    <el-empty v-else description="您还没有发表过留言">
      <el-button type="primary" @click="goToMessageBoard">去留言板</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ChatDotRound } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useMessageStore } from '@/stores/message'

const router = useRouter()
const userStore = useUserStore()
const messageStore = useMessageStore()

// 获取当前用户的留言
const messages = computed(() => {
  if (!userStore.userInfo) return []
  return messageStore.getUserMessages(userStore.userInfo.email)
})

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN')
}

const goToMessageBoard = () => {
  router.push('/message-board')
}
</script>

<style scoped lang="scss">
.messages-page {
  h2 {
    margin: 0 0 20px;
  }
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.message-item {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  transition: all 0.3s;
  
  &:hover {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.time {
  color: #909399;
  font-size: 14px;
}

.message-content {
  line-height: 1.8;
  margin-bottom: 15px;
  color: #606266;
  font-size: 15px;
}

.message-reply {
  background: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  margin-top: 15px;
  border-left: 3px solid #409eff;
}

.reply-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  color: #409eff;
  font-size: 14px;
  
  .reply-label {
    font-weight: bold;
  }
  
  .reply-time {
    color: #909399;
    margin-left: auto;
  }
}

.reply-content {
  color: #606266;
  line-height: 1.6;
  font-size: 14px;
}
</style>
