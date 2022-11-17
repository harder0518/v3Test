<template>
  <div id="app">
    <!-- <Layout/> -->
    <router-view></router-view>
  </div>
</template>

<script>
import Layout from '@/views/Layout'
export default {
  name: 'app',
  components: {
    Layout,
  }
}
</script>

<style>

</style>
