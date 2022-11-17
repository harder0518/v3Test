<template>
  <div class="content">
    <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
      <!-- 表单内容区 -->
      <FormModule :baseForm="baseForm"/>
      <!-- 弹框底部区域 -->
      <span slot="footer" class="dialog-footer">
        <el-button @click="clearForm">取 消</el-button>
        <el-button type="primary" @click="submitForm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
    
<script>
import FormModule from './FormModule.vue';
export default {
  components: { FormModule },
  props: {
    title: {
      type: String,
      default: "新建窗口",
    },
    // rowData: {
    //   type: Object,
    //   default: function () {
    //     return {};
    //   },
    // },
  },
  data() {
    return {
      dialogVisible: false, //控制弹框
      // 表单基本数据
      baseForm: {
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
                memberType:'',      //构件类型
            },
    };
  },
  methods: {
    getForm(val){
      this.baseForm = val
    },
    submitForm() {
      console.log("获取输入的信息", this.baseForm,);
      // console.log("---时间---",this.baseForm.planStart.Data())
      // 自定义事件,通知父组件Area进行添加表单
      this.$emit('addList',this.baseForm)
      // 清空表单数据
      this.clearForm()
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
        memberType: '',      //构件类型
      };
    },
  },
};
</script>
    
<style lang="less" scoped>
</style>