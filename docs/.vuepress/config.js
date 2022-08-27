const plugins = require('./config/plugins');
const themeConfig = require('./config/theme');

module.exports = {
  theme: '',
  title: 'sks-plugin-el-element ',
  description: '依赖于el-element用于erp的封装组件和工具包',
  base: '/',
  port: '28088',
  themeConfig,
  head: [],
  plugins: [
      ['demo-container'],
      // activeHeaderLinksPlugin({
      //
      // })
      ['@vuepress/active-header-links', {
        //https://vuepress2.netlify.app/zh/reference/plugin/active-header-links.html#%E9%85%8D%E7%BD%AE%E9%A1%B9
          sidebarLinkSelector: '.sidebar-link',
          headerAnchorSelector: '.header-anchor'
      }]
  ],
  markdown: {}
}
