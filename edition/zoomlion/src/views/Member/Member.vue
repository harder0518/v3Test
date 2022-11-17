<template>
  <div class="equipment">
    <div class="search">
      <div class="right">
        <span>构件名称：</span>
        <el-input v-model="Search.input" placeholder="请输入内容"></el-input>
      </div>
      <div class="middle">
        <span>构件类型：</span>
        <el-select v-model="Search.select" slot="prepend" placeholder="请选择">
          <el-option label="墙板" value="1"></el-option>
          <el-option label="楼板" value="2"></el-option>
          <el-option label="窗户" value="3"></el-option>
          <el-option label="基槽" value="4"></el-option>
          <el-option label="3D打印构件" value="5"></el-option>
        </el-select>
      </div>
      <div class="left">
        <span>构件状态：</span>
        <el-select v-model="Search.select1" slot="prepend" placeholder="请选择">
          <el-option label="已安装" value="1"></el-option>
          <el-option label="未安装" value="2"></el-option>
        </el-select>
        <el-button type="primary" slot="append" icon="el-icon-search">搜索</el-button>
      </div>
    </div>
    <div class="toolbar">
      <el-button type="primary" icon="el-icon-edit" disabled>编辑</el-button>
    </div>
    <div class="list">
      <template>
        <el-table :data="tableData" border height="100%" style="width: 100%">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column prop="date" label="构件名称" width="180" :filters="filters" :filter-method="filterHandler" sortable
            show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="name" label="构件类型" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="name" label="初始位置" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="目标装载位置" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="单元" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="楼层" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="材料" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="重量" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="供应区域" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="需求区域" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="构件状态" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="操作" show-overflow-tooltip>
            <template slot-scope="scope">
              <el-button size="mini" type="primary" @click="handleEdit(scope.$index, scope.row)" style="margin-right:20px"
                icon="el-icon-edit">编辑</el-button>
              <el-button size="mini" type="danger" @click="handleDelete(scope.$index, scope.row)" icon="el-icon-close">删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <ViewPage />
    </div>
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
export default {
  components: { ViewPage },
  data() {
    return {
      Search:{
        input:'',
        select:'',  
        select1:'',  
      },
      tableData: [{
          date: '2016-05-03',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-02',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-04',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-01',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-08',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }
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
        ]

    }
  },
  methods:{
    filterHandler(value, row, column) {
        const property = column['property'];
        return row[property] === value;
      },
      handleEdit(index, row) {
        console.log(index, row);
      },
      handleDelete(index, row) {
        console.log(index, row);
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
      margin-right: 15px;
      display: flex;
      white-space: nowrap;
      align-items: center;
      span{
        margin-left: 20px;
        margin-right: 30px;
      }
    }
    .middle{
      margin-right: 15px;
      display: flex;
      white-space: nowrap;
      align-items: center;
      span{
        margin-left: 20px;
        margin-right: 30px;
      }
    }
    .left{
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