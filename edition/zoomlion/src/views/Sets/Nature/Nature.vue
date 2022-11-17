<template>
  <div>
    <el-form :model="targetForm" :rules="targetRules" ref="targetForm" class="demo-ruleForm"
      style="padding-right:10px;">
      <el-form-item label="名称:" prop="name" label-width="150px">
        <el-input v-model="targetForm.name"></el-input>
      </el-form-item>
      <el-form-item label="是否存在：" prop="isLeaf" label-width="150px">
        <el-select v-model="targetForm.isLeaf" placeholder="请选择" style="width:100%">
          <el-option v-for="item in isLeafList" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="排序：" prop="sort" label-width="150px">
        <el-input v-model="targetForm.sort"></el-input>
      </el-form-item>
      <el-form-item label="" prop="quotaChildren">
        <!--此处的prop，是为了校验下面列表是否为空 -->
        <div class="addButton noBorderTop">
          <el-button type="text" @click.native.prevent="addTable('quotaChildren')"><i class="el-icon-plus"></i>添加
          </el-button>
        </div>
        <el-table :header-cell-style="{ background: 'rgb(242, 242, 242)' }" :data="quotaChildren" border
          style="width: 100%;">
          <el-table-column type="selection" width="55" align="center"> </el-table-column>
          <el-table-column type="index" label="序号" width="50" align="center">
          </el-table-column>
          <el-table-column prop="name" label="明细指标名称" align="center" :render-header="addRedStar">
            <template slot-scope="scope">
              <el-input v-model="scope.row.name" />
            </template>
          </el-table-column>
          <el-table-column prop="type" label="明细指标类型" align="center" :render-header="addRedStar">
            <template slot-scope="scope">
              <el-select v-model="scope.row.type" placeholder="请选择" style="width:100%">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column prop="" label="操作" align="center" width="80">
            <template slot-scope="scope">
              <el-button type="text" size="mini" @click.native.prevent="deleteHandle(scope.$index, 'quotaChildren')">删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
    </el-form>
  </div>
</template>
  

<script>
export default {
  data() {
    var naturalNumber = (rule, value, callback) => {
      if (value === "" || value == null) {
        callback(new Error("请输入"));
      } else if (!/^[1-9]\d*|0$/.test(value)) {
        callback(new Error("请输入自然数"));
      } else {
        callback();
      }
    };
    return {
     addRedStar(h, { column }) {
        // 给表头加必选标识
        // console.log("column", column);
        // if (column.width == 223) {
        //   return [h("span", " " + column.label)];
        // }
        return [
          h("span", { style: "color: red" }, "*"),
          h("span", " " + column.label),
        ];
      },
       targetRules: {
        name: [
          { required: true, message: "不能为空", trigger: "blur" },
          { min: 0, max: 100, message: "不能超过100个字符", trigger: "blur" },
        ],
        sort: [{ validator: naturalNumber, required: true, trigger: "blur" }],
        isLeaf: [{ required: true, message: "不能为空", trigger: "blur" }],
        quotaChildren: [{ required: true, message: "不能为空", trigger: "blur" }],
      },
       isLeafList: [
        {value: "1",label: "是",},
        {value: "0",label: "否",},
      ],
      targetForm: {},
      quotaChildren: [], //指标新增,指标明细列表
    }
 },
 // 方法集合
  methods: {
  	targetDetermine(formRef) {
      this.$refs[formRef].validate((valid) => {
        if (valid) {
        //此处为保存的代码
        }
      })
   },
   addTable(data) {
      // this[data].push({ name: "", type: "", sort: "" });
      console.log("this.quotaChildren", this.quotaChildren);
      this.quotaChildren.push({ name: this.targetForm.name, type: this.targetForm.type, sort: this.targetForm.sort });
    },
    // 指标新增 删除
    deleteHandle(index, data) {
      // this[data].splice(index, 1);
      this.quotaChildren.splice(index, 1);
    },
  
  },

}
</script>

<style>

</style>