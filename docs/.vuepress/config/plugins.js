const plugins = [
    // ['@vuepress/pwa', {
    //     serviceWorker: true, //用于缓存页面的内容以供离线使用
    //     updatePopup: true
    // }],
    ['one-click-copy', {
        copySelector: ['div[class*="language-"] pre', 'div[class*="aside-code"] aside'], // String or Array
        copyMessage: '复制成功~~', // default is 'Copy successfully and then paste it for use.'
        duration: 1000, // prompt message display time.
        showInMobile: false, // whether to display on the mobile side, default: false.
      },
    ],
    ['@vuepress/last-updated',{
        transformer: (timestamp) => {
        const dayjs = require('dayjs')
        return dayjs(timestamp,).format('YYYY-MM-DD HH:mm')
        }
    }],
    ['@vuepress/active-header-links', {
    //https://vuepress2.netlify.app/zh/reference/plugin/active-header-links.html#%E9%85%8D%E7%BD%AE%E9%A1%B9
    //     sidebarLinkSelector: '.sidebar-link',
    //     headerAnchorSelector: '.header-anchor'
    }],
    ['demo-container'],
]

module.exports = plugins;
