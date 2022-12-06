<template>
  <div class="equipment">
    <div class="search">
      <div class="right">
        <span>用户名：</span>
        <el-input v-model="Search.input" placeholder="请输入内容"></el-input>
      </div>
      <div class="left">
        <span>显示名称：</span>
        <el-input v-model="Search.input1" placeholder="请输入内容"></el-input>
        <el-button type="primary" slot="append" icon="el-icon-search" @click="searchList(Search.input,Search.input1)">搜索</el-button>
        <el-button type="info" slot="append" icon="el-icon-delete" @click="clearSearch(Search.input,Search.input1)">清空搜索</el-button>
      </div>
    </div>
    <div class="toolbar">
      <el-button type="success" icon="el-icon-plus" @click="openBox">新建</el-button>
      <el-button type="primary" icon="el-icon-edit" @click="Edition">编辑</el-button>
    </div>
    <div class="list">
      <template>
        <el-table 
        :data="tableData" 
        border 
        height="100%" 
        style="width: 100%" 
        @select="select" 
        @select-all="selectAll"
        >
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column 
            prop="user" 
            label="用户名" 
            width="180" 
            :filters="filters" 
            :filter-method="filterHandler" 
            sortable
            show-overflow-tooltip
            >
          </el-table-column>
          <el-table-column prop="name"  label="显示名称" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="time"  label="注册时间" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="explain" label="说明" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column label="操作" show-overflow-tooltip>
            <template slot-scope="scope">
              <el-button 
                size="mini" 
                type="primary" 
                @click="handleEdit(scope.$index, scope.row)" 
                style="margin-right:20px"
                icon="el-icon-edit"
                >编辑
              </el-button>
              <el-button 
                size="mini" 
                type="danger" 
                @click="handleDelete(scope.$index, scope.row)" 
                icon="el-icon-close"
                >删除
              </el-button>
              <el-button 
                size="mini" 
                type="warning" 
                @click="resetPossword(scope.$index, scope.row)" 
                icon="el-icon-lock"
                >重置密码
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <ViewPage />
    </div>
    <UserBox ref="dialog" :title="title" @addList="addList"/>
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import UserBox from './UserBox/UserBox.vue';
export default {
  components: { ViewPage , UserBox},
  data() {
    return {
      title:'', //弹窗名称初始化
      isEdit:false,  //判断是否为编辑状态
      // 选项框的数据初始化
      evenData:[],
      // 用于初始化列表
      list:[{
          user:'123',
          name: 'area1',
          time:'',
          explain:''
        },{
          user:'11111',
          name: 'area2',
          time:'',
          explain:''
        },{
          user:'2222222',
          name: 'area3',
          time:'',
          explain:''
        },{
          user:'333333',
          name: 'area4',
          time:'',
          explain:''
        },{
          user:'4444444',
          name: 'area5',
          time:'',
          explain:''
        },
      ],
      Search:{
        input:'',
        input1:'',  
      },
      // 表单数据
      tableData: [{
          user:'123',
          name: 'area1',
          time:'',
          explain:'',
          password:'123'
        },{
          user:'11111',
          name: 'area2',
          time:'',
          explain:''
        },{
          user:'2222222',
          name: 'area3',
          time:'',
          explain:''
        },{
          user:'333333',
          name: 'area4',
          time:'',
          explain:''
        },{
          user:'4444444',
          name: 'area5',
          time:'',
          explain:''
        },
      ],
      // 过滤条件
      filters:[
          {
            text: 'area', 
            value: 'area'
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
    }
  },
  methods: {
    filterHandler(value, row, column) {
      const property = column['property'];
      return row[property] === value;
    },
    // 表格内的编辑按钮事件
    handleEdit(index, row) {
      this.isEdit = true
      // 打开弹窗
      this.$refs.dialog.edition = true;
      // 弹窗名称
      this.title = '编辑窗口'
      this.$refs.dialog.baseForm = row;
      this.list = this.tableData
    },
    // 表格内的删除按钮事件
    handleDelete(index, row) {
      this.tableData.splice(index, 1);
    },
    /**
    * 新建窗口--出现弹框
    */
    openBox() {
      //  打开弹窗
      this.$refs.dialog.dialogVisible = true;
      this.title = '新建用户'
      this.isEdit = false
    },
    // 接收来自子组件的列表
    addList(val) {
      // 给表单进行添加
      if (!this.isEdit) {
        this.tableData.unshift(val)
        this.list = this.tableData
        this.$store.state.UserTab.Users = this.tableData
        console.log('-------USers',this.$store.state.UserTab.Users)
      }
      this.isEdit = false
    },
    // 表格的选项框事件
    select(value) {
      // 将选中的内容放在一个容器内
      this.evenData = value
    },
    // 表格的全选框事件
    selectAll(value) {
      // 将选中的内容放在一个容器内
      this.evenData = value
    },
    // 编辑按钮 -- (选项框编辑)
    Edition() {
      if (this.evenData.length == 1) {
        this.isEdit = true
        // 打开弹窗
        this.$refs.dialog.edition = true;
        // 弹窗名称
        this.title = '编辑窗口'
        this.$refs.dialog.baseForm = this.evenData[0];
        this.list = this.tableData
      } else {
        alert('无选项 或 选项过多')
      }
    },
    // 删除按钮 -- (单项,多项,全部)
    Delete() {
      for(var x in this.evenData){
        for(var y in this.tableData){
          if(this.evenData[x] == this.tableData[y]){
            this.tableData.splice(y,1);
          }
        };
      }; 
    },
    // 搜索按钮
    searchList(user, name) {
      // console.log('------search',user,name)
      this.tableData = this.list
      let newList = this.tableData.filter(function (value) {
        if (value.user.includes(user)) {
          if (value.name.includes(name)) { return value }
        }
      })
      // console.log(newList)
      this.tableData = newList
    },
    // 清空搜索的按钮
    clearSearch() {
      this.Search.input = ''
      this.Search.input1 = ''
      this.tableData = this.list
    },
    resetPossword(index,row){
      // 打开弹窗
      this.$refs.dialog.reset = true;
      // 弹窗名称
      this.title = '重置密码'
    },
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
      .left{
        ::v-deep .el-button{
        margin-left: 10px;
      }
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
  .list{
    height: 420px;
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
::v-deep .el-button--mini, .el-button--mini.is-round{
  padding: 7px 10px;
  margin-right: 8px !important;
}
</style>  