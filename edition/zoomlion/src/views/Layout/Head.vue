<template>
  <div class="top">
    <div class="left">
        <i class="iconfont icon-menu" @click="changMenu"></i>
        <img src="@/assets/imgs/logo_2.png" alt="">
    </div>
    <div class="right">
        <el-dropdown trigger="click" @command="changePwd">
            <span class="el-dropdown-link">
                <img src="@/assets/imgs/Argo.png" height="30px">
                {{ Users.user }}
                <i class="el-icon-arrow-down el-icon--right"></i>
                <i class="iconfont icon-settings-"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
                <el-dropdown-item command="change">修改密码</el-dropdown-item>
                <el-dropdown-item command="outLogin" icon="el-icon-key">注销</el-dropdown-item>
            </el-dropdown-menu>
        </el-dropdown>
    </div>
    <el-dialog :title="title" :visible.sync="dialogVisible" width="50%" :before-close="clearForm" :rules="rules">
        <!-- 内容区域 -->
        <el-form :model="baseForm" :rules="rules"  ref="baseForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="旧密码" prop="oldPwd">
            <el-input v-model="baseForm.oldPwd"></el-input>
          </el-form-item>
          <el-form-item label="新密码" prop="newPwd">
            <el-input v-model="baseForm.newPwd"></el-input>
          </el-form-item>
          <el-form-item label="确认密码" prop="enterPwd">
            <el-input v-model="baseForm.enterPwd"></el-input>
          </el-form-item>
        </el-form>
        <!-- 弹框底部区域 -->
        <span slot="footer" class="dialog-footer">
          <el-button @click="clearForm">取 消</el-button>
          <el-button type="primary" @click="submitForm">确 定</el-button>
        </span>
      </el-dialog>
  </div>
</template>

<script>
import { mapState , mapMutations } from "vuex";
export default {
    data() {
        const equalToPassword = (rule, value, callback) => {
            if (this.baseForm.newPwd !== value) {
                callback(new Error("两次输入的密码不一致"));
            } else {
                callback();
            }
        };
        const oldPassword = (rule, value, callback) => {
            // if (this.baseForm.newPwd !== value) {
            //     callback(new Error("两次输入的密码不一致"));
            // } else {
            //     callback();
            // }
        };
        return {
            dialogVisible: false,
            title: '',
            baseForm: {
                oldPwd: '',
                newPwd: '',
                enterPwd: '',
            },
            // 校验规则
            rules: {
                oldPwd: [
                    { required: true, message: '请输入旧密码', trigger: 'blur' },
                    { required: true, validator: oldPassword, trigger: "blur" }
                ],
                newPwd: [
                    { required: true, message: '请输入新密码', trigger: 'blur' }
                ],
                enterPwd: [
                    { required: true, message: "确认密码不能为空", trigger: "blur" },
                    { required: true, validator: equalToPassword, trigger: "blur" }
                ]
            }
        }
    },
    computed: {
    ...mapState("UserTab", ["Users"]),
  },
    methods:{
        ...mapMutations("UserTab", ["clearUsers"]),
        ...mapMutations("UserTab", ["clearUsers"]),
        changMenu(){
            this.$emit("changCollapse")
            console.log("点击了")
        },
        changePwd(val){
            if(val == 'change'){
                this.dialogVisible = true
                this.title = '修改密码'
            } else {
                //清空vuex数据
                this.clearUsers();
                //清空本地存储
                localStorage.removeItem("user");
                this.$router.push('/login')
            }
        },
        submitForm() {
            this.dialogVisible = false
        },
        clearForm(){
            this.baseForm = {
                newPwd : '',
                oldPwd : '',
                enterPwd : '',
            }
            this.dialogVisible = false
        },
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
        .el-dropdown-link{
            color: #fff;
            display: flex;
            align-items: center;
        }
        .iconfont{
            padding-left: 10px;
            font-size: 12px;
        }
    }
}

</style>