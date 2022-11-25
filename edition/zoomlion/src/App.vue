<template>
  <div id="app">
    <!-- <Layout/> -->
    <router-view></router-view>
  </div>
</template>

<script>
import Layout from '@/views/Layout'
import Login from '@/views/Login/Login.vue'
export default {
  name: 'app',
  components: {
    Layout,
    Login
  }
}
</script>

<style>

</style>
