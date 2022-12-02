import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import './plugins/element.js'
import '@/assets/css/base.css'
import '@/assets/css/clearfix.less'
import './router/Islogin'
import './Static/fonticon/iconfont.css'
import 'vbest-ui/dist/vbest-ui.css'
import VbestUi from 'vbest-ui'
Vue.use(VbestUi)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
