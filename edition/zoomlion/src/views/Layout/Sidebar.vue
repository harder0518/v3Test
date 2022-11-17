<template>
<div class="nav">  
        <el-menu 
        :default-active="$route.path"
        class="el-menu-vertical-demo" 
        :collapse="isCollapse"
        background-color="#001030" 
        text-color="#fff"
        router
        @select="select"
        >
            <el-menu-item index="/">
                <i class="el-icon-menu"></i>
                <span slot="title">智能调度台</span>
            </el-menu-item>
            <el-menu-item index="/equipment" >
                <i class="el-icon-document"></i>
                <span slot="title">设备管理</span>
            </el-menu-item>
            <el-menu-item index="/task">
                <i class="el-icon-setting"></i>
                <span slot="title">任务管理</span>
            </el-menu-item>
            <el-menu-item index="/member">
                <i class="el-icon-menu"></i>
                <span slot="title">构件管理</span>
            </el-menu-item>
            <el-menu-item index="/area" >
                <i class="el-icon-document"></i>
                <span slot="title">区域管理</span>
            </el-menu-item>
            <el-menu-item index="/events">
                <i class="el-icon-setting"></i>
                <span slot="title">事件管理</span>
            </el-menu-item>
            <el-submenu index="sets">
                <template slot="title">
                    <i class="el-icon-location"></i>
                    <span slot="title">系统设置</span>
                </template>
                <el-menu-item-group>
                    <el-menu-item index="/role">角色管理</el-menu-item>
                    <el-menu-item index="/user">用户管理</el-menu-item>
                    <el-menu-item index="/nature">属性管理</el-menu-item>
                </el-menu-item-group>
            </el-submenu>
        </el-menu>
</div>
</template>

<script>
export default {
    data() {
      return {
      };
    },
    props:["isCollapse"],
    methods: {
      select(a,b,c){
        console.log(a,b,c)
      }
    },
                
}
</script>

<style lang="less" scoped>
.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 200px;
    min-height: 300px 
    // min-height: 400px;
  }
  .el-menu-vertical-demo{
    border: none;
    // :active{
    //     background: #006cd4;
    //     color: #fff;
    // }
  }

.el-menu-item:hover {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 10px;
}
.nav > .el-submenu__title:hover {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 10px;
}
.el-menu-item.is-active {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 10px;
}
.el-submenu__title.is-active {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 10px;
}
</style>