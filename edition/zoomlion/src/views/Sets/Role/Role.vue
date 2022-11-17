<template>
  <div class="content">
    <div class="area1">
      <div class="name">
        <i>*</i>
        <span>区域名称</span>
        <el-input v-model="input" placeholder="请输入内容"></el-input>
      </div>
      <div class="type">
        <i>*</i>
        <span>区域类型</span>
        <el-select v-model="select" slot="prepend" placeholder="请选择">
            <el-option label="供应区" value="1"></el-option>
            <el-option label="需求区" value="2"></el-option>
        </el-select>
      </div>
    </div>
    <div class="area2">
      <div class="state">
        <span>区域状态</span>
        <el-select v-model="select" slot="prepend" placeholder="请选择">
            <el-option label="空闲" value="1"></el-option>
            <el-option label="忙碌" value="2"></el-option>
        </el-select>
      </div>
      <div class="face">
        <span>区域朝向</span>
        <el-input v-model="input" placeholder="请输入内容"></el-input>
      </div>
    </div>
    <div class="area3">
      
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return{
      input:'',
      select:'',

    }
  }
}
</script>

<style lang="less" scoped>
.content{
  color: #fff;
}

</style>