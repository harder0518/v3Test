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
          <el-option label="墙板" value=1></el-option>
          <el-option label="楼板" value=2></el-option>
          <el-option label="窗户" value=3></el-option>
          <el-option label="基槽" value=4></el-option>
          <el-option label="3D打印构件" value=5></el-option>
          <el-option label="柱子" value=6></el-option>
        </el-select>
      </div>
      <div class="left">
        <span>构件状态：</span>
        <el-select v-model="Search.select1" slot="prepend" placeholder="请选择">
          <el-option label="未安装" value=2></el-option>
          <el-option label="吊装中" value=3></el-option>
          <el-option label="吊装完成" value=4></el-option>
        </el-select>
        <el-button type="primary" slot="append" icon="el-icon-search" @click="searchList(Search.input,Search.select,Search.select1)">搜索</el-button>
        <el-button type="info" slot="append" icon="el-icon-delete" @click="clearSearch">清空搜索</el-button>
      </div>
    </div>
    <div class="toolbar">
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
          <el-table-column type="selection" width="35">
          </el-table-column>
          <el-table-column 
          prop="name" 
          label="构件名称" 
          width="180" 
          :filters="filters" 
          :filter-method="filterHandler" 
          sortable
          show-overflow-tooltip
          fixed="left"
          >
          </el-table-column>
          <el-table-column prop="type" :formatter="typeFilter" label="构件类型" width="110" sortable show-overflow-tooltip >
          </el-table-column>
          <el-table-column prop="strAddress" label="初始位置" width="150" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="endAddress" label="目标装载位置" width="150" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="unit" label="单元" width="100" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="floor" label="楼层" width="100" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="stuff" label="材料" width="100" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="weight" label="重量" width="100" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="feedArea" label="供应区域" width="150" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="needArea" label="需求区域" width="150" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="state" :formatter="stateFilter" label="构件状态"  width="120" show-overflow-tooltip>
          </el-table-column>
          <el-table-column label="操作" show-overflow-tooltip fixed="right" width="120">
            <template slot-scope="scope">
              <el-button size="mini" type="primary" @click="handleEdit(scope.$index, scope.row)" style="margin-right:20px"
                icon="el-icon-edit">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <ViewPage />
    </div>
    <MemberBox ref="dialog" :title="title" />
  </div>
</template>

