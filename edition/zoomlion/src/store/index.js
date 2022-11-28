import Vue from 'vue'
import Vuex from 'vuex'
import MenuLink from './Modules/MenuLink'
import UserTab from './Modules/UserTab';
Vue.use(Vuex)

export default new Vuex.Store({
  state: {
  },
  getters: {
  },
  mutations: {
  },
  actions: {
  },
  modules: {
    MenuLink,
    UserTab
  }
})
