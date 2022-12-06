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
          <el-option v-for="item in taskType" :key="item.value" :label="item.label" :value="item.value">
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
      <el-button type="primary" icon="el-icon-tickets" @click="openTask">任务排序</el-button>
    </div>
    <div class="list">
      <template>
        <el-table :data="tableData" border height="100%" ref="tableList" style="max-width: 100%" @select="select" @select-all="selectAll">
          <el-table-column type="selection" width="35">
          </el-table-column>
          <el-table-column prop="name" label="任务名称" width="180" :filters="filters" :filter-method="filterHandler"
            sortable show-overflow-tooltip fixed="left">
          </el-table-column>
          <el-table-column prop="taskType" :formatter="typeFilter" label="任务类型" width="180" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="executece" label="执行设备" width="160" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="planStart" label="计划开始时间" width="180" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="planEnd" label="计划结束时间" width="180" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="actStart" label="实际开始时间" width="180" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="actEnd" label="实际结束时间" width="180" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="state" :formatter="stateFilter" label="状态" width="180" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="now" :formatter="nowFilter" label="当前阶段" width="180" show-overflow-tooltip>
          </el-table-column>
          <el-table-column label="操作" show-overflow-tooltip width="200" fixed="right">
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
    <TaskBox ref="dialog" :title="title" @addList="addList" />
    <tasksort ref="sort" :title="title" :tableData="tableData"/>
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import TaskBox from './TaskBox/TaskBox.vue';
import Tasksort from './TaskBox/Tasksort.vue';
export default {
  components: { ViewPage, TaskBox, Tasksort },
  data() {
    return {
      title: '新建窗口',
      evenData:[], //存储选项的数据
      Search: {
        input: '',
        select: '',
      },
      tableData: [{
        name: '123',   //任务名称
        taskType: 2,   //任务类型
        executece: '',  //执行设备
        state: 1,      //任务状态
        planStart: '',  //计划开始时间
        planEnd: '',    //计划结束事件
        actStart: '',   //实际开始时间
        actEnd: '',     //实际结束时间
        now: '等待任务',        //当前阶段
        spot: '2',        //区域
        spot1: '2',     //区域
        spot2: '2',
      }, {
        name: '123',
        taskType: 3,
        executece: '',
        state: 2,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
        spot: '2',        //区域
        spot1: '2',     //区域
        spot2: '2',
      }, {
        name: '123',
        taskType: 5,
        executece: '',
        state: 1,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
        spot: '2',        //区域
        spot1: '2',     //区域
        spot2: '2',
      }, {
        name: '123',
        taskType: 5,
        executece: '',
        state: 0,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
        spot: '2',        //区域
        spot1: '2',     //区域
        spot2: '2',
      }, {
        name: '123',
        taskType: 2,
        executece: '',
        state: 1,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
        spot: '2',        //区域
        spot1: '2',     //区域
        spot2: '2',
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
      // 用于初始化列表
      list: [{
        name: '123',   //任务名称
        taskType: 2,   //任务类型
        executece: '',  //执行设备
        state: 1,      //任务状态
        planStart: '',  //计划开始时间
        planEnd: '',    //计划结束事件
        actStart: '',   //实际开始时间
        actEnd: '',     //实际结束时间
        now: '等待任务',        //当前阶段
      }, {
        name: '123',
        taskType: 3,
        executece: '',
        state: 2,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
      }, {
        name: '123',
        taskType: 5,
        executece: '',
        state: 1,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
      }, {
        name: '123',
        taskType: 5,
        executece: '',
        state: 0,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
      }, {
        name: '123',
        taskType: 2,
        executece: '',
        state: 1,
        planStart: '',
        planEnd: '',
        actStart: '',
        actEnd: '',
        now: '等待任务',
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
      //  异步
      setTimeout(() => {
        // console.log('--------row',row)
        // 将原有的type重新赋值给show 在进行表单页面的判断
        this.$refs.dialog.$refs.dialog.show = row.taskType
      }, 100);
      this.$refs.dialog.baseForm = row;
      this.list = this.tableData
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
      this.isEdit = false
    },
    // 表格的选项框事件
    select(value) {
      // 将选中内容放在一个容器内
      this.evenData = value
      console.log("----select", value)
    },
    // 表格的全选框事件
    selectAll(value) {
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
        // 防止连跨两级访问this.$refs
        setTimeout(() => {
          // 将表单的判断选项 show 重置
          console.log('----show',this.evenData[0])
          this.$refs.dialog.$refs.dialog.show = this.evenData[0].taskType
        }, 100);
        this.$refs.dialog.baseForm = this.evenData[0];
        this.list = this.tableData
        // console.log('------表单',this.tableData)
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
    searchList(name, taskType) {
      this.tableData = this.list
      console.log("-------search",name, taskType)
      // console.log('-------', this.tableData)
      let newList = this.tableData.filter(function (value) {
        console.log('value',value)
        if (value.name.includes(name)) {
          if (value.taskType.toString().includes(taskType)) { return value }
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
    },
    openTask(){
      console.log('------sort',this)
      this.$refs.sort.taskSort = true;
      this.title = '任务排序'
      this.$refs.sort.rowDrop()
    },
    typeFilter(row) {
      if(row.taskType == 2){
        return '塔机吊装'
      }else if(row.taskType ==3){
        return '起重机吊装'
      }else if(row.taskType ==4){
        return '挖机挖沟'
      }else if(row.taskType ==5){
        return '场地扫描'
      }else if(row.taskType ==6){
        return '泵车泵送'
      }else if(row.taskType ==7){
        return '搅拌车对接'
      }else if(row.taskType ==8){
        return '高机玻璃安装'
      }else if(row.taskType ==9){
        return '挖机倒运'
      }else if(row.taskType ==10){
        return '挖机刷坡'
      }
        return row.taskType;
    },
    stateFilter(row){
      if(row.state == 0){
        return '准备就绪'
      }else if(row.state == 1){
        return '执行中'
      }else if(row.state == 2){
        return '已完成'
      }
    },
    nowFilter(row){
      // console.log('-------row',row)
      if(row.taskType == 2){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '任务开始，前往挂载点'
        }else if(row.now == 2){
          return '到达挂载点，挂钩开始'
        }else if(row.now == 3){
          return '挂钩结束，前往安装点'
        }else if(row.now == 4){
          return '到达安装点，卸钩开始'
        }else if(row.now == 5){
          return '卸钩结束，前往安装点'
        }
      }else if(row.taskType == 3){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '无人驾驶前往挂载点'
        }else if(row.now == 2){
          return '无人驾驶到位，展开支腿'
        }else if(row.now == 3){
          return '开始自动吊装到挂载点'
        }else if(row.now == 4){
          return '自动吊装到位挂载点，开始挂钩'
        }else if(row.now == 5){
          return '挂钩结束，收起支腿'
        }else if(row.now == 6){
          return '恢复无人驾驶姿态'
        }else if(row.now == 7){
          return '无人驾驶前往目标点'
        }else if(row.now == 8){
          return '无人驾驶到位目标点，展开支腿'
        }else if(row.now == 9){
          return '开始自动吊装到目标点'
        }else if(row.now == 10){
          return '自动吊装到位目标点，卸钩开始'
        }else if(row.now == 11){
          return '卸钩结束，收起支腿'
        }
      }else if(row.taskType == 4){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '挖沟中'
        }else if(row.now == 2){
          return '卸载结束，任务完成'
        }
      }else if(row.taskType == 5){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '扫描中'
        }else if(row.now == 2){
          return '扫描结束'
        }
      }else if(row.taskType == 6){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '行驶至目标点'
        }else if(row.now == 2){
          return '到达目标点，展臂'
        }else if(row.now == 3){
          return '展臂完成，等待搅拌车对接'
        }else if(row.now == 4){
          return '搅拌车对接完成，开始泵送'
        }else if(row.now == 5){
          return '泵送完成，收臂'
        }else if(row.now == 6){
          return '手臂完成，任务完成'
        }
      }else if(row.taskType == 7){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '行驶至泵车位置，开始对接'
        }else if(row.now == 2){
          return '对接泵车完成，开始运输'
        }else if(row.now == 3){
          return '任务完成'
        }
      }else if(row.taskType == 8){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '自动驾驶结束，吸附板材开始'
        }else if(row.now == 2){
          return '吸附板材完成，框架寻位开始'
        }else if(row.now == 3){
          return '框架寻位完成，安装板材开始'
        }else if(row.now == 4){
          return '安装板材完成，臂架回位'
        }else if(row.now == 5){
          return '任务结束'
        }
      }else if(row.taskType == 9){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '倒运中'
        }else if(row.now == 2){
          return '卸载结束，任务完成'
        }
      }else if(row.taskType == 10){
        if(row.now == 0){
          return '等待任务'
        }else if(row.now == 1){
          return '刷坡中'
        }else if(row.now == 2){
          return '卸载结束，任务完成'
        }
      }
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
  ::v-deep .el-table__fixed{
  background-color: #001030;
}
::v-deep .el-table__fixed-right{
  background-color: #001030;
}

::v-deep .el-table__body .el-table__row.hover-row td {
  background-color: transparent !important;
  color: #00A2FF !important;
}
::v-deep .el-table__fixed-right::before{
  background-color: transparent;
}
::v-deep .el-table__fixed::before{
  background-color: transparent;
}
::v-deep ::-webkit-scrollbar  
{  
    height: 6px !important;  
}
  
/*定义滚动条轨道 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-track  
{  
    border-radius: 10px;  
    background-color: transparent;  
} 
  
/*定义滑块 内阴影+圆角*/  
::-webkit-scrollbar-thumb  
{  
    border-radius: 10px;  
    -webkit-box-shadow: inset 0 0 6px rgba(255, 255, 255, 0.8);  
    background-color: rgba(252, 251, 251, 0.978);
} 
</style>  