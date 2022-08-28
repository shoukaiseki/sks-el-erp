const plugins = require('./config/plugins');
const themeConfig = require('./config/theme');

module.exports = {
    // theme: '',
    title: 'sks-plugin-el-element ',
    description: '依赖于el-element用于erp的封装组件和工具包',
    // base: '/',
    // port: '28088',
    scrollOffset: 'header',
    head: [
        ['link', { rel: 'icon', href: 'https://cdn.jsdelivr.net/gh/qqlcx5/figure-bed@v1.0.0/image/polar_bear.jpg' }],
        ['meta', { name: 'viewport', content: 'width=device-width,initial-scale=1,user-scalable=no' }],
        ['meta', {
            name: 'keywords',
            content: 'Autumn框架,JavaScript,js,ES6,TypeScript,vue,python,css3,html5,Node,git,github,markdown'},
        ],
        ['meta', { name: 'themeBak-color', content: '#11a8cd' }], // 移动浏览器主题颜色
        // ['script', { async: 'async', src: 'https://hm.baidu.com/hm.js?662dade0b3fe9911e80442e86935e233'}],
    ],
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
    themeConfig,
    // markdown: {}
}
