<template>
  <footer class="app-footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <h4>关于我们</h4>
          <p>社区服务平台致力于为居民提供便捷的社区服务</p>
        </div>
        <div class="footer-section">
          <h4>联系方式</h4>
          <p>电话: 400-123-4567</p>
          <p>邮箱: service@community.com</p>
        </div>
        <div class="footer-section">
          <h4>快速链接</h4>
          <router-link to="/news">社区资讯</router-link>
          <router-link to="/activities">活动预告</router-link>
          <router-link to="/services">便民服务</router-link>
        </div>
      </div>
      <div class="copyright">
        © 2025 社区服务平台 版权所有
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.app-footer {
  background: #2c3e50;
  color: #fff;
  margin-top: 60px;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.footer-section {
  h4 {
    margin-bottom: 15px;
    font-size: 16px;
  }
  
  p, a {
    color: #bdc3c7;
    font-size: 14px;
    line-height: 2;
    text-decoration: none;
    display: block;
    
    &:hover {
      color: #fff;
    }
  }
}

.copyright {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #34495e;
  color: #95a5a6;
  font-size: 14px;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
}
</style>
