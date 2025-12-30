import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGlobalStore = defineStore('global', () => {
  const loading = ref(false)
  const dialogVisible = ref(false)
  const theme = ref('light')

  function setLoading(status) {
    loading.value = status
  }

  function setDialogVisible(status) {
    dialogVisible.value = status
  }

  function setTheme(newTheme) {
    theme.value = newTheme
  }

  return {
    loading,
    dialogVisible,
    theme,
    setLoading,
    setDialogVisible,
    setTheme
  }
})
