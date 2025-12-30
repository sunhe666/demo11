<template>
  <el-form
    ref="formRef"
    :model="form"
    :rules="rules"
    label-width="80px"
    class="message-form"
  >
    <el-form-item label="昵称" prop="name">
      <el-input v-model="form.name" placeholder="当前登录用户" disabled />
    </el-form-item>
    
    <el-form-item label="邮箱" prop="email">
      <el-input v-model="form.email" placeholder="当前登录用户邮箱" disabled />
    </el-form-item>
    
    <el-form-item label="留言内容" prop="content">
      <el-input
        v-model="form.content"
        type="textarea"
        :rows="5"
        placeholder="请输入留言内容"
        maxlength="500"
        show-word-limit
      />
    </el-form-item>
    
    <el-form-item>
      <el-button type="primary" :loading="loading" @click="handleSubmit">
        提交留言
      </el-button>
      <el-button @click="handleReset">重置</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'

const emit = defineEmits(['submit'])
const userStore = useUserStore()

const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  name: '',
  email: '',
  content: ''
})

const rules = {
  name: [
    { required: true, message: '请输入昵称', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入留言内容', trigger: 'blur' },
    { min: 10, max: 500, message: '留言内容在 10 到 500 个字符', trigger: 'blur' }
  ]
}

// 初始化时填充用户信息
onMounted(() => {
  if (userStore.userInfo) {
    form.name = userStore.userInfo.name
    form.email = userStore.userInfo.email
  }
})

const handleSubmit = async () => {
  const valid = await formRef.value.validate()
  if (valid) {
    loading.value = true
    emit('submit', { ...form })
    setTimeout(() => {
      loading.value = false
      // 只重置留言内容，保留用户信息
      form.content = ''
    }, 1000)
  }
}

const handleReset = () => {
  form.content = ''
}
</script>

<style scoped lang="scss">
.message-form {
  max-width: 600px;
  
  :deep(.el-input.is-disabled .el-input__inner) {
    color: #606266;
    background-color: #f5f7fa;
    cursor: not-allowed;
  }
}
</style>
