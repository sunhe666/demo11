import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNewsStore = defineStore('news', () => {
  const newsList = ref([])
  const currentCategory = ref('all')
  const searchKeyword = ref('')
  const currentPage = ref(1)
  const pageSize = ref(10)
  const total = ref(0)

  function setNewsList(list) {
    newsList.value = list
  }

  function setCategory(category) {
    currentCategory.value = category
    currentPage.value = 1
  }

  function setSearchKeyword(keyword) {
    searchKeyword.value = keyword
    currentPage.value = 1
  }

  function setPage(page) {
    currentPage.value = page
  }

  function setTotal(count) {
    total.value = count
  }

  return {
    newsList,
    currentCategory,
    searchKeyword,
    currentPage,
    pageSize,
    total,
    setNewsList,
    setCategory,
    setSearchKeyword,
    setPage,
    setTotal
  }
})
