<template>
  <div class="equipment">
    <div class="toolbar">
      <el-select v-model="Search.select" slot="prepend" placeholder="请选择" @change="selectVal" class="select">
          <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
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
            label="属性名" 
            sortable
            show-overflow-tooltip
            >
          </el-table-column>
          <el-table-column prop="type"  label="数据类型" sortable show-overflow-tooltip>
          </el-table-column>
          <el-table-column label="操作" width="180px" show-overflow-tooltip>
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
    <NatureBox ref="dialog" :title="title" @addList="addList"/>
  </div>
</template>
<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import NatureBox from './NatureBox/NatureBox.vue';
export default {
  components: { ViewPage ,NatureBox },
  data() {
    return {
      title:'', //弹窗名称初始化
      isEdit:false,  //判断是否为编辑状态
      selectTable:1,
      Search:{
        select:1
      },
      // 设备类型
      type: [
        {
          label: '无人塔机',
          value: 1,
        },
        {
          label: '无人汽车起重机',
          value: 2,
        },
        {
          label: '挂钩机器人',
          value: 3,
        },
        {
          label: '卸钩机器人',
          value: 4,
        },
        {
          label: '无人泵车',
          value: 5,
        },
        {
          label: '无人挖机',
          value: 6,
        },
        {
          label: '无人搅拌车',
          value: 7,
        },
        {
          label: '玻璃安装高机',
          value: 8,
        },
      ],
      // 选项框的数据初始化
      evenData:[],
      // 表格数据
      tableData: [
        {
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },{
          name:'回转速率',
          type:'浮点型'
        },{
          name:'安全距离',
          type:'浮点型'
        },{
          name:'倍率',
          type:'浮点型'
        },{
          name:'卸载时长',
          type:'浮点型'
        },
      ],
      //无人塔机
      a:[
        {
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },{
          name:'回转速率',
          type:'浮点型'
        },{
          name:'安全距离',
          type:'浮点型'
        },{
          name:'倍率',
          type:'浮点型'
        },{
          name:'卸载时长',
          type:'浮点型'
        },
      ],
      //无人汽车起重机
      b:[
        {
          name:'高度',
          type:'整型'
        },{
          name:'卷扬高度',
          type:'浮点型'
        },{
          name:'塔机类型',
          type:'浮点型'
        },{
          name:'臂长',
          type:'浮点型'
        },{
          name:'高度',
          type:'浮点型'
        },{
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },{
          name:'回转速率',
          type:'浮点型'
        },{
          name:'安全距离',
          type:'浮点型'
        },{
          name:'倍率',
          type:'浮点型'
        },{
          name:'卸载时长',
          type:'浮点型'
        },
      ],
      // 卸载机器人
      c:[
      {
          name:'长度',
          type:'浮点型'
        },{
          name:'卷扬高度',
          type:'浮点型'
        },{
          name:'塔机类型',
          type:'浮点型'
        },{
          name:'臂长',
          type:'浮点型'
        },{
          name:'高度',
          type:'浮点型'
        },{
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },
      ],
      // 卸钩机器人
      d:[
      {
          name:'时长',
          type:'浮点型'
        },{
          name:'卷扬高度',
          type:'浮点型'
        },{
          name:'塔机类型',
          type:'浮点型'
        },{
          name:'臂长',
          type:'浮点型'
        },{
          name:'高度',
          type:'浮点型'
        },{
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },
      ],
      // 无人泵车
      e:[
      {
          name:'车身',
          type:'浮点型'
        },{
          name:'卷扬高度',
          type:'浮点型'
        },{
          name:'塔机类型',
          type:'浮点型'
        },{
          name:'臂长',
          type:'浮点型'
        },{
          name:'高度',
          type:'浮点型'
        },{
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },
      ],
      // 无人挖机
      f:[
      {
          name:'轮胎',
          type:'浮点型'
        },{
          name:'卷扬高度',
          type:'浮点型'
        },{
          name:'塔机类型',
          type:'浮点型'
        },{
          name:'臂长',
          type:'浮点型'
        },{
          name:'高度',
          type:'浮点型'
        },{
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },
      ],
      // 无人搅拌车
      g:[
      {
          name:'玻璃',
          type:'浮点型'
        },{
          name:'卷扬高度',
          type:'浮点型'
        },{
          name:'塔机类型',
          type:'浮点型'
        },{
          name:'臂长',
          type:'浮点型'
        },{
          name:'高度',
          type:'浮点型'
        },{
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },
      ],
      // 玻璃安装高机
      h:[
      {
          name:'厚度',
          type:'浮点型'
        },{
          name:'卷扬高度',
          type:'浮点型'
        },{
          name:'塔机类型',
          type:'浮点型'
        },{
          name:'臂长',
          type:'浮点型'
        },{
          name:'高度',
          type:'浮点型'
        },{
          name:'水平垂直同步因子',
          type:'浮点型'
        },{
          name:'水平面径回转同步因子',
          type:'浮点型'
        },
      ],
    }
  },
  methods: {
    selectVal(val){
      this.selectTable = val
        if(val == 1){
            this.tableData = this.a
          }else if(val == 2){
            this.tableData = this.b
          }else if(val == 3){
            this.tableData = this.c
          }else if(val == 4){
            this.tableData = this.d
          }else if(val == 5){
            this.tableData = this.e
          }else if(val == 6){
            this.tableData = this.f
          }else if(val == 7){
            this.tableData = this.g
          }else if(val == 8){
            this.tableData = this.h
        }

    },
    // 表格内的编辑按钮事件
    handleEdit(index, row) {
      this.isEdit = true
      // 打开弹窗
      this.$refs.dialog.dialogVisible = true;
      // 弹窗名称
      this.title = '编辑窗口'
      this.$refs.dialog.baseForm = row;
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
        if(this.selectTable == 1){
          this.tableData.unshift(val)
          this.a = this.tableData
          console.log('this.a',this.a)
        }else if(this.selectTable == 2){
          this.tableData.unshift(val)
          this.b = this.tableData
          console.log('this.b',this.b)
        }else if(this.selectTable == 3){
          this.tableData.unshift(val)
          this.c = this.tableData
        }else if(this.selectTable == 4){
          this.tableData.unshift(val)
          this.d = this.tableData
        }else if(this.selectTable == 5){
          this.tableData.unshift(val)
          this.e = this.tableData
        }else if(this.selectTable == 6){
          this.tableData.unshift(val)
          this.f = this.tableData
        }else if(this.selectTable == 7){
          this.tableData.unshift(val)
          this.g = this.tableData
        }else if(this.selectTable == 8){
          this.tableData.unshift(val)
          this.h = this.tableData
        }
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
        this.$refs.dialog.baseForm = this.evenData[0];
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
  }
}
</script>

<style lang="less" scoped>
.equipment{
  color: #fff;
  margin-top: 20px;
  margin-right: 20px;
  margin-left: 20px;
  .toolbar{
    margin: 13px 0;
    .select{
      width: 20%;
      margin-right: 10px;
    }
  }
  .list{
    height: 513px;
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