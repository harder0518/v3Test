<template>
  <div class="content">
    <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
      <!-- 表单内容区 -->
      <FormModule ref="dialog" :baseForm="baseForm" :address="address" />
      
      <!-- 弹框底部区域 -->
      <span slot="footer" class="dialog-footer">
        <el-button type="info" @click="clearForm" icon="el-icon-close">关闭</el-button>
        <el-button type="primary" @click="submitForm" icon="el-icon-document-checked">保存</el-button>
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
        tableData: {
          type: Object,
        },
      },
      data() {
        return {
          dialogVisible: false, //控制弹框
          // 表单基本数据信息
          baseForm: {
            X2: '0',
            Y2: '0',
            Z2: '0',
            X3: '0',
            Y3: '0',
            Z3: '0',
            name: '',   //设备名称
            type: '',   //设备类型
            task:'',    //当前任务
            state: '',  //设备状态
            address: '',//当前位置
            hookAddress: '',//吊钩位置
            resetAddress: '',//回位点
            armAddress:'',  //臂架末端位置
            turn: '',//回转角度
            luff: '',//变幅距离
            winch: '',//卷扬高度
            towerType: '',//塔基类型
            arm: '',//臂长
            height: '',//高度
            vertical: '',//水平垂直同步因子
            leve:'',  //水平面径回转同步因子
            turnSpeed: '',//回转速率
            promoteSpeed: '',//提升速率
            safe: '',//安全距离
            power: '',//倍率
            priority: '',//通行优先级
            down: '',//停机时长
            free: '',//空闲时长
            idlerWait: '',//空载运输前等待时长
            idler: '',//空载运输时长
            loadWait: '',//装载前等待时长
            load: '',//装载时长
            loadAfterWait: '',//装载后运输前等待时长
            loadAfter: '',//装载后运输时长
            installWait: '',//安装前等待时长
            uninstall: '',//卸载时长
            turnWait: '',//回位前等待时长
            turnTime: '',//回位时长
            Speed: '',//移动速度
            carFace: '',//车身朝向
            arm1: '',//臂架角度1
            arm2: '',//臂架角度2
            arm3: '',//臂架角度3
            arm4: '',//臂架角度4
            arm5: '',//臂架角度5
            arm6: '',//臂架角度6
            armAngle: '',//动臂角度
            rodAngle: '',//抖杆角度
            scraperAngle: '',//铲斗角度
          },
          address:{
            X: '0',
            Y: '0',
            Z: '0',
          },
        };
      },
      methods: {
        submitForm() {
          // 处理位置坐标的数据格式
          this.baseForm.address = 'x:'+this.address.X +',y:'+ this.address.Y +',z:'+ this.address.Z
          // console.log('-----validate',this.$refs.dialog.$refs.baseForm)
          console.log('--------this',this)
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
          // 清空表单  自己手动初始化goodsForm;
          this.baseForm = {
            X2: '0',
            Y2: '0',
            Z2: '0',
            X3: '0',
            Y3: '0',
            Z3: '0',
            name: '',   //设备名称
            type: '',   //设备类型
            task:'',    //当前任务
            state: '',  //设备状态
            address: '',//当前位置
            hookAddress: '',//吊钩位置
            resetAddress: '',//回位点
            armAddress:'',  //臂架末端位置
            turn: '',//回转角度
            luff: '',//变幅距离
            winch: '',//卷扬高度
            towerType: '',//塔基类型
            arm: '',//臂长
            height: '',//高度
            vertical: '',//水平垂直同步因子
            leve:'',  //水平面径回转同步因子
            turnSpeed: '',//回转速率
            promoteSpeed: '',//提升速率
            safe: '',//安全距离
            power: '',//倍率
            priority: '',//通行优先级
            down: '',//停机时长
            free: '',//空闲时长
            idlerWait: '',//空载运输前等待时长
            idler: '',//空载运输时长
            loadWait: '',//装载前等待时长
            load: '',//装载时长
            loadAfterWait: '',//装载后运输前等待时长
            loadAfter: '',//装载后运输时长
            installWait: '',//安装前等待时长
            uninstall: '',//卸载时长
            turnWait: '',//回位前等待时长
            turnTime: '',//回位时长
            Speed: '',//移动速度
            carFace: '',//车身朝向
            arm1: '',//臂架角度1
            arm2: '',//臂架角度2
            arm3: '',//臂架角度3
            arm4: '',//臂架角度4
            arm5: '',//臂架角度5
            arm6: '',//臂架角度6
            armAngle: '',//动臂角度
            rodAngle: '',//抖杆角度
            scraperAngle: '',//铲斗角度
          };
          this.address={
            X: '0',
            Y: '0',
            Z: '0',
          };
          // 将 show 进行重置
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
::v-deep ::-webkit-scrollbar  
{  
    width: 10px !important;  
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