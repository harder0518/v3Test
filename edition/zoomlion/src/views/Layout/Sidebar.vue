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
                <i class="iconfont">&#xe61e;  </i>
                <span slot="title">智能调度台</span>
            </el-menu-item>
            <el-menu-item index="/equipment" >
              <i class="iconfont">&#xe62b;  </i>
                <span slot="title">设备管理</span>
            </el-menu-item>
            <el-menu-item index="/task">
              <i class="iconfont">&#xf0f5;  </i>
                <span slot="title">任务管理</span>
            </el-menu-item>
            <el-menu-item index="/member">
              <i class="iconfont">&#xe60c;  </i>
                <span slot="title">构件管理</span>
            </el-menu-item>
            <el-menu-item index="/area" >
              <i class="iconfont">&#xe673;  </i>
                <span slot="title">区域管理</span>
            </el-menu-item>
            <el-menu-item index="/events">
              <i class="iconfont">&#xe613;  </i>
                <span slot="title">事件管理</span>
            </el-menu-item>
            <el-submenu index="sets">
                <template slot="title">
                  <i class="iconfont">&#xe62a;  </i>
                    <span slot="title">系统设置</span>
                </template>
                <el-menu-item-group>
                    <el-menu-item index="/role">
                      <i class="iconfont">&#xe62e;  </i>
                      角色管理
                    </el-menu-item>
                    <el-menu-item index="/user">
                      <i class="iconfont">&#xe620;  </i>
                      用户管理
                    </el-menu-item>
                    <el-menu-item index="/nature">
                      <i class="iconfont">&#xe607;  </i>
                      属性管理
                    </el-menu-item>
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
  }
  .el-menu-vertical-demo{
    border: none;
    margin-top: 8px;
  }

.el-menu-item:hover {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 6px !important;
}
.nav > .el-submenu__title:hover {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 6px !important;
}
.el-menu-item.is-active {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 6px !important;
}
.el-submenu__title.is-active {
  background: #006cd4 !important;
  color: #fff !important;
  border-radius: 6px !important;
}
::v-deep .el-menu-item{
  height: 36px !important;
  line-height: 36px !important;
  margin: 3px;
}
::v-deep .el-submenu__title{
  height: 36px !important;
  line-height: 36px !important;
  margin: 3px;
}
</style>