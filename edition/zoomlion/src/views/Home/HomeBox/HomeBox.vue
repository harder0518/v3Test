<template>
    <div class="content">
      <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
        <!-- 表单内容区 -->
        <FormModule ref="dialog" :baseForm="baseForm" :message="message"/>
        <!-- 弹框底部区域 -->
        <span slot="footer" class="dialog-footer">
          <el-button type="info" @click="clearForm" icon="el-icon-close">关闭</el-button>
          <el-button type="primary" @click="submitForm" v-show="this.message == false" icon="el-icon-document-checked">保存</el-button>
        </span>
      </el-dialog>
    </div>
  </template>
      
  <script>
  import FormModule from './FormModule.vue';
  export default {
    components: { FormModule },
    props: { },
    data() {
      return {
        dialogVisible: false, //控制新建弹框
        taskSort:false,    //控制任务排序弹框
        title:'新建临时任务',//弹窗标题
        message:false,    //控制表单是否可编辑 以及 表单的按钮是否含有保存
        // 表单基本数据
        baseForm: {
          //表单容器-对象
          name: '',   //任务名称
          taskType: '',   //任务类型
          planStart: '',  //计划开始时间
          planEnd: '',    //计划结束事件
          member:'',      //构件
          weight:'',      //构件重量
          baffle:'',      //挡板方向
          memberType: '', //构件类型
          longs: '',      //挖沟长度
          widths: '',     //挖沟宽度
          deeps: '',      //挖沟深度
          heights: '',      //限高
          gear: '',      //泵送挡位
          slop: '',      //坡度
          slopHeight: '', //坡高
          spot:'2',        //区域
          spot1:'2',     //具体坐标
          spot2:'2',        //区域
          face:'',        //朝向角度
          face1:'',        //朝向角度
          face2:'',        //朝向角度
          X:'0',
          Y:'0',
          Z:'0',
          X1:'0',
          Y1:'0',
          Z1:'0',
          X2:'0',
          Y2:'0',
          Z2:'0',
        },
      };
    },
    methods: {
      // 表单保存按钮事件
      submitForm() {
        console.log("获取输入的信息", this.baseForm,);
        // console.log("---时间---",this.baseForm.planStart.Data())
        // 设置表单检验
        this.$refs.dialog.$refs.baseForm.validate((valid) => {
          console.log('-----valid',valid)
            if (valid) {
                // 自定义事件,通知父组件进行添加表单
                this.$emit('addList',this.baseForm)
                // 清空表单数据
                this.clearForm()
              } else {
                return false;
              }
            });
      },
      /**
       * 清空表单数据列表
       */
      clearForm() {
        this.dialogVisible = false; //1.关闭弹框
        // 清空表单 自己手动初始化goodsForm
        this.baseForm = {
          //表单容器-对象
          name: '',   //任务名称
          taskType: '',   //任务类型
          executece: '',  //执行设备
          state: '',      //任务状态
          planStart: '',  //计划开始时间
          planEnd: '',    //计划结束事件
          actStart: '',   //实际开始时间
          actEnd: '',     //实际结束时间
          now: '',        //当前阶段
          member:'',      //构件
          weight:'',      //构件重量
          baffle:'',      //挡板方向
          memberType: '', //构件类型
          longs: '',      //挖沟长度
          widths: '',     //挖沟宽度
          deeps: '',      //挖沟深度
          heights: '',      //限高
          gear: '',      //泵送挡位
          slop: '',      //坡度
          slopHeight: '', //坡高
          spot:'2',        //区域
          spot1:'2',     //具体坐标
          spot2:'2',        //区域
          face:'',        //朝向角度
          face1:'',        //朝向角度
          face2:'',        //朝向角度
          X:'0',
          Y:'0',
          Z:'0',
          X1:'0',
          Y1:'0',
          Z1:'0',
          X2:'0',
          Y2:'0',
          Z2:'0',
        };
        this.$refs.dialog.show = '';
      },
    },
  };
  </script>
      
  <style lang="less" scoped>
  ::v-deep .el-dialog>.el-dialog__body{
  height: 50vh;
  overflow: auto;
}
 ::v-deep .el-input.is-disabled .el-input__inner{
  color: black !important;
 }
 /*定义滚动条轨道 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-track  
{  
    border-radius: 2.5px;
  // 设置滚动条滑块样式
    background: #e2dfdf !important;
} 
  
/*定义滑块 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-thumb  
{  
    background: #6a6e6f !important;
    border-radius: 2.5px;
} 
  </style>