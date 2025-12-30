import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useActivityStore = defineStore('activity', () => {
  const activityList = ref([])
  const filterDate = ref('')
  const registeredActivities = ref(new Set())

  function setActivityList(list) {
    activityList.value = list
  }

  function setFilterDate(date) {
    filterDate.value = date
  }

  function registerActivity(activityId) {
    registeredActivities.value.add(activityId)
  }

  function isRegistered(activityId) {
    return registeredActivities.value.has(activityId)
  }

  return {
    activityList,
    filterDate,
    registeredActivities,
    setActivityList,
    setFilterDate,
    registerActivity,
    isRegistered
  }
})
