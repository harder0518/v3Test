<template>
  <div class="equipment">
    <div class="search">
      <div class="right">
        <span>设备名称：</span>
        <el-input v-model="Search.input" placeholder="请输入内容"></el-input>
      </div>
      <div class="left">
        <span>设备类型：</span>
        <el-select v-model="Search.select" slot="prepend" placeholder="请选择">
          <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
        <el-button type="primary" slot="append" icon="el-icon-search" @click="searchList(Search.input,Search.select)">搜索</el-button>
        <el-button type="info" slot="append" icon="el-icon-search" @click="clearSearch">清空搜索</el-button>
      </div>
    </div>
    <div class="toolbar">
      <el-button type="success" icon="el-icon-plus" @click="openBox">新建</el-button>
      <el-button type="primary" icon="el-icon-edit" @click="Edition">编辑</el-button>
      <el-button type="danger" icon="el-icon-close" @click="Delete">删除</el-button>
    </div>
    <div class="list">
      <template>
        <el-table :data="tableData" border height="100%" style="width: 100%" @select="select" @select-all="selectAll">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column prop="name" label="设备名称" width="180" :filters="filters" :filter-method="filterHandler"
            sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="type" label="设备类型" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="state" label="设备状态" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="当前位置" show-overflow-tooltip>
          </el-table-column>
          <el-table-column label="操作" show-overflow-tooltip>
            <template slot-scope="scope">
              <el-button size="mini" type="primary" @click="handleEdit(scope.$index, scope.row)"
                style="margin-right:20px" icon="el-icon-edit">编辑</el-button>
              <el-button size="mini" type="danger" @click="handleDelete(scope.$index, scope.row)" icon="el-icon-close">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <ViewPage />
    </div>
    <EquipmentBox ref="dialog" :title="title" :rowData='rowData' @addList="addList" />
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import EquipmentBox from './EquipmentBox/EquipmentBox.vue';
export default {
  components: { ViewPage, EquipmentBox },
  data() {
    return {
      title:'新建窗口',
      // 判断是否为编辑按钮
      isEdit:false,
      Search:{
        input:'',
        select:'',  
      },
      rowData:{},
      // 表单数据
      tableData: [{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },
      ],
      filters:[
          {
            text: '2016-05-01', 
            value: '2016-05-01'
          }, {
            text: '2016-05-02', 
            value: '2016-05-02'
          }, {
            text: '2016-05-03', 
            value: '2016-05-03'
          }, {
            text: '2016-05-04', 
            value: '2016-05-04'}
      ],
      // 设备类型
      type: [
        {
          label: '无人塔机',
          value: '无人塔机',
        },
        {
          label: '无人汽车起重机',
          value: '无人汽车起重机',
        },
        {
          label: '挂钩机器人',
          value: '挂钩机器人',
        },
        {
          label: '卸钩机器人',
          value: '卸钩机器人',
        },
        {
          label: '无人泵车',
          value: '无人泵车',
        },
        {
          label: '无人挖机',
          value: '无人挖机',
        },
        {
          label: '无人搅拌车',
          value: '无人搅拌车',
        },
        {
          label: '玻璃安装高机',
          value: '玻璃安装高机',
        },
      ], 
      // 用于初始化列表
      list: [{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },{
          name: '王小虎',
          type:'',
          state:'',
          address: '上海市普陀区金沙江路 1518 弄'
        },
      ],
    }
  },
  methods: {
    filterHandler(value, row, column) {
      const property = column['property'];
      return row[property] === value;
    },
    // 表单内的编辑按钮事件
    handleEdit(index, row) {
      this.isEdit = true
      // 打开弹窗
      this.$refs.dialog.dialogVisible = true;
      // 弹窗名称
      this.title = '编辑窗口'
      // 将原有的type重新赋值给show 在进行表单页面的判断
      this.$refs.dialog.$refs.dialog.show = row.type
      // console.log(this.$refs.dialog.$refs.dialog.show)
      /**
       * 将位置坐标的数据处理返回给表单
       */
      let obj = {}
      row.address.split(';').forEach(item => {
        let arr1 = item.split(':')
        obj[arr1[0]] = arr1[1]
        // console.log(obj)
      });
      this.$refs.dialog.positionForm.X = obj.x
      this.$refs.dialog.positionForm.Y = obj.y
      this.$refs.dialog.positionForm.Z = obj.z
      this.$refs.dialog.baseForm = row;
      // console.log(index)
    },
    // 表单内的删除按钮事件
    handleDelete(index, row) {
      // console.log('---handleDelete---',index, row);
      this.tableData.splice(index, 1);
    },
    /**
  * 新建窗口--出现弹框
  */
    openBox() {
      // this.dialogVisible = true;
      //打开弹窗
      this.$refs.dialog.dialogVisible = true;
      this.title = '新建窗口'
    },
    // 接收来自子组件传过来的列表
    addList(val) {
      // 给表单进行添加
      if (!this.isEdit) {
        // 在列表前添加一项
        this.tableData.unshift(val)
        this.list = this.tableData
      }
    },
    // 表格的选项框事件
    select(value) {
      console.log(value)
      // 将选中内容放在一个容器内
      this.evenData = value
    },
    // 表格的全选框事件
    selectAll(value) {
      // console.log(value)
      // 将选中的内容放在一个容器
      this.evenData = value
    },
    // 编辑按钮 -- (选项框编辑)
    Edition() {
      if (this.evenData.length == 1) {
        this.isEdit = true
        // 打开弹窗
        this.$refs.dialog.dialogVisible = true;
        // 弹窗名称
        this.title = '编辑窗口'
        // 将表单的判断选项 show 重置
        this.$refs.dialog.$refs.dialog.show = this.evenData[0].type
        /**
         * 将位置坐标的数据处理返回给表单
         */
        let obj = {}
        this.evenData[0].address.split(';').forEach(item => {
          let arr1 = item.split(':')
          obj[arr1[0]] = arr1[1]
          // console.log(obj)
        });
        this.$refs.dialog.positionForm.X = obj.x
        this.$refs.dialog.positionForm.Y = obj.y
        this.$refs.dialog.positionForm.Z = obj.z
        this.$refs.dialog.baseForm = this.evenData[0];
        // console.log('------表单',this.tableData)
      } else {
        alert('无选项')
      }
    },
    // 删除按钮 -- (单项,多项,全部)
    Delete() {
      for (var i = 0; i < this.evenData.length; i++) {
        // console.log('---evenData[i]',this.evenData[i])
        this.tableData.splice(this.evenData[i], 1)
      }
    },
    // 搜索按钮
    searchList(name, type) {
      this.tableData = this.list
      // console.log(name, type)
      // console.log('-------', this.tableData)
      let newList = this.tableData.filter(function (value) {
        if (value.name.includes(name)) {
          if (value.type.includes(type)) { return value }
        }
      })
      // console.log(newList)
      this.tableData = newList
      console.log(this.tableData)
    },
    // 清空搜索的按钮
    clearSearch() {
      this.Search.input = ''
      this.Search.select = ''
      this.tableData = this.list
    }
  }
}
</script>

