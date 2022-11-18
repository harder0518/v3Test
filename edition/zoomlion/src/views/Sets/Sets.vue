<template>
    <!-- 主要内容区域 -->
      <div>
          <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
              <el-form :model="baseForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
                  <el-form-item label="任务名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="构件类型" prop="taskType">
                      <el-select v-model="baseForm.taskType" placeholder="请选择" @change="filter">
                          <el-option v-for="item in taskType" :key="item.value" :label="item.label" :value="item.value">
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
              <el-form :model="baseForm" :rules="rules" label-width="100px" class="form_base">
                  <el-form-item label="初始位置" prop="position">
                      <el-input v-model="positionForm.X" type="number">
                          <template slot="prepend">X</template>
                      </el-input>
                      <el-input v-model="positionForm.Y" type="number">
                          <template slot="prepend">Y</template>
                      </el-input>
                      <el-input v-model="positionForm.Z" type="number">
                          <template slot="prepend">Z</template>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="目标装在位置" prop="position">
                      <el-input v-model="positionForm.X1" type="number">
                          <template slot="prepend">X</template>
                      </el-input>
                      <el-input v-model="positionForm.Y1" type="number">
                          <template slot="prepend">Y</template>
                      </el-input>
                      <el-input v-model="positionForm.Z1" type="number">
                          <template slot="prepend">Z</template>
                      </el-input>
                  </el-form-item>
              </el-form>
              <el-form :model="baseForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
                  <el-form-item label="区域名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="区域名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="区域名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="区域名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="区域名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="区域名称" prop="name">
                      <el-input v-model="baseForm.name"></el-input>
                  </el-form-item>
                  <el-form-item label="执行设备" prop="executece">
                      <el-input v-model="baseForm.executece">
                          <el-button slot="append" icon="el-icon-search"></el-button>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="执行设备" prop="executece">
                      <el-input v-model="baseForm.executece">
                          <el-button slot="append" icon="el-icon-search"></el-button>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="执行设备" prop="executece">
                      <el-input v-model="baseForm.executece">
                          <el-button slot="append" icon="el-icon-search"></el-button>
                      </el-input>
                  </el-form-item>
                  <el-form-item label="区域状态" prop="state">
                      <el-select v-model="baseForm.state" placeholder="请选择">
                          <el-option v-for="item in areaState" :key="item.value" :label="item.label" :value="item.value">
                          </el-option>
                      </el-select>
                  </el-form-item>
              </el-form>
              <el-form :model="baseForm" :rules="rules" label-width="86px">
                  <el-form-item label="边界点" prop="pale">
                      <el-input v-model="baseForm.range"></el-input>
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
        //    表单基本数据
        baseForm: {
          name: '',
          type: '',
          state: '',
          face: '',
          pale: '',
          address:'',
          X:'0',
          Y:'0',
          Z:'0',
          range:''
        }, 
      }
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
     .form_position{
      //   float: left;
        overflow: hidden;
        .el-input{
            width: 25%;
            float: left;
          //   margin-right: 20px;
        }
        .el-select{
          float: left;
        }
     }
     .form_params{
      .el-input{
          float: left;
          // display: flex;
          width: 31%;
          margin-right: 21px;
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
  </style>