<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
import MemberBox from '@/views/Member/MemberBox.vue';
export default {
  components: { ViewPage , MemberBox},
  data() {
    return {
      title:'',  //弹窗名称初始化
      isEdit:false,  //判断是否为编辑状态
      evenData:[],  // 选项框的数据初始化
      Search:{
        input:'',
        select:'',  
        select1:'',  
      },
      tableData: [{
          name:'213',
          type:1,
          strAddress:'x:123,y:321,z:22',
          endAddress:'x:123,y:321,z:22',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:2,
        },{
          name:'1211',
          type:2,
          strAddress:'x:333,y:2,z:1',
          endAddress:'x:546,y:7,z:5',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:3,
        },{
          name:'11111',
          type:3,
          strAddress:'x:2123,y:234,z:234324',
          endAddress:'x:12453,y:323421,z:234',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:3,
        },{
          name:'你好',
          type:4,
          strAddress:'x:7343,y:32321,z:222',
          endAddress:'x:86,y:23,z:3',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:3,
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
      list: [{
          name:'213',
          type:1,
          strAddress:'x:123,y:321,z:22',
          endAddress:'x:123,y:321,z:22',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:2,
        },{
          name:'1211',
          type:2,
          strAddress:'x:333,y:2,z:1',
          endAddress:'x:546,y:7,z:5',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:3,
        },{
          name:'11111',
          type:3,
          strAddress:'x:2123,y:234,z:234324',
          endAddress:'x:12453,y:323421,z:234',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:3,
        },{
          name:'你好',
          type:4,
          strAddress:'x:7343,y:32321,z:222',
          endAddress:'x:86,y:23,z:3',
          unit:'0',
          floor:'9',
          stuff:'',
          weight:'87',
          feedArea:'',
          needArea:'',
          state:3,
        },
      ],
    }
  },
  methods: {
    filterHandler(value, row, column) {
      const property = column['property'];
      return row[property] === value;
    },
    //表单内的编辑按钮事件
    handleEdit(index, row) {
      this.isEdit = true
        // 打开弹窗
        this.$refs.dialog.dialogVisible = true;
        // 弹窗名称
        this.title = '编辑窗口'
        /**
         * 将位置坐标的数据处理返回给表单
         */
        console.log(row)
        let obj = {}
        let obj1 ={}
        row.strAddress.split(',').forEach(item => {
          let arr = item.split(':')
          obj[arr[0]] = arr[1]
          // console.log('obj-------',obj)
        });
        row.endAddress.split(',').forEach(item => {
          let arr1 = item.split(':')
          obj1[arr1[0]] = arr1[1]
          // console.log('obj1------',obj1)
        });
        this.$refs.dialog.positionForm.X = obj.x
        this.$refs.dialog.positionForm.Y = obj.y
        this.$refs.dialog.positionForm.Z = obj.z
        this.$refs.dialog.positionForm.X1 = obj1.x
        this.$refs.dialog.positionForm.Y1 = obj1.y
        this.$refs.dialog.positionForm.Z1 = obj1.z
        console.log(typeof(this.$refs.dialog.positionForm.X))
        this.$refs.dialog.baseForm = row
        this.list = this.tableData
    },
    // 表格的选项框事件
    select(value) {
      // 将选中的内容放在一个容器内
      this.evenData = value
      console.log(value)
    },
    // 表格的全选框事件
    selectAll(value) {
      // 将选中的内容放在一个容器内
      this.evenData = value
    },
    // 编辑按钮 -- (选项框编辑)
    Edition() {
      // console.log('这是编辑按钮')
      // console.log(this.eventData[0])
      if (this.evenData.length == 1) {
        this.isEdit = true
        // 打开弹窗
        this.$refs.dialog.dialogVisible = true;
        // 弹窗名称
        this.title = '编辑窗口'
        /**
         * 将位置坐标的数据处理返回给表单
         */
        let obj = {}
        let obj1 ={}
        this.evenData[0].strAddress.split(',').forEach(item => {
          let arr = item.split(':')
          obj[arr[0]] = arr[1]
          // console.log('obj-------',obj)
        });
        this.evenData[0].endAddress.split(',').forEach(item => {
          let arr1 = item.split(':')
          obj1[arr1[0]] = arr1[1]
          // console.log('obj1------',obj1)
        });
        this.$refs.dialog.positionForm.X = obj.x
        this.$refs.dialog.positionForm.Y = obj.y
        this.$refs.dialog.positionForm.Z = obj.z
        this.$refs.dialog.positionForm.X1 = obj1.x
        this.$refs.dialog.positionForm.Y1 = obj1.y
        this.$refs.dialog.positionForm.Z1 = obj1.z
        this.$refs.dialog.baseForm = this.evenData[0];
        this.list = this.tableData
        // console.log('------表单',this.tableData)
      } else {
        alert('无选项 或 选项过多')
      }
    },
    //搜索按钮事件
    searchList(name, type, state) {
      console.log(name, type, state)
      this.tableData = this.list
      let newList = this.tableData.filter(function (value) {
        if (value.name.includes(name)) {
          if (value.type.toString().includes(type)) {
            if (value.state.toString().includes(state)) {
              return value
            }
          }
        }
      })
      this.tableData = newList
      console.log(this.tableData)
    },
    //清空搜索按钮事件
    clearSearch() {
      this.Search.input = ''
      this.Search.select = ''
      this.Search.select1 = ''
      this.tableData = this.list
    },
    //根据判断返回的数值 返回对应的类型
    typeFilter(row){
      if(row.type == 1){
        return '墙板'
      }else if(row.type == 2){
        return '楼板'
      }else if(row.type == 3){
        return '窗户'
      }else if(row.type == 4){
        return '基槽'
      }else if(row.type == 5){
        return '3D打印构件'
      }else if(row.type == 6){
        return '柱子'
      }
    },
    //根据判断返回的数值 返回对应的状态
    stateFilter(row){
      if(row.state == 2){
        return '未安装'
      }else if(row.state == 3){
        return '吊装中'
      }else if(row.state == 4){
        return '吊装完成'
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