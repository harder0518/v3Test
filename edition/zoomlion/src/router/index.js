import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/views/Layout'
import Login from '@/views/Login/Login.vue';

const Home = ()=>import('@/views/Home/Home.vue')
const Task  = ()=>import('@/views/Task/Task')
const Area  = ()=>import('@/views/Area/Area')
const Events  = ()=>import('@/views/Events/Events')
const Member  = ()=>import('@/views/Member/Member')
const Equipment  = ()=>import('@/views/Equipment/Equipment')
const Role  = ()=>import('@/views/Sets/Role/Role.vue')
const User  = ()=>import('@/views/Sets/User/User.vue')
const Nature  = ()=>import('@/views/Sets/Nature/Nature.vue')



Vue.use(VueRouter)

const routes = [
  {
    path:'/',
    component:Layout,
    //路由元信息
    meta:{
      isLogin:true
    },
    children:[
      {
        path:'/',
        name:'智能调度台',
        component:Home
      },
      {
        path:'/task',
        name:'任务管理',
        component:Task
      },
      {
        path:'/area',
        name:'区域管理',
        component:Area
      },
      {
        path:'/events',
        name:'事件管理',
        component:Events
      },
      {
        path:'/member',
        name:'构件管理',
        component:Member
      },
      {
        path:'/equipment',
        name:'设备管理',
        component:Equipment
      },
      {
        path:'/role',
        name:'角色管理',
        component:Role,
      },
      {
        path:'/user',
        name:'用户管理',
        component:User,
      },
      {
        path:'/nature',
        name:'属性管理',
        component:Nature,
      }
    ]
  },
  {
    path:'/login',
    name:'Login',
    component:Login
  }
]

const router = new VueRouter({
  routes
})

export default router
