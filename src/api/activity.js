import request from '@/utils/request'

export function getActivityList(params) {
  return request({
    url: '/activities/list',
    method: 'get',
    params
  })
}

export function registerActivity(activityId) {
  return request({
    url: '/activities/register',
    method: 'post',
    data: { activityId }
  })
}
