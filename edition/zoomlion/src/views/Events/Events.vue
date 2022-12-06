<template>
  <div class="equipment">
    <div class="search">
      <div class="right">
        <span>事件类型：</span>
        <el-select v-model="Search.select" slot="prepend" placeholder="请选择">
          <el-option label="安全事件" value="安全事件"></el-option>
          <el-option label="调度事件" value="调度事件"></el-option>
          <el-option label="设备事件" value="设备事件"></el-option>
        </el-select>
      </div>
      <div class="middle">
        <span>开始时间：</span>
        <el-date-picker v-model="Search.value1" type="date" placeholder="选择日期" value-format="yyyy-MM-dd" >
        </el-date-picker>
      </div>
      <div class="left">
        <span>结束时间：</span>
        <el-date-picker v-model="Search.value2" type="date" placeholder="选择日期" value-format="yyyy-MM-dd" >
        </el-date-picker>
        <el-button type="primary" slot="append" icon="el-icon-search" @click="searchList(Search.select,Search.value1,Search.value2)">搜索</el-button>
        <el-button type="info" slot="append" icon="el-icon-delete" @click="clearSearch">清空搜索</el-button>
      </div>
    </div>
    <div class="list">
      <template>
        <el-table :data="tableData" border height="100%" style="width: 100%">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column prop="date" label="事件ID" width="180" :filters="filters" :filter-method="filterHandler" sortable
            show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="name" label="事件类型" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="name" label="事件发生时间" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="事件内容" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="address" label="对象内容" show-overflow-tooltip>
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
        select:'',
        value1:'',  
        value2:'',  
      },
      tableData: [],
      filters:[],
    }
  },
  methods:{
    filterHandler(value, row, column) {
      const property = column['property'];
      return row[property] === value;
    },
    // 搜索按钮事件
    searchList(type,start,end){
      console.log(type,start,end)
    },
    // 清空搜索的按钮事件
    clearSearch(){
      this.Search.select = ''
      this.Search.value1 = ''
      this.Search.value2 = ''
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
    margin-bottom: 10px;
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
  .list{
    height: 477px;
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