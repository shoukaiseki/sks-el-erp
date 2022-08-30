import Element from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import '/index.js'
import Vue from "vue";

//在config.js中导入
// import './styles/element-variables.scss'
// import './styles/index.scss' // global css


export default async ({
  Vue
}) => {
  if (typeof process === 'undefined') {
    Element.Table.props.border={
      default: true,
      type: Boolean
    }
    Vue.use(Element,{
      size: "mini"
    })
  }
}
Vue.config.productionTip = false;

Vue.prototype.checkRole=()=>{
  return true
}

import ShowRemoteCodeDialog from './component/show-remote-code-dialog'
Vue.component('ShowRemoteCodeDialog',ShowRemoteCodeDialog)

import Dialog40 from "./example/dialog/Dialog40";
Vue.component("Dialog40",Dialog40)
import Page40 from "./example/page/Page40";
Vue.component('Page40',Page40)
