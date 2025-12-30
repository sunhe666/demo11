<template>
  <div class="message-board-page">
    <Header />
    
    <div class="container">
      <div class="page-header">
        <h1>留言板</h1>
      </div>
      
      <div class="message-form-section">
        <h3>发表留言</h3>
        <div v-if="!isLoggedIn" class="login-tip">
          <el-alert
            title="请先登录"
            type="info"
            description="您需要登录后才能发表留言"
            show-icon
            :closable="false"
          >
            <template #default>
              <el-button type="primary" size="small" @click="$router.push('/login')">
                立即登录
              </el-button>
            </template>
          </el-alert>
        </div>
        <MessageForm v-else @submit="handleSubmit" />
      </div>
      
      <div class="message-list-section">
        <h3>留言列表 (共 {{ total }} 条)</h3>
        <div class="message-list">
          <div v-for="message in messageList" :key="message.id" class="message-item">
            <div class="message-header">
              <div class="user-info">
                <strong>{{ message.name }}</strong>
                <span class="email">{{ message.email }}</span>
                <el-tag :type="getStatusType(message.status)" size="small">
                  {{ getStatusText(message.status) }}
                </el-tag>
              </div>
              <span class="time">{{ formatDate(message.createTime) }}</span>
            </div>
            <div class="message-content">{{ message.content }}</div>
            
            <!-- 管理员回复 -->
            <div v-if="message.reply" class="message-reply">
              <div class="reply-header">
                <el-icon><ChatDotRound /></el-icon>
                <span class="reply-label">管理员回复</span>
                <span class="reply-time">{{ formatDate(message.replyTime) }}</span>
              </div>
              <div class="reply-content">{{ message.reply }}</div>
            </div>
            
            <div class="message-footer">
              <el-button 
                v-if="!message.reply" 
                text 
                type="primary" 
                size="small" 
                @click="handleReply(message.id)"
              >
                <el-icon><ChatLineRound /></el-icon>
                回复
              </el-button>
              <el-button 
                v-if="isMyMessage(message)" 
                text 
                type="danger" 
                size="small" 
                @click="handleDelete(message.id)"
              >
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </div>
        </div>
        
        <Pagination
          :total="total"
          :page="currentPage"
          :page-size="pageSize"
          @change="handlePageChange"
        />
      </div>
    </div>
    
    <!-- 回复对话框 -->
    <el-dialog
      v-model="replyDialogVisible"
      title="回复留言"
      width="500px"
    >
      <el-input
        v-model="replyContent"
        type="textarea"
        :rows="5"
        placeholder="请输入回复内容"
        maxlength="500"
        show-word-limit
      />
      <template #footer>
        <el-button @click="replyDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitReply">提交回复</el-button>
      </template>
    </el-dialog>
    
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ChatDotRound, ChatLineRound, Delete } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useMessageStore } from '@/stores/message'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import MessageForm from '@/components/MessageForm.vue'
import Pagination from '@/components/Pagination.vue'

const userStore = useUserStore()
const messageStore = useMessageStore()

const isLoggedIn = computed(() => userStore.isLoggedIn)

const messageList = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)
const replyDialogVisible = ref(false)
const replyContent = ref('')
const currentReplyId = ref(null)

onMounted(() => {
  loadMessages()
})

const loadMessages = () => {
  const result = messageStore.getPagedMessages(currentPage.value, pageSize.value)
  messageList.value = result.list
  total.value = result.total
}

const handleSubmit = (data) => {
  messageStore.addMessage(data)
  ElMessage.success('留言提交成功，管理员会尽快回复')
  
  // 回到第一页并重新加载
  currentPage.value = 1
  loadMessages()
}

const handleReply = (id) => {
  currentReplyId.value = id
  replyContent.value = ''
  replyDialogVisible.value = true
}

const submitReply = () => {
  if (!replyContent.value.trim()) {
    ElMessage.warning('请输入回复内容')
    return
  }
  
  messageStore.replyMessage(currentReplyId.value, replyContent.value)
  
  ElMessage.success('回复成功')
  replyDialogVisible.value = false
  replyContent.value = ''
  currentReplyId.value = null
  
  // 重新加载当前页
  loadMessages()
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这条留言吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    messageStore.deleteMessage(id)
    
    ElMessage.success('删除成功')
    
    // 如果当前页没有数据了，回到上一页
    const result = messageStore.getPagedMessages(currentPage.value, pageSize.value)
    if (result.list.length === 0 && currentPage.value > 1) {
      currentPage.value--
    }
    
    loadMessages()
  } catch {
    // 取消删除
  }
}

const handlePageChange = ({ page, pageSize: size }) => {
  currentPage.value = page
  pageSize.value = size
  loadMessages()
}

const formatDate = (date) => {
  return new Date(date).toLocaleString('zh-CN')
}

const getStatusText = (status) => {
  return status === 'replied' ? '已回复' : '待回复'
}

const getStatusType = (status) => {
  return status === 'replied' ? 'success' : 'warning'
}

// 判断是否是当前用户的留言
const isMyMessage = (message) => {
  return userStore.userInfo && message.email === userStore.userInfo.email
}
</script>

<style scoped lang="scss">
.message-board-page {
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

.message-form-section,
.message-list-section {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  margin-bottom: 30px;
  
  h3 {
    margin: 0 0 20px;
    font-size: 20px;
  }
}

.login-tip {
  :deep(.el-alert) {
    margin-bottom: 0;
  }
  
  :deep(.el-alert__content) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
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
  margin-bottom: 15px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  
  strong {
    font-size: 16px;
    color: #303133;
  }
  
  .email {
    color: #909399;
    font-size: 14px;
  }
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
  margin-bottom: 15px;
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

.message-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

@media (max-width: 768px) {
  .message-form-section,
  .message-list-section {
    padding: 20px;
  }
  
  .user-info {
    flex-wrap: wrap;
  }
}
</style>
