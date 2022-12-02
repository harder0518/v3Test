<template>
  <div class="content">
    <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm" :rules="rules">
      <!-- 内容区域 -->
      <el-form :model="baseForm" :rules="rules" ref="baseForm" label-width="100px" class="demo-ruleForm">
        <el-form-item label="区域名称" prop="name">
          <el-input v-model="baseForm.name"></el-input>
        </el-form-item>
        <el-form-item label="区域类型" prop="type">
          <el-select v-model="baseForm.type" placeholder="请选择">
            <el-option v-for="item in areaType" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="区域状态" prop="state">
          <el-select v-model="baseForm.state" placeholder="请选择">
            <el-option v-for="item in areaState" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="区域朝向" prop="face">
          <el-input v-model="baseForm.face" type="number"></el-input>
        </el-form-item>
      </el-form>
      <el-form :model="baseForm" label-width="100px" class="form_position">
        <el-form-item label="位置坐标" prop="address">
          <el-input v-model="address.X" type="number" @input="Xinput">
            <template slot="prepend">X</template>
          </el-input>
          <el-input v-model="address.Y" type="number" @input="Yinput">
            <template slot="prepend">Y</template>
          </el-input>
          <el-input v-model="address.Z" type="number" @input="Zinput">
            <template slot="prepend">Z</template>
          </el-input>
        </el-form-item>
      </el-form>
      <el-form :model="baseForm" label-width="86px">
        <el-form-item label="边界点" prop="pale">
          <el-input v-model="baseForm.pale"></el-input>
        </el-form-item>
      </el-form>
      <!-- 弹框底部区域 -->
      <span slot="footer" class="dialog-footer">
        <el-button type="info" @click="clearForm" icon="el-icon-close">关闭</el-button>
        <el-button type="primary" @click="submitForm" icon="el-icon-document-checked">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>
    
<script>
export default {
  //  接收父组件的值
  props: {
    title: {
      type: String,
      default: "新建窗口",
    },
  },
  data() {
    return {
      dialogVisible: false, //外弹框
      //    表单基本数据
      baseForm: {
        name: "",
        type: '',
        state: '',
        face: '',
        pale: '',
        address:'',
      },
      // 位置坐标
      address:{X:'0',Y:'0',Z:'0'},
      // 区域类型
      areaType: [
        {
          label: '供应区',
          value: 1
        },
        {
          label: '需求区',
          value: 2
        },
      ],
      // 区域状态
      areaState: [
        {
          label: '空闲',
          value: 1
        },
        {
          label: '忙碌',
          value: 2
        },
      ],
      // 校验规则
      rules: {
        name: [
          { required: true, message: '请输入区域名称', trigger: 'blur' },
        ],
        type: [
          { required: true, message: '请选择区域类型', trigger: 'blur' }
        ],
        state: [
          { required: true, message: '请选择区域状态', trigger: 'blur' }
        ],
      }
    };
  },
  methods: {
    // 控制表单坐标不能以零开头
    Xinput(val) {
				this.address.X = val.replace(/\D/g, '').replace(/^0{1,}/g, '');
			},
    Yinput(val) {
				this.address.Y = val.replace(/\D/g, '').replace(/^0{1,}/g, '');
			},
    Zinput(val) {
				this.address.Z = val.replace(/\D/g, '').replace(/^0{1,}/g, '');
			},
    /**
     * 添加表单数据
     */
    submitForm() {
      // 处理位置坐标的数据格式
      this.baseForm.address = 'x:'+this.address.X +',y:'+ this.address.Y +',z:'+ this.address.Z
      console.log("获取输入的信息", this.baseForm,);
      // 检验表单是否通过
      this.$refs.baseForm.validate((valid) => {
          if (valid) {
            // 自定义事件,通知父组件Area进行添加表单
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
      // 自己手动初始化baseForm,address
      this.baseForm = {
        name: '',
        type: '',
        state: '',
        face: '',
        pale: '',
        address:'',
      };
      this.address = {
        X:'0',
        Y:'0',
        Z:'0',
      };
    },
  },
};
</script>
    
<style lang="less" scoped>
::v-deep .el-dialog>.el-dialog__body{
  height: 50vh;
  overflow: auto;
}
.demo-ruleForm {
       display: flex;
       flex-wrap: wrap;
  
       .el-form {
         display: flex;
  
       }
  
       .el-form-item {
         width: 50%;
       }
  
       .el-select {
         width: 100% !important;
       }
     }
  
.form_position {
  // float: left;
 .el-input {
   width: 33%;
   float: left;
 }
}
::v-deep .el-form-item__label{
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        text-align: left;
        padding: 0 0 0 5px;
     }
  ::v-deep ::-webkit-scrollbar  
{  
    width: 10px !important;  
    height: 0;
}
  
/*定义滚动条轨道 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-track  
{  
    border-radius: 2.5px;
  // 设置滚动条滑块样式
    background-color: #e2dfdf !important;
} 
  
/*定义滑块 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-thumb  
{  
    background: #6a6e6f !important;
    border-radius: 2.5px;
} 
</style>