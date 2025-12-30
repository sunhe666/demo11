import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useMessageStore = defineStore('message', () => {
  // 从localStorage加载或初始化留言数据
  const allMessages = ref(JSON.parse(localStorage.getItem('allMessages') || '[]'))

  // 初始化模拟数据（仅在第一次时）
  if (allMessages.value.length === 0) {
    const names = [
      '张三', '李四', '王五', '赵六', '钱七',
      '孙八', '周九', '吴十', '郑十一', '王十二',
      '陈明', '刘芳', '杨洋', '黄丽', '周杰',
      '吴静', '徐伟', '朱婷', '林峰', '何敏',
      '高强', '梁超', '宋丹', '唐艳', '韩冰'
    ]
    
    const contents = [
      '社区环境越来越好了，感谢物业的辛勤付出！',
      '希望能多组织一些文化活动，丰富居民的业余生活。',
      '社区图书馆的书籍很丰富，孩子们很喜欢。',
      '建议增加一些健身器材，方便居民锻炼身体。',
      '社区的绿化做得很好，每天散步都很舒心。',
      '物业服务态度很好，报修响应及时。',
      '希望能改善一下停车位的问题，车位有点紧张。',
      '社区活动中心的设施很完善，点赞！',
      '建议定期组织消防演练，提高居民安全意识。',
      '社区的垃圾分类做得很好，值得表扬。',
      '希望能增加一些儿童游乐设施。',
      '社区的安保工作做得很到位，很有安全感。',
      '建议开设一些老年人活动课程。',
      '社区的快递柜很方便，解决了收快递的问题。',
      '希望能多组织一些亲子活动。',
      '社区的环境卫生保持得很好。',
      '建议增加一些充电桩，方便新能源车主。',
      '社区的文化氛围很浓厚，经常有各种展览。',
      '希望能改善一下电梯的运行速度。',
      '社区的物业费很合理，服务也很到位。',
      '建议增加一些便民服务设施。',
      '社区的邻里关系很和谐，大家互帮互助。',
      '希望能定期组织健康讲座。',
      '社区的夜间照明很好，晚上散步很安全。',
      '建议增加一些宠物活动区域。'
    ]
    
    const replies = [
      '感谢您的肯定，我们会继续努力！',
      '您的建议很好，我们会尽快安排相关活动。',
      '感谢您的反馈，我们会持续更新图书资源。',
      '您的建议已记录，我们会考虑增加健身器材。',
      '感谢您的认可，我们会继续做好绿化工作。',
      '感谢您的肯定，我们会保持优质服务。',
      '您的问题我们已经注意到，正在协调解决。',
      '感谢您的支持，欢迎常来活动中心。',
      '好建议，我们会定期组织消防演练。',
      '感谢您的配合，垃圾分类需要大家共同努力。',
      '您的建议已记录，我们会考虑增加游乐设施。',
      '感谢您的认可，安全是我们的首要任务。',
      '好建议，我们会开设相关课程。',
      '感谢您的反馈，快递柜确实很方便。',
      '我们会定期组织亲子活动，请关注通知。',
      '感谢您的认可，我们会继续保持。',
      '您的建议很好，我们会考虑安装充电桩。',
      '感谢您的支持，欢迎参加各种文化活动。',
      '您的问题已记录，我们会尽快处理。',
      '感谢您的理解和支持。',
      '我们会不断完善便民服务设施。',
      '和谐的邻里关系需要大家共同维护。',
      '我们会定期邀请专家举办健康讲座。',
      '感谢您的反馈，安全照明很重要。',
      '您的建议已记录，我们会考虑规划宠物区域。'
    ]
    
    allMessages.value = Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      name: names[i],
      email: `user${i + 1}@example.com`,
      content: contents[i],
      createTime: new Date(Date.now() - (i + 1) * 2 * 60 * 60 * 1000),
      status: i % 3 === 0 ? 'replied' : 'pending',
      reply: i % 3 === 0 ? replies[i] : null,
      replyTime: i % 3 === 0 ? new Date(Date.now() - (i + 1) * 2 * 60 * 60 * 1000 + 30 * 60 * 1000) : null
    }))
    
    saveMessages()
  }

  // 保存到localStorage
  function saveMessages() {
    localStorage.setItem('allMessages', JSON.stringify(allMessages.value))
  }

  // 添加新留言
  function addMessage(message) {
    const newMessage = {
      id: Date.now(),
      name: message.name,
      email: message.email,
      content: message.content,
      createTime: new Date(),
      status: 'pending',
      reply: null,
      replyTime: null
    }
    
    allMessages.value.unshift(newMessage)
    saveMessages()
    return newMessage
  }

  // 回复留言
  function replyMessage(id, replyContent) {
    const message = allMessages.value.find(m => m.id === id)
    if (message) {
      message.status = 'replied'
      message.reply = replyContent
      message.replyTime = new Date()
      saveMessages()
    }
  }

  // 删除留言
  function deleteMessage(id) {
    const index = allMessages.value.findIndex(m => m.id === id)
    if (index !== -1) {
      allMessages.value.splice(index, 1)
      saveMessages()
    }
  }

  // 获取用户的留言
  function getUserMessages(email) {
    return allMessages.value.filter(m => m.email === email)
  }

  // 获取分页留言
  function getPagedMessages(page, pageSize) {
    const start = (page - 1) * pageSize
    const end = start + pageSize
    return {
      list: allMessages.value.slice(start, end),
      total: allMessages.value.length
    }
  }

  return {
    allMessages,
    addMessage,
    replyMessage,
    deleteMessage,
    getUserMessages,
    getPagedMessages
  }
})
