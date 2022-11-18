<template>
  <div class="content">
    <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
      <!-- 表单内容区 -->
      <FormModule ref="dialog" :baseForm="baseForm" :positionForm="positionForm"/>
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
            X: '0',
            Y: '0',
            Z: '0',
            X2: '0',
            Y2: '0',
            Z2: '0',
            X3: '0',
            Y3: '0',
            Z3: '0',
          }
        };
      },
      methods: {
        submitForm() {
          // 处理位置坐标的数据格式
          this.baseForm.address = 'x:'+this.positionForm.X +';y:'+ this.positionForm.Y +';z:'+ this.positionForm.Z
          // console.log("获取输入的信息", this.baseForm,);
          // console.log('-----展示----',this.$refs.dialog)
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
          // 清空表单  自己手动初始化goodsForm;
          this.baseForm = {
            name: '',   //设备名称
            type: '',   //设备类型
            state: '',  //设备状态
            address: '',//当前位置
          };
          // 表单位置数据信息
          this.positionForm = {
            X: '0',
            Y: '0',
            Z: '0',
            X2: '0',
            Y2: '0',
            Z2: '0',
            X3: '0',
            Y3: '0',
            Z3: '0',
          };
          // 将 show 进行重置
          this.$refs.dialog.show = '';
        },
      },
    };
</script>

<style>

</style>