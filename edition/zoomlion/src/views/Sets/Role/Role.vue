<template>
<el-card >
        <div style="margin-top: 15px;">
            <el-row :gutter="20">
                <!-- 整个行占的宽度是24个格子，span=9就是占其中的9个格子 -->
                <el-col :span="9"><el-input 
                placeholder="请输入内容" 
                v-model="queryInfo.query" 
                clearable
                @clear="getUserList">
                <el-button slot="append" icon="el-icon-search" @click="getUserList"></el-button>
            </el-input></el-col>
                <el-col :span="4"> 
                    <el-button type="primary" @click="dialogVisible = true">添加用户</el-button>
                </el-col>
                </el-row>
                <el-dialog
                  title="请输入用户信息"
                  :visible.sync="dialogVisible"
                  width="30%">
                  <el-form :model="UserList" ref="UserListRef" label-width="100px" :rules="UserListrules">
                    <el-form-item label="用户名" prop="username">
                      <el-input v-model="UserList.username" ></el-input>
                    </el-form-item>
                    <el-form-item label="密码" prop="password">
                      <el-input v-model="UserList.password" ></el-input>
                    </el-form-item>
                    <el-form-item label="邮箱" prop="email">
                      <el-input v-model="UserList.email" ></el-input>
                    </el-form-item>
                    <el-form-item label="手机号" prop="mobile">
                      <el-input v-model="UserList.mobile" ></el-input>
                    </el-form-item>
                  </el-form>
                  <span slot="footer" class="dialog-footer">
                    <el-button @click="resetForm('UserList')" >取 消</el-button>
                    <el-button type="primary" @click="addperson">确 定</el-button>
                  </span>
                </el-dialog>
                <!-- 修改用户的对话框 -->
                <el-dialog
                  title="修改用户信息"
                  :visible.sync="editUserVisible"
                  width="50%"
                  @close="resetEditForm"
                >
                  <el-form
                  label-position="right"
                  label-width="80px"
                  :model="editForm"
                  :rules="UserListrules"
                  ref="editFromRef"
                  >
                    <el-form-item label="用户名">
                      <el-input v-model="editForm.username" disabled></el-input>
                    </el-form-item>
                    <el-form-item label="邮箱" prop="email">
                      <el-input v-model="editForm.email"></el-input>
                    </el-form-item>
                    <el-form-item label="手机号" prop="mobile">
                      <el-input v-model="editForm.mobile"></el-input>
                    </el-form-item>
                  </el-form>
                  <span slot="footer">
                    <el-button @click="editUserVisible = false">取 消</el-button>
                    <el-button type="primary" @click="editUserInfo">确 定</el-button>
                  </span>
                </el-dialog>
                <!-- 分配角色的对话框 -->
                <el-dialog
                  title="角色分配"
                  :visible.sync="roleVisible"
                  width="50%"
                  @close="clearRole"
                  ref="roleRef"
                >
                  <div>
                    <p>当前用户：{{roleInfo.username}}</p>
                    <p>当前角色：{{roleInfo.role_name}}</p>
                    <p>
                      <span>分配新的角色：</span>
                      <span>
                        <el-select v-model="selectRoleId" placeholder="请选择">
                          <el-option
                            v-for="item in roleList"
                            :key="item.id"
                            :label="item.roleName"
                            :value="item.id"
                            >
                          </el-option>
                        </el-select>
                      </span>
                    </p>
                  </div>
                  <span slot="footer">
                    <el-button @click="roleVisible = false">取 消</el-button>
                    <el-button type="primary" @click="saveRoleInfo">确 定</el-button>
                  </span>
                </el-dialog>
            </div>
            <!-- 表格区域 -->
            <el-table :data="userlist" border stripe>
                <el-table-column type="index" label="#"></el-table-column>
                <el-table-column prop="username" label="姓名"></el-table-column>
                <el-table-column prop="email" label="邮箱"></el-table-column>
                <el-table-column prop="mobile" label="手机号"></el-table-column>
                <el-table-column prop="role_name" label="角色"></el-table-column>
                <el-table-column  label="状态">
                    <!-- 通过作用于插槽获取scope属性。scope.row就包含这一行的所有数据 -->
                    <template slot-scope="scope">
                        <el-switch v-model="scope.row.mg_state" @change="userStateChange(scope.row)"></el-switch>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="180px">
                    <template slot-scope="scope">
                        <!-- 修改用户信息按钮 -->
                        <el-button type="primary" icon="el-icon-edit" size="mini" @click="editUser(scope.row.id)"></el-button>
                        <!-- 删除用户按钮 -->
                        <el-button type="danger" icon="el-icon-delete" size="mini" @click="deleteUser(scope.row.id)"></el-button>
                        <el-tooltip effect="dark" content="角色分配" placement="top" :enterable="false">
                        <el-button type="info" icon="el-icon-setting" size="mini" @click="getRole(scope.row)"></el-button>
                        </el-tooltip>
                    </template>
                </el-table-column>
            
            
            </el-table>
            <!-- 分页功能 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="queryInfo.pagenum"
        :page-sizes="[1, 2, 3, 4]"
        :page-size="queryInfo.pagesize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
        </el-card>