<style lang="less" scoped>
.equipment{
  color: #fff;
  margin-top: 20px;
  margin-right: 20px;
  margin-left: 20px;
  .search{
    height: 80px;
    display: flex;
    border: 1px solid #004f8a;
    .right{
      margin-right: 100px;
      display: flex;
      white-space: nowrap;
      align-items: center;
      span{
        margin-left: 20px;
        margin-right: 30px;
      }
    }
    .left{
      // margin-right: 20px;
      display: flex;
      white-space: nowrap;
      align-items: center;
      span{
        margin-left: 20px;
        margin-right: 30px;
      }
    }
  }
  .toolbar{
    margin: 13px 0;
  }
}
.el-button{
  margin: 0;
}
.el-input {
    width: 100%;
  }
  .el-select{
    width: 100%;
  }
  .input-with-select .el-input-group__prepend {
    background-color: #fff;
  }
   
::v-deep .el-table,
.el-table__expanded-cell {
  background-color: transparent;
  color: #fff;
}
::v-deep .el-table tr {
  background-color: transparent !important;
}
::v-deep .el-table__body td,
::v-deep .el-table__header th,
.el-table .cell {
  background-color: transparent;
  // border: none;
}

::v-deep .el-table--border {
  border: 1px solid #004f8a;
}
 

::v-deep .el-table th.is-leaf {
  // border: 1px solid #004f8a;
  border-right: 1px solid #004f8a;
  border-bottom: 1px solid #004f8a;
}
 
::v-deep .el-table--border td{
  border-right: 1px solid #004f8a;
  border-bottom: none;
  }
.el-table--border::after, .el-table--group::after, .el-table::before{
    background-color: transparent;
  }
::v-deep .el-table--enable-row-hover .el-table__body tr:hover > td {
    // background-color: #00A2FF !important;
    background-color: transparent !important;
    color: #00A2FF !important;
}
</style>