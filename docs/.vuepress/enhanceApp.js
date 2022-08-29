import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import '/index.js'
import Vue from "vue";



export default async ({
  Vue
}) => {
  if (typeof process === 'undefined') {
    Vue.use(ElementUI)
  }
}

Vue.prototype.checkRole=()=>{
  return true
}

import Dialog40 from "./example/dialog/Dialog40";
Vue.component("Dialog40",Dialog40)
import ShowRemoteCodeDialog from './component/show-remote-code-dialog'
Vue.component('ShowRemoteCodeDialog',ShowRemoteCodeDialog)

