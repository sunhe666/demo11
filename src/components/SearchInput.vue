<template>
  <div class="search-input">
    <el-input
      v-model="keyword"
      placeholder="搜索..."
      clearable
      @keyup.enter="handleSearch"
      @clear="handleClear"
    >
      <template #suffix>
        <el-icon class="search-icon" @click="handleSearch">
          <Search />
        </el-icon>
      </template>
    </el-input>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'

const emit = defineEmits(['search'])

const keyword = ref('')

const handleSearch = () => {
  emit('search', keyword.value)
}

const handleClear = () => {
  emit('search', '')
}
</script>

<style scoped lang="scss">
.search-input {
  width: 200px;
}

.search-icon {
  cursor: pointer;
  
  &:hover {
    color: #409eff;
  }
}

@media (max-width: 768px) {
  .search-input {
    width: 150px;
  }
}
</style>
