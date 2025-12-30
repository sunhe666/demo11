import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || 'null'))
  const favorites = ref(JSON.parse(localStorage.getItem('favorites') || '[]'))

  const isLoggedIn = computed(() => !!token.value)

  function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  function setUserInfo(info) {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  function login(loginData) {
    setToken(loginData.token)
    setUserInfo(loginData.userInfo)
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  function addFavorite(item) {
    favorites.value.push(item)
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  function removeFavorite(type, id) {
    favorites.value = favorites.value.filter(f => !(f.type === type && f.id === id))
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  return {
    token,
    userInfo,
    favorites,
    isLoggedIn,
    setToken,
    setUserInfo,
    login,
    logout,
    addFavorite,
    removeFavorite
  }
})
