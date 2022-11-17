<template>
  <div class="top">
    <div class="left">
        <i class="iconfont icon-menu" @click="changMenu"></i>
        <img src="@/assets/imgs/logo_2.png" alt="">
    </div>
    <div class="right">
        <img src="" alt="" width="">
        <span>超级管理员</span>
        <i class="iconfont icon-settings-"></i>
    </div>
  </div>
</template>

<script>
export default {
    methods:{
        changMenu(){
            this.$emit("changCollapse")
            console.log("点击了")
        }
    }
}
</script>

<style lang="less" scoped>
.top{
    background-color: #001030;
    border-bottom: 1px solid #004F8A;
    color: #fff;
    font-weight: bold;
    overflow: hidden;
    padding: 0 20px;
    // position: relative;
    height: 50px;
    line-height: 50px;
    .left{
        float: left;
        // height: 50px;
        .iconfont{
            padding: 5px 8px;
            background: #aadb1e;
            border-radius: 5px;
            // transform: .5s;
            // .iconfont:active{
            //     transform: rotateZ(90deg);
            // }
        }
        img{
            width: 40%;
            padding-left: 15px;
            // line-height: 50px;
        }
    }
    .right{
        float: right;
        .iconfont{
            padding-left: 10px;
            font-size: 12px;
        }
    }
}

</style>