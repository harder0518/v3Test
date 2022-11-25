<template>
    <div class="layout">
        <Head class="head" @changCollapse='changCollapse'/>
        <Sidebar class="sidebar" :isCollapse='isCollapse' />
        <Content class="content" :class="{isActive:isCollapse}"/>
    </div>
    </template>
    
    <script>
    import Head from './Head.vue'
    import Sidebar from './Sidebar.vue';
    import Content from './Content.vue';
    export default {
        data(){
            return{
                isCollapse:false
            }
        },
        components:{
            Head,
            Sidebar,
            Content
        },
        methods: {
            changCollapse(){
                this.isCollapse = !this.isCollapse
            }
        },
    }
    </script>
    
    <style lang="less" scoped>      
    .layout{
        // background-image: url('@/assets/imgs/bg.jpg');
            .sidebar{
            background: #001030 !important;
            position: fixed;
            top: 51px;
            bottom: 0;
            }
            .content{
                margin-left: 200px;
                transition: all 0.5s;
            }
            .isActive{
                margin-left: 64px;
            }
        }
    </style>