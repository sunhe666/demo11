import request from '@/utils/request'

export function getMessageList(params) {
  return request({
    url: '/messages/list',
    method: 'get',
    params
  })
}

export function submitMessage(data) {
  return request({
    url: '/messages/submit',
    method: 'post',
    data
  })
}

export function replyMessage(id, data) {
  return request({
    url: `/messages/${id}/reply`,
    method: 'post',
    data
  })
}
