import Vue from 'vue'
import Vuex from 'vuex'
/* eslint-disable */

Vue.use(Vuex)
export default  {
    namespaced:true,
      state: {
        Users:
            {
                user:'admin',
                password:'1234',
            },
      },
      mutations: {
      clearUsers(state){
        state.Users = {
            user:'admin',
            password:'1234'
        }
      },
      setUser(state,payload){
        state.Users = payload;
    },
      }
    }