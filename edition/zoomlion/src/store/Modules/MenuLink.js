import Vue from 'vue'
import Vuex from 'vuex'
/* eslint-disable */

Vue.use(Vuex)
export default  {
    namespaced:true,
      state: {
        openTab:[],
        activeIndex: ''
      },
      mutations: {
        add_tabs (state, data) {
            // console.log(data)
            // console.log('------stateopen',state.openTab)
            state.openTab.push(data)
          
        },
        delete_tabs (state, route) {
          let index = 0
          for (let gohh of state.openTab) {
            if (gohh.route === route) {
              break
            }
            index++
          }
          state.openTab.splice(index, 1)
        },
        set_active_index (state, index) {
          state.activeIndex = index
        //   console.log(index)
        }
      }
    }