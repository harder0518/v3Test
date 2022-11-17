<template>
  <div class="content">
    <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
      <!-- 表单内容区 -->
      <FormModule :baseForm="baseForm" :positionForm="positionForm"/>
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
        rowData: {
          type: Object,
          default: function () {
            return {};
          },
        },
      },
      data() {
        return {
          dialogVisible: false, //控制弹框
          // 表单基本数据信息
          baseForm: {
            name: '',   //设备名称
            type: '',   //设备类型
            state: '',  //设备状态
            address: '',//当前位置
          },
          // 表单位置数据信息
          positionForm: {
            X: '',
            Y: '',
            Z: '',
            X2: '',
            Y2: '',
            Z2: '',
            X3: '',
            Y3: '',
            Z3: '',
          }
        };
      },
      methods: {
        submitForm() {
          // 处理位置坐标的数据格式
          this.baseForm.address = 'x:'+this.positionForm.X +';y:'+ this.positionForm.Y +';z:'+ this.positionForm.Z
          console.log("获取输入的信息", this.baseForm,);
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
          // 清空表单  1 使用element里面的重置表单  2 自己手动初始化goodsForm
          // this.$refs.ruleForm.resetFields();
          this.goodsForm = {
            title: "", //商品名称
            price: "",
            num: "",
            sellPoint: "",
            image: "",
            descs: "",
            cid: "", //类目的id
            category: "", //商品类目
            date1: "", //商品时间
            date2: "", //商品时间
          };
          //单独-清空编辑器内容--editor.txt.clear()
          // this.$refs.myEditor.editor.txt.clear();
        },
      },
    };
</script>

<style>

</style>