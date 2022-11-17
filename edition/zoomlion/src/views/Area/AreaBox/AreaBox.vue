<template>
  <div class="content">
    <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
      <!-- 内容区域 -->
      <el-form :model="baseForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
        <el-form-item label="区域名称" prop="name">
          <el-input v-model="baseForm.name"></el-input>
        </el-form-item>
        <el-form-item label="区域类型" prop="type">
          <el-select v-model="baseForm.type" placeholder="请选择" @change="filter">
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
      <el-form :model="address" :rules="rules" label-width="100px" class="form_position">
        <el-form-item label="位置坐标" prop="position">
          <el-input v-model="address.X" type="number">
            <template slot="prepend">X</template>
          </el-input>
          <el-input v-model="address.Y" type="number">
            <template slot="prepend">Y</template>
          </el-input>
          <el-input v-model="address.Z" type="number">
            <template slot="prepend">Z</template>
          </el-input>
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
        name: '',
        type: '',
        state: '',
        face: '',
        pale: '',
        address:'',
        X:'',
        Y:'',
        Z:'',
        range:''
      },
      // 位置坐标
      address:{X:'',Y:'',Z:''},
      // 区域类型
      areaType: [
        {
          label: '供应区',
          value: '供应区'
        },
        {
          label: '需求区',
          value: '需求区'
        },
      ],
      // 区域状态
      areaState: [
        {
          label: '空闲',
          value: '空闲'
        },
        {
          label: '忙碌',
          value: '忙碌'
        },
      ],
      // 校验规则
      rules: {
        //校验规则
        name: [
          { required: true, message: "请输入区域名称", trigger: "blur" },
          { min: 0, max: 20, message: "长度在 2 到 8 个字符", trigger: "blur" },
        ],
        type: [{ required: true, message: "请选择区域类型", trigger: 'blur' }],
        state: [{ required: true, message: "请选择状态类型", trigger: 'blur' }],
      },
    };
  },
  //监听器---------
  // watch: {
  //   rowData(val) {
  //     console.log("监听数据变化", val);
  //     this.goodsForm = val;
  //     //设置富文本编辑的数据内容
  //     this.$nextTick(() => {
  //       this.$refs.myEditor.editor.txt.html(val.descs);
  //     });
  //   },
  // },
  methods: {
    filter(row) {
      console.log(row)
    },
    /**
     * 添加表单数据
     */
    submitForm() {
      // 处理位置坐标的数据格式
      this.baseForm.address = 'x:'+this.address.X +';y:'+ this.address.Y +';z:'+ this.address.Z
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
      // 自己手动初始化baseForm,address
      this.baseForm = {
        name: '',
        type: '',
        state: '',
        face: '',
        pale: '',
        address:'',
        range:''
      };
      this.address = {X:'',Y:'',Z:''};
    },
  },
};
</script>
    
<style lang="less" scoped>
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
</style>