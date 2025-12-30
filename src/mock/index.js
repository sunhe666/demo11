import Mock from 'mockjs'

// 配置 Mock
Mock.setup({
  timeout: '200-600'
})

// 用户登录
Mock.mock('/api/user/login', 'post', (options) => {
  const { username, password } = JSON.parse(options.body)
  
  if (username && password) {
    return {
      code: 200,
      message: '登录成功',
      data: {
        token: Mock.Random.guid(),
        userInfo: {
          id: 1,
          name: username,
          email: 'user@example.com',
          avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
        }
      }
    }
  }
  
  return {
    code: 400,
    message: '用户名或密码错误'
  }
})

// 获取资讯列表
Mock.mock(/\/api\/news\/list/, 'get', () => {
  const list = Mock.mock({
    'list|20': [{
      'id|+1': 1,
      title: '@ctitle(10, 30)',
      summary: '@cparagraph(1, 3)',
      cover: () => `https://images.unsplash.com/photo-${Mock.Random.integer(1500000000000, 1600000000000)}?w=400`,
      'category|1': ['通知', '活动', '文化'],
      publishTime: '@datetime',
      content: '@cparagraph(5, 10)'
    }]
  })
  
  return {
    code: 200,
    data: {
      list: list.list,
      total: 20
    }
  }
})

// 获取活动列表
Mock.mock(/\/api\/activities\/list/, 'get', () => {
  const list = Mock.mock({
    'list|15': [{
      'id|+1': 1,
      title: '@ctitle(5, 15)',
      description: '@cparagraph(1, 2)',
      cover: () => `https://images.unsplash.com/photo-${Mock.Random.integer(1500000000000, 1600000000000)}?w=400`,
      startTime: '@datetime',
      location: '@county(true)',
      'participants|10-80': 50,
      maxParticipants: 100
    }]
  })
  
  return {
    code: 200,
    data: {
      list: list.list,
      total: 15
    }
  }
})

// 活动报名
Mock.mock('/api/activities/register', 'post', {
  code: 200,
  message: '报名成功'
})

// 获取留言列表
Mock.mock(/\/api\/messages\/list/, 'get', () => {
  const list = Mock.mock({
    'list|25': [{
      'id|+1': 1,
      name: '@cname',
      email: '@email',
      content: '@cparagraph(1, 3)',
      createTime: '@datetime',
      'status|1': ['pending', 'replied'],
      reply: function() {
        return this.status === 'replied' ? '@cparagraph(1, 2)' : null
      }
    }]
  })
  
  return {
    code: 200,
    data: {
      list: list.list,
      total: 25
    }
  }
})

// 提交留言
Mock.mock('/api/messages/submit', 'post', {
  code: 200,
  message: '留言提交成功'
})

export default Mock
