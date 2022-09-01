'use strict'
const path = require('path')

function resolve(dir) {
    return path.join(__dirname, dir)
}

const name = 'sks-plguin-el-erp' // 标题
const port = process.env.port || process.env.npm_config_port || 20011 // 端口
var baseTarget='http://192.168.0.110:8080' // 后端地址
baseTarget= 'http://localhost:10011';

var target = process.env.npm_config_target||baseTarget;

// vue.config.js 配置说明
//官方vue.config.js 参考文档 https://cli.vuejs.org/zh/config/#css-loaderoptions
// 这里只列一部分，具体配置参考文档
module.exports = {
    // 部署生产环境和开发环境下的URL。
    // 默认情况下，Vue CLI 会假设你的应用是被部署在一个域名的根路径上
    // 例如 https://www.ruoyi.vip/。如果应用被部署在一个子路径上，你就需要用这个选项指定这个子路径。例如，如果你的应用被部署在 https://www.ruoyi.vip/admin/，则设置 baseUrl 为 /admin/。
    publicPath:  "/",
    // 在npm run build 或 yarn build 时 ，生成文件的目录名称（要和baseUrl的生产环境路径一致）（默认dist）
    outputDir: 'dist',
    // 用于放置生成的静态资源 (js、css、img、fonts) 的；（项目打包之后，静态资源会放在这个文件夹下）
    assetsDir: 'static',
    // 是否开启eslint保存检测，有效值：ture | false | 'error'
    lintOnSave: process.env.NODE_ENV === 'development',
    // 如果你不需要生产环境的 source map，可以将其设置为 false 以加速生产环境构建。
    productionSourceMap: false,
    module: { //要打包的第三方模块
        rules: [
            { test: /\.js|jsx$/, use: 'babel-loader',
                exclude: /node_modules/ }
        ]
    },
    css: {
        loaderOptions: {
            scss:{
                prependData: `@import "/lib/style/element-ui.module.scss"`
            },
            // css: {
            //   // 这里的选项会传递给 css-loader
            // },
            // postcss: {
            //   // 这里的选项会传递给 postcss-loader
            // }
        }
    }
}
