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
      <el-button type="primary" icon="el-icon-tickets">任务排序</el-button>
    </div>
    <div class="list">
      <template>
        <el-table :data="tableData" border height="100%" style="max-width: 100%" @select="select" @select-all="selectAll">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column prop="name" label="任务名称" width="150" :filters="filters" :filter-method="filterHandler"
            sortable show-overflow-tooltip fixed style="background: #001030">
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
          <el-table-column prop="now" label="当前阶段" show-overflow-tooltip>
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
    <TaskBox ref="dialog" :title="title" :rowData='rowData' @addList="addList" />
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import TaskBox from './TaskBox/TaskBox.vue';
export default {
  components: { ViewPage, TaskBox },
  data() {
    return {
      title: '新建窗口',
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
          label: '塔机吊装',
          value: '塔机吊装',
        },
        {
          label: '起重机吊装',
          value: '起重机吊装',
        },
        {
          label: '挖机挖沟',
          value: '挖机挖沟',
        },
        {
          label: '场地扫描',
          value: '场地扫描',
        },
        {
          label: '泵车泵送',
          value: '泵车泵送',
        },
        {
          label: '搅拌车对接',
          value: '搅拌车对接',
        },
        {
          label: '高机玻璃安装',
          value: '高机玻璃安装',
        },
        {
          label: '挖机倒运',
          value: '挖机倒运',
        },
        {
          label: '挖机刷坡',
          value: '挖机刷坡',
        },
      ],
      // 用于初始化列表
      list: [{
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
                  /**
                   * 初始化表单时 -- ref失效
                   */
      this.$refs.dialog.$refs.dialog.show = row.taskType
      // console.log('----show----',this.$refs.dialog.$refs.dialog)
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
        // console.log('增加后',this.$refs.dialog.$refs.dialog.show)
      }
    },
    // 表格的选项框事件
    select(value) {
      // 将选中内容放在一个容器内
      this.evenData = value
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
        // 将表单的判断选项 show 重置
        this.$refs.dialog.$refs.dialog.show = this.evenData[0].taskType
        this.$refs.dialog.baseForm = this.evenData[0];
        // console.log('------表单',this.tableData)
      } else {
        alert('无选项 或 选项过多')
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
    searchList(name, taskType) {
      this.tableData = this.list
      console.log(name, taskType)
      // console.log('-------', this.tableData)
      let newList = this.tableData.filter(function (value) {
        if (value.name.includes(name)) {
          if (value.taskType.includes(taskType)) { return value }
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