</template>
<script>
export default {
  data(){
    var checkEmail = (rule, value, callback) => {
      if (!value) {
        return callback(new Error('邮箱不能为空'))
      }
      const emailReg = /^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,4})$/
 
      if (emailReg.test(value)) {
        return callback()
      }
      return callback(new Error('邮箱格式错误'))
    }
    return{
        queryInfo:{
          // 搜索关键字
            query:'',
            // 当前页数
            pagenum:1,
            // 当前每页展示的数据条数
            pagesize:2
            },
            UserList:{
              username:'',
              password:'',
              email:'',
              mobile:''
            },
            UserListrules: {
                username: [
                    { required: true, message: '请输入用户名', trigger: 'blur' },
                    { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
                    ],
                password: [
                    { required: true, message: '请输入密码', trigger: 'blur' },
                    { min: 3, max: 7, message: '长度在 3 到 7 个字符', trigger: 'blur' }
                ],
                email:[
                  {validator: checkEmail, trigger: 'blur',required: true}
                ],
                mobile:[
                  { required: true, message: '请输入手机号', trigger: 'blur' },
                  { min: 11, max: 11, message: '请输入11位手机号', trigger: 'blur' }
                ]         
            },
            userlist:[],
            total: 0,
            dialogVisible:false,
            editUserVisible:false,
            roleVisible: false,
            editForm:{},
            roleInfo: {},
            roleList:[],
            selectRoleId: ''
    }
},
created(){
    this.getUserList()
},
methods:{
    async getUserList(){
        const{data:res}= await this.$http.get('users',{params:this.queryInfo})
        console.log(res)
        this.userlist=res.data.users
        this.total = res.data.total
    },
    async userStateChange (userInfo) {
      const { data: res } = await this.$http.put(`users/${userInfo.id}/state/${userInfo.mg_state}`)
      if (res.meta.status !== 200) {
        userInfo.mg_state = ! userInfo.mg_state
        return this.$message.error('更改用户状态失败')
      }
      return this.$message.success('更改用户状态成功')
    },
    // 监听pagesize改变事件
    handleSizeChange (newSize) {
      this.queryInfo.pagesize = newSize
      this.getUserList()
    },
    // 监听页码值改变
    handleCurrentChange (newPage) {
      this.queryInfo.pagenum = newPage
      this.getUserList()
    },
    resetForm() {
      this.$refs.UserListRef.resetFields();
      this.dialogVisible = false;
    },
    resetEditForm () {
      this.$refs.editFromRef.resetFields()
    },
    addperson(){
      this.$refs.UserListRef.validate(
        async(val)=>{
                // 这里的val是一个Boolean值
                // console.log(val) 返回ture /false
                if(!val) return
                const {data:res} = await this.$http.post("users",this.UserList)
                if(res.meta.status !== 201) return this.$message.error('添加失败')
                this.$message.success('添加成功')
                this.dialogVisible = false
                this.getUserList()
                })
    },
    async editUser (userid) {
      // 根据id获取用户信息
      const { data: res } = await this.$http.get('users/' + userid)
      if (res.meta.status !== 200) return this.$message.error('获取用户信息失败')
      this.editForm = res.data
      this.editUserVisible = true
    },
    editUserInfo () {
      this.$refs.editFromRef.validate(async (valid) => {
        if (!valid) return
        const { data: res } = await this.$http.put('users/' + this.editForm.id, {
          email: this.editForm.email,
          mobile: this.editForm.mobile
        })
        if (res.meta.status !== 200) return this.$message.error('修改用户信息用户失败')
        this.$message.success('修改用户信息成功')
        this.editUserVisible = false
        this.getUserList()
      })
    },
    deleteUser (userid) {
      this.$confirm('此操作将永久删除该用户信息, 是否继续?', '删除用户', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error'
      }).then(async () => {
        const { data: res } = await this.$http.delete('users/' + userid)
        if (res.meta.status !== 200) return this.$message.error('删除失败')
        this.$message({
          type: 'success',
          message: '删除成功!'
        })
        this.getUserList()
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    async getRole (row) {
      this.roleVisible = true
      this.roleInfo = row
      const { data: res } = await this.$http.get('roles')
      if (res.meta.status !== 200) return this.$message.error('获取失败')
      console.log(res)
      this.roleList = res.data
    },
    clearRole () {
      this.selectRoleId = ''
    },
    async saveRoleInfo () {
      const { data: res } = await this.$http.put(`users/${this.roleInfo.id}/role`, { rid: this.selectRoleId })
      if (res.meta.status !== 200) return this.$message.error('设置角色失败')
      this.$message.success('设置角色成功')
      this.getUserList()
      this.roleVisible = false
    }
}
}

</script>
<style lang="less" scoped>
//根节点样式
.register_container{
  background-color: #2b4b6b;
  height: 100%;
}
.register_box{
  width: 450px;
  height: 150px;
  background-color: #fff;
  border-radius: 3px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%,-50%);
}
.btns{
  display: flex;
  justify-content: flex-end;
}
.register_form{
  position: absolute;
  bottom: 0%;
  width: 100%;
  padding: 0 10px;
  box-sizing: border-box;
}
</style>
