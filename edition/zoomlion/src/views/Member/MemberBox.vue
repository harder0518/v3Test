<template>
    <!-- 主要内容区域 -->
      <div>
          <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
              <el-form :model="baseForm" label-width="100px" :rules="rules" ref="baseForm" class="demo-ruleForm">
                  <el-form-item label="构件名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="构件类型" prop="type">
                      <el-select v-model="baseForm.type" placeholder="请选择">
                          <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
                          </el-option>
                      </el-select>
                  </el-form-item>
                  <el-form-item label="计划安装开始时间" prop="planStart">
                      <el-date-picker v-model="baseForm.planStart" type="datetime" placeholder="选择日期时间"
                          default-time="12:00:00" value-format="yyyy-MM-dd HH:mm:ss">
                      </el-date-picker>
                  </el-form-item>
                  <el-form-item label="计划安装结束时间" prop="planEnd">
                      <el-date-picker v-model="baseForm.planEnd" type="datetime" placeholder="选择日期时间" default-time="12:00:00"
                          value-format="yyyy-MM-dd HH:mm:ss">
                      </el-date-picker>
                  </el-form-item>
              </el-form>
              <el-form :model="baseForm" label-width="100px" class="form_base">
                  <el-form-item label="初始位置" prop="strAddress">
                      <el-input v-model="positionForm.X" type="number" @input="Xinput">
                          <template slot="prepend">X</template>
                      </el-input>
                      <el-input v-model="positionForm.Y" type="number" @input="Yinput">
                          <template slot="prepend">Y</template>
                      </el-input>
                      <el-input v-model="positionForm.Z" type="number" @input="Zinput">
                          <template slot="prepend">Z</template>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="目标装在位置" prop="endAddress">
                      <el-input v-model="positionForm.X1" type="number" @input="X1input">
                          <template slot="prepend">X</template>
                      </el-input>
                      <el-input v-model="positionForm.Y1" type="number" @input="Y1input">
                          <template slot="prepend">Y</template>
                      </el-input>
                      <el-input v-model="positionForm.Z1" type="number" @input="Z1input">
                          <template slot="prepend">Z</template>
                      </el-input>
                  </el-form-item>
              </el-form>
              <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
                  <el-form-item label="目标安装点方向" prop="target">
                      <el-input v-model="baseForm.target" type="number"></el-input>
                  </el-form-item>
                  <el-form-item label="挡板方向" prop="face">
                      <el-input v-model="baseForm.face" type="number"></el-input>
                  </el-form-item>
                  <el-form-item label="单元" prop="unit">
                      <el-input v-model="baseForm.unit"></el-input>
                  </el-form-item>
                  <el-form-item label="楼层" prop="floor">
                      <el-input v-model="baseForm.floor"></el-input>
                  </el-form-item>
                  <el-form-item label="材料" prop="stuff">
                      <el-input v-model="baseForm.stuff"></el-input>
                  </el-form-item>
                  <el-form-item label="重量" prop="weight">
                      <el-input v-model="baseForm.weight" type="number"></el-input>
                  </el-form-item>
                  <el-form-item label="供应区域" prop="feedArea">
                      <el-input v-model="baseForm.feedArea">
                          <el-button slot="append" icon="el-icon-search"></el-button>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="需求区域" prop="needArea">
                      <el-input v-model="baseForm.needArea">
                          <el-button slot="append" icon="el-icon-search"></el-button>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="支撑构件" prop="brace">
                      <el-input v-model="baseForm.brace">
                          <el-button slot="append" icon="el-icon-search"></el-button>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="构件状态" prop="state">
                      <el-select v-model="baseForm.state" placeholder="请选择">
                          <el-option v-for="item in state" :key="item.value" :label="item.label" :value="item.value">
                          </el-option>
                      </el-select>
                  </el-form-item>
              </el-form>
              <el-form :model="baseForm" label-width="86px">
                  <el-form-item label="描述" prop="account">
                      <el-input v-model="baseForm.account" type="textarea"></el-input>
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
export default {
data(){
    return{
    dialogVisible: false, //外弹框
    title:'编辑窗口',
      //    表单基本数据
      baseForm: {
        name: '',
        type: '',
        planStart: '',
        planEnd: '',
        target: '',
        face:'',
        unit:'0',
        floor:'0',
        stuff:'0',
        weight:'',
        feedArea:'',
        needArea:'',
        brace:'',
        state:'',
        account:'',
        strAddress:'',
        endAddress:'',
      }, 
      positionForm:{
          X:'0',
          Y:'0',
          Z:'0',
          X1:'0',
          Z1:'0',
          Y1:'0',
      },
      type:[
          {
              label:'墙板',
              value:'墙板'
          },
          {
              label:'楼板',
              value:'楼板'
          },
          {
              label:'窗户',
              value:'窗户'
          },
          {
              label:'基槽',
              value:'基槽'
          },
          {
              label:'3D打印件',
              value:'3D打印件'
          },
      ],
      state:[
          {
              label:'未安装',
              value:'未安装'
          },
          {
              label:'已安装',
              value:'已安装'
          },
      ],
      rules:{
        name: [
          { required: true, message: '请输入构件名称', trigger: 'blur' },
        ],
        type: [
          { required: true, message: '请选择构件类型', trigger: 'blur' }
        ],
      }
    }
},
methods:{
    // 控制表单坐标不能以零开头
    Xinput(val) {  this.positionForm.X = val.replace(/\D/g, '').replace(/^0{1,}/g, '');  },
    Yinput(val) {  this.positionForm.Y = val.replace(/\D/g, '').replace(/^0{1,}/g, '');  },
    Zinput(val) {  this.positionForm.Z = val.replace(/\D/g, '').replace(/^0{1,}/g, '');  },
    X1input(val) {  this.positionForm.X1 = val.replace(/\D/g, '').replace(/^0{1,}/g, '');  },
    Y1input(val) {  this.positionForm.Y1 = val.replace(/\D/g, '').replace(/^0{1,}/g, '');  },
    Z1input(val) {  this.positionForm.Z1 = val.replace(/\D/g, '').replace(/^0{1,}/g, '');  },
  /**
   * 添加表单数据
   */
   submitForm() {
    // 处理位置坐标的数据格式
    this.baseForm.strAddress = 'x:'+this.positionForm.X +',y:'+ this.positionForm.Y +',z:'+ this.positionForm.Z
    this.baseForm.endAddress = 'x:'+this.positionForm.X1 +',y:'+ this.positionForm.Y1 +',z:'+ this.positionForm.Z1
    console.log("获取输入的信息", this.baseForm,);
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
          planStart: '',
          planEnd: '',
          target: '',
          face: '',
          unit: '0',
          floor: '0',
          stuff: '0',
          weight: '',
          feedArea: '',
          needArea: '',
          brace: '',
          state: '',
          account: '',
          strAddress:'',
            endAddress:'',
      };
      this.positionForm = {
          X:'',
          Y:'',
          Z:'',
          X1:'',
          Z1:'',
          Y1:'',
      };
  },
}
}
</script>
  
<style lang="less" scoped>
  .demo-ruleForm{
            display: flex;
            flex-wrap: wrap;
            .el-form{
            display: flex;
            
        }
        .el-form-item{
            width: 50%;
        }
        .el-select{
            width: 100% !important;
        }
     }
     .form_base{
      .el-input{
          float: left;
          // display: flex;
          width: 33%;
          margin-top: 10px;
          ::v-deep .control{
              float: left;
              // display: flex;
              width: 31%;
              margin-right: 21px;
              margin-top: 10px;
          }
      }
     }
     .el-date-editor.el-input, .el-date-editor.el-input__inner{
      width: 100%;
     }
    ::v-deep .el-form-item__label{
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        text-align: left;
        padding: 0 0 0 5px;
     }
  </style>