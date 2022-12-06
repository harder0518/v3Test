<template>
  <div class="equipment">
    <div class="search">
      <div class="right">
        <span>区域名称：</span>
        <el-input v-model="Search.input" placeholder="请输入内容"></el-input>
      </div>
      <div class="left">
        <span>区域状态：</span>
        <el-select v-model="Search.select" slot="prepend" placeholder="请选择">
          <el-option label="空闲" value="1"></el-option>
          <el-option label="忙碌" value="2"></el-option>
        </el-select>
        <el-button type="primary" slot="append" icon="el-icon-search" @click="searchList(Search.input,Search.select)">搜索</el-button>
        <el-button type="info" slot="append" icon="el-icon-delete" @click="clearSearch(Search.input,Search.select)">清空搜索</el-button>
      </div>
    </div>
    <div class="toolbar">
      <el-button type="success" icon="el-icon-plus" @click="openBox">新建</el-button>
      <el-button type="primary" icon="el-icon-edit" @click="Edition">编辑</el-button>
      <el-button type="danger" icon="el-icon-close" @click="Delete">删除</el-button>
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
            prop="name" 
            label="区域名称" 
            width="180" 
            :filters="filters" 
            :filter-method="filterHandler" 
            sortable
            show-overflow-tooltip
            >
          </el-table-column>
          <el-table-column prop="type" :formatter="typeFilter" label="区域类型" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="state" :formatter="stateFilter" label="区域状态" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="face" label="区域朝向" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="位置坐标" show-overflow-tooltip>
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
            </template>
          </el-table-column>
        </el-table>
      </template>
      <ViewPage />
    </div>
    <AreaBox ref="dialog" :title="title" @addList="addList"/>
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import AreaBox from './AreaBox/AreaBox.vue';
export default {
  components: { ViewPage, AreaBox },
  data() {
    return {
      title:'', //弹窗名称初始化
      isEdit:false,  //判断是否为编辑状态
      // 选项框的数据初始化
      evenData:[],
      // 用于初始化列表
      list:[{
          name: 'area1',
          type:1,
          state:1,
          face:'',
          address: 'x:222,y:222,z:222'
        }, {
          name: 'area2',
          type:1,
          state:1,
          face:'',
          address: 'x:22,y:22,z:22'
        },{
          name: 'area3',
          type:2,
          state:2,
          face:'',
          address: 'x:122,y:212,z:223'
        },{
          name: 'area4',
          type:2,
          state:1,
          face:'',
          address: 'x:2,y:32,z:22'
        },{
          name: 'area5',
          type:1,
          state:2,
          face:'',
          address: 'x:62,y:322,z:444'
        },{
          name: 'area6',
          type:1,
          state:1,
          face:'',
          address: 'x:333,y:44,z:111'
        },
      ],
      Search:{
        input:'',
        select:'',  
      },
      // 表单数据
      tableData: [{
          name: 'area1',
          type:1,
          state:1,
          face:'',
          address: 'x:222,y:222,z:222'
        }, {
          name: 'area2',
          type:1,
          state:1,
          face:'',
          address: 'x:22,y:22,z:22'
        },{
          name: 'area3',
          type:2,
          state:2,
          face:'',
          address: 'x:122,y:212,z:223'
        },{
          name: 'area4',
          type:2,
          state:1,
          face:'',
          address: 'x:2,y:32,z:22'
        },{
          name: 'area5',
          type:1,
          state:2,
          face:'',
          address: 'x:62,y:322,z:444'
        },{
          name: 'area6',
          type:1,
          state:1,
          face:'',
          address: 'x:333,y:44,z:111'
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
      this.$refs.dialog.dialogVisible = true;
      // 弹窗名称
      this.title = '编辑窗口'
      /**
       * 将位置坐标的数据处理返回给表单
       */
      let obj = {}
      row.address.split(',').forEach(item => {
        let arr1 = item.split(':')
        obj[arr1[0]] = arr1[1]
      });
      console.log(row)
      this.$refs.dialog.address.X = obj.x
      this.$refs.dialog.address.Y = obj.y
      this.$refs.dialog.address.Z = obj.z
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
      this.title = '新建窗口'
      this.isEdit = false
    },
    // 接收来自子组件AreaBox的列表
    addList(val) {
      // 给表单进行添加
      if (!this.isEdit) {
        this.tableData.unshift(val)
        this.list = this.tableData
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
        this.$refs.dialog.dialogVisible = true;
        // 弹窗名称
        this.title = '编辑窗口'
        // console.log(' -- evenData--',this.evenData[0])
        /**
         * 将位置坐标的数据处理返回给表单
         */
        let obj = {}
        this.evenData[0].address.split(',').forEach(item => {
          let arr1 = item.split(':')
          obj[arr1[0]] = arr1[1]
        });
        this.$refs.dialog.address.X = obj.x
        this.$refs.dialog.address.Y = obj.y
        this.$refs.dialog.address.Z = obj.z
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
    searchList(name, state) {
      this.tableData = this.list
      console.log('-----state',state)
      let newList = this.tableData.filter(function (value) {
        if (value.name.includes(name)) {
          if (value.state.toString().includes(state)) { return value }
        }
      })
      // console.log(newList)
      this.tableData = newList
    },
    // 清空搜索的按钮
    clearSearch() {
      this.Search.input = ''
      this.Search.select = ''
      this.tableData = this.list
    },
    typeFilter(row){
      if(row.type == 1){
        return '供应区'
      }else if(row.type == 2){
        return '需求区'
      }
      return row.type
    },
    stateFilter(row){
      if(row.state == 1){
        return '空闲'
      }else if(row.state == 2){
        return '忙碌'
      }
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
</style>  