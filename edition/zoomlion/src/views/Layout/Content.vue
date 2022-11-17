<template>
  <div>
    <div class="tabs">
        <el-tabs 
          v-model="activeIndex"
          type="card"
          @tab-click="clickTab"
          @tab-remove="removeTab"
          closable
        >
        <el-tab-pane
            v-for="item in openTab"
            :key="item.name"
            :label="item.name"
            :name="item.route"
        >
        </el-tab-pane>
        </el-tabs>
    </div>
    <div class="content">
        <router-view/>
    </div>
  </div>
</template>

<script>
export default {
    data() {
      return {
        // openTab:[]
      }
    },
    methods: {
        clickTab (tab) {
        this.$router.push({path: this.activeIndex})
        console.log(this.$route.path)
        },
        removeTab (target) {
        if(target == ''||target == '/'){
            return
        }
        this.$store.commit('MenuLink/delete_tabs', target)
        if (this.activeIndex === target) {
            // 设置当前激活的路由
            if (this.openTab && this.openTab.length >= 1) {
            console.log('=============', this.openTab[this.openTab.length - 1].route)
            this.$store.commit('MenuLink/set_active_index', this.openTab[this.openTab.length - 1].route)
            this.$router.push({path: this.activeIndex})
            }
        }
        }
    },
    watch: {
    '$route' (to, from) {
      let flag = false
    //   console.log(this.$router.openTab)
      for (let item of this.openTab) {
        if (item.name === to.name) {
          this.$store.commit('MenuLink/set_active_index', to.path)
          flag = true
          break
        }
      }
      if (!flag) {
        this.$store.commit('MenuLink/add_tabs', {route: to.path, name: to.name})
        this.$store.commit('MenuLink/set_active_index', to.path)
      }     
    }
  },
  mounted () {
    // 刷新时以当前路由做为tab加入tabs
    // 当前路由不是首页时，添加首页以及另一页到store里，并设置激活状态
    // 当当前路由是首页时，添加首页到store，并设置激活状态
    
    if (this.$route.path !== '' && this.$route.path !== '/') {
    //   this.$store.commit('MenuLink/add_tabs', {route: '/' , name: '智能调度台'})
      this.$store.commit('MenuLink/add_tabs', {route: this.$route.path , name: this.$route.name })
      this.$store.commit('MenuLink/set_active_index', this.$route.path)   
    //   console.log(this.openTab)   
    } else {
      this.$store.commit('MenuLink/add_tabs', {route: '/', name: '智能调度台'})
      this.$store.commit('MenuLink/set_active_index', '/')      
    //   console.log(this.openTab)
    }
  },
  computed: {
    openTab() {
      // console.log(this)
      return this.$store.state.MenuLink.openTab
    },
    activeIndex: {
      get() {
        return this.$store.state.MenuLink.activeIndex
      },
      set(val) {
        this.$store.commit('MenuLink/set_active_index', val)
      }
    }
  }
}
</script>

<style lang="less" scoped>
.tabs{
    background: #001030;
    // border: none;
}
// .el-tab-pane:hover {
//   background: #006cd4 !important;
//   color: #fff !important;
//   border-radius: 10px;
// }
// .el-tab-pane.is-active {
//   background: #006cd4 !important;
//   color: #fff !important;
//   border-radius: 10px;
// }
::v-deep.el-tabs--card>.el-tabs__header {
    border-bottom: 1px solid #004f8a;
    border-right: 1px solid #004f8a;
    border-left: 1px solid #004f8a;
    margin-bottom: 0;
}
::v-deep.el-tabs--card>.el-tabs__header .el-tabs__nav{
  border:none;
}
::v-deep.el-tabs--card>.el-tabs__header .el-tabs__item{
  border: none;
}
::v-deep.el-tabs--card>.el-tabs__header .el-tabs__item.is-active{
  // border: 1px solid #004f8a;
  background: #006cd4 !important;
  color: #fff !important;
  border: none;
}
::v-deep.el-tabs--card>.el-tabs__header .el-tabs__item.is-closable{
  color: #f5f5f5d9 ;
}
::v-deep.el-tabs--card>.el-tabs__header .el-tabs__item:hover{
  background: #006cd4 !important;
  color: #fff !important;
}
::v-deep.el-tabs--card>.el-tabs__header .el-tabs__item .el-icon-close:hover {
    transform: scale(.9);
    display: inline-block;
}
</style>