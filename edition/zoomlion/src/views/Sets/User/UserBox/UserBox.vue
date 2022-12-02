<template>
    <div class="content">
      <el-dialog :title="title" :visible.sync="dialogVisible" width="50%" :before-close="clearForm" :rules="rules">
        <!-- 内容区域 -->
        <el-form :model="baseForm" :rules="rules"  ref="baseForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="用户名" prop="user">
            <el-input v-model="baseForm.user"></el-input>
          </el-form-item>
          <el-form-item label="显示名称" prop="name">
            <el-input v-model="baseForm.name"></el-input>
          </el-form-item>
          <el-form-item label="登录密码" prop="password">
            <el-input v-model="baseForm.password"></el-input>
          </el-form-item>
          <el-form-item label="用户角色" prop="userPole">
            <el-input v-model="baseForm.userPole">
              <el-button slot="append" icon="el-icon-search" @click="Pole"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="说明" prop="explain">
              <el-input v-model="baseForm.explain" type="textarea"></el-input>
            </el-form-item>
        </el-form>
        <!-- 弹框底部区域 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click="clearForm">关闭</el-button>
          <el-button type="primary" @click="submitForm">保存</el-button>
        </span>
      </el-dialog>
      <el-dialog :title="title" :visible.sync="edition" width="40%" :before-close="clearForm" :rules="rules">
        <!-- 内容区域 -->
        <el-form :model="baseForm" :rules="rules"  ref="baseForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="用户名" prop="user">
            <el-input v-model="baseForm.user" :disabled="true"></el-input>
          </el-form-item>
          <el-form-item label="显示名称" prop="name">
            <el-input v-model="baseForm.name"></el-input>
          </el-form-item>
          <el-form-item label="用户角色" prop="userPole">
            <el-input v-model="baseForm.userPole">
              <el-button slot="append" icon="el-icon-search" @click="Pole"></el-button>
            </el-input>
          </el-form-item>
          <el-form-item label="说明" prop="explain">
              <el-input v-model="baseForm.explain" type="textarea"></el-input>
            </el-form-item>
        </el-form>
        <!-- 弹框底部区域 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click="clearForm">关闭</el-button>
          <el-button type="primary" @click="submitForm">保存</el-button>
        </span>
      </el-dialog>
      <el-dialog :title="title" :visible.sync="reset" width="30%" :before-close="closeReset" :rules="rules">
        <!-- 内容区域 -->
        <el-form :model="baseForm" :rules="rules"  ref="baseForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="密码" prop="password">
            <el-input v-model="baseForm.password" show-password></el-input>
          </el-form-item>
          <el-form-item label="确认密码" prop="isPassword">
            <el-input v-model="baseForm.isPassword" show-password></el-input>
          </el-form-item>
        </el-form>
        <!-- 弹框底部区域 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeReset">关闭</el-button>
          <el-button type="primary" @click="submitReset">保存</el-button>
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
        default: "新建用户",
      },
    },
    data() {
      const equalToPassword = (rule, value, callback) => {
      if (this.baseForm.password !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };
      return {
        dialogVisible: false, //外弹框
        edition: false, //外弹框
        reset: false, //外弹框
        //    表单基本数据
        baseForm: {
          user:'',
          name: "",
          password: "",
          userPole: "",
          explain: "",
          isPassword:'',
          time:''
        },
        // 校验规则
      rules: {
        user: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
        ],
        name: [
          { required: true, message: '请选择显示名称', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ],
        isPassword: [
          { required: true, message: "确认密码不能为空", trigger: "blur" },
          { required: true, validator: equalToPassword, trigger: "blur" }
        ]
      }
      };
    },
    methods: {
      getTime(){
        var date = new Date();
        var year = date.getFullYear(); //月份从0~11，所以加一
        var dateArr = [date.getMonth() + 1,date.getDate(),date.getHours(),date.getMinutes(),date.getSeconds()];
        for(var i=0;i<dateArr.length;i++){
          if (dateArr[i] >= 1 && dateArr[i] <= 9) { 
              dateArr[i] = "0" + dateArr[i];
          }
        }
        this.baseForm.time = year+'/'+dateArr[0]+'/'+dateArr[1]+' '+dateArr[2]+':'+dateArr[3]+':'+dateArr[4];
      },
      /**
       * 添加表单数据
       */
      submitForm() {
        console.log('------this',this.title)
        // 检验表单是否通过
        this.$refs.baseForm.validate((valid) => {
            if (valid) {
              if(this.title == '新建窗口'){this.getTime()}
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
        this.edition = false
        // 自己手动初始化baseForm,address
        this.baseForm = {
          user:'',
          name: "",
          password: "",
          userPole: "",
          explain: "",
        };
      },
      Pole(){

      },
      closeReset(){
        this.baseForm = {
          isPassword:''
        }
        this.reset = false
      },
      submitReset(){
        // 检验表单是否通过
        this.$refs.baseForm.validate((valid) => {
            if (valid) {
              this.reset = false
            } else {
              return false;
            }
          });
      }
    },
  };
  </script>
      
  <style lang="less" scoped>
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