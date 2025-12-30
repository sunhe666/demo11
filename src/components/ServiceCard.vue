<template>
  <div class="service-card">
    <div class="service-icon">
      <el-icon :size="40">
        <CreditCard v-if="service.icon === 'CreditCard'" />
        <Tools v-else-if="service.icon === 'Tools'" />
        <Box v-else-if="service.icon === 'Box'" />
        <FirstAidKit v-else-if="service.icon === 'FirstAidKit'" />
        <House v-else-if="service.icon === 'House'" />
        <Van v-else-if="service.icon === 'Van'" />
        <Service v-else />
      </el-icon>
    </div>
    <h3>{{ service.title }}</h3>
    <p>{{ service.description }}</p>
  </div>
</template>

<script setup>
import { CreditCard, Tools, Box, FirstAidKit, House, Van, Service } from '@element-plus/icons-vue'

defineProps({
  service: {
    type: Object,
    required: true
  }
})
</script>

<style scoped lang="scss">
.service-card {
  background: #fff;
  border-radius: 8px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
}

.service-icon {
  color: #409eff;
  margin-bottom: 15px;
}

h3 {
  margin: 0 0 10px;
  font-size: 18px;
}

p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  min-height: 60px;
}
</style>
