<template>
  <div class="equipment">
    <div class="search">
      <div class="right">
        <span>任务名称：</span>
        <el-input v-model="Search.input" placeholder="请输入内容"></el-input>
      </div>
      <div class="left">
        <span>任务类型：</span>
        <el-select v-model="Search.select" slot="prepend" placeholder="请选择">
          <el-option 
            v-for="item in taskType"
            :key="item.value"
            :label="item.label" 
            :value="item.value"
            >
          </el-option>
        </el-select>
        <el-button type="primary" slot="append" icon="el-icon-search">搜索</el-button>
      </div>
    </div>
    <div class="toolbar">
      <el-button type="success" icon="el-icon-plus" @click="openBox">新建</el-button>
      <el-button type="primary" icon="el-icon-edit" disabled>编辑</el-button>
      <el-button type="danger" icon="el-icon-close" disabled>删除</el-button>
      <el-button type="primary" icon="el-icon-tickets">任务排序</el-button>
    </div>
    <div class="list">
      <template>
        <el-table :data="tableData" border height="100%" style="max-width: 100%">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column 
            prop="name" 
            label="任务名称" 
            width="150" 
            :filters="filters" 
            :filter-method="filterHandler" 
            sortable
            show-overflow-tooltip
            fixed
            style="background: #001030"
            >
          </el-table-column>
          <el-table-column prop="taskType" label="任务类型" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="executece" label="执行设备" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="planStart" label="计划开始时间" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="planEnd" label="计划结束时间" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="actStart" label="实际开始时间" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="actEnd" label="实际结束时间" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="state" label="状态" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="now" label="当前阶段"  show-overflow-tooltip>
          </el-table-column>
          <el-table-column label="操作"  show-overflow-tooltip>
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
    <TaskBox ref="dialog" :title="title" :rowData='rowData' @addList="addList"/>
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import TaskBox from './TaskBox/TaskBox.vue';
export default {
  components: { ViewPage, TaskBox },
  data() {
    return {
      Search: {
        input: '',
        select: '',
      },
      title: '',
      rowData: {},
      tableData: [{
        name: '123',   //任务名称
        taskType: '塔机吊装',   //任务类型
        executece: '',  //执行设备
        state: '准备就绪',      //任务状态
        planStart: '',  //计划开始时间
        planEnd: '',    //计划结束事件
        actStart: '',   //实际开始时间
        actEnd: '',     //实际结束时间
        now: '等待任务',        //当前阶段
      }, {
        name: '123', 
        taskType: '塔机吊装',  
        executece: '',
        state: '准备就绪',
        planStart: '',
        planEnd: '',
        actStart: '', 
        actEnd: '',
        now: '等待任务',
      }, {
        name: '123', 
        taskType: '塔机吊装',  
        executece: '',
        state: '准备就绪',
        planStart: '',
        planEnd: '',
        actStart: '', 
        actEnd: '',
        now: '等待任务',
      }, {
        name: '123', 
        taskType: '塔机吊装',  
        executece: '',
        state: '准备就绪',
        planStart: '',
        planEnd: '',
        actStart: '', 
        actEnd: '',
        now: '等待任务',
      }, {
        name: '123', 
        taskType: '塔机吊装',  
        executece: '',
        state: '准备就绪',
        planStart: '',
        planEnd: '',
        actStart: '', 
        actEnd: '',
        now: '等待任务',
      }, 
      ],
      filters: [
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
          value: '2016-05-04'
        }
      ],
      // 任务类型
      taskType: [
        {
          label: '请选择..',
          value: 1
        },
        {
          label: '塔机吊装',
          value: 2
        },
        {
          label: '起重机吊装',
          value: 3
        },
        {
          label: '挖机挖沟',
          value: 4
        },
        {
          label: '场地扫描',
          value: 5
        },
        {
          label: '泵车泵送',
          value: 6
        },
        {
          label: '搅拌车对接',
          value: 7
        },
        {
          label: '高机玻璃安装',
          value: 8
        },
        {
          label: '挖机倒运',
          value: 9
        },
        {
          label: '挖机刷坡',
          value: 10
        },
      ],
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
      },
       /**
     * 新建窗口--出现弹框
     */
    openBox() {
      // this.dialogVisible = true;
      //修改子组件实例的数据
      this.$refs.dialog.dialogVisible = true;
      this.title ='新建窗口'
    },
    // 接收来自子组件AreaBox的列表
    addList(val){
      // 给表单进行添加
      this.tableData.unshift(val)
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