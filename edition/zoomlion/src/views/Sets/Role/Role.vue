<template>
  <div class="list">
    <el-table :data="tableData" border height="100%" style="width: 100%">
      <el-table-column prop="user" label="角色名" width="600px" sortable show-overflow-tooltip>
      </el-table-column>
      <el-table-column prop="userCode" width="600px" label="角色编码" sortable show-overflow-tooltip>
      </el-table-column>
      <el-table-column label="操作" show-overflow-tooltip>
        <template slot-scope="scope">
          <el-button size="mini" type="primary" @click="lookUser(scope.$index, scope.row)" style="margin-right:20px"
            icon="el-icon-edit">查看用户
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <RoleBox ref="dialog" :title="title" />
  </div>
</template>

<script>
import RoleBox from './RoleBox/RoleBox.vue';
export default {
    components: { RoleBox },
    data() {
        return {
            title: "",
            tableData: [
                {
                    user: "任务管理员",
                    userCode: "TaskManager"
                },
                {
                    user: "构件管理员",
                    userCode: "PrefabManager"
                },
                {
                    user: "设备管理员",
                    userCode: "MachineManager"
                },
                {
                    user: "普通用户",
                    userCode: "Normal"
                },
                {
                    user: "区域管理员",
                    userCode: "AreaManager"
                },
                {
                    user: "超级管理员",
                    userCode: "Administrator"
                },
            ]
        };
    },
    methods: {
        lookUser(index, row) {
            console.log("-------row", row);
            //  打开弹窗
            this.$refs.dialog.dialogVisible = true;
            this.title = "角色《" + row.user + "》用户";
        }
    },
}
</script>

<style lang="less" scoped>
.list{
    margin: 20px 10px 0 5px;
    height: 600px;
}
.el-button{
  margin: 0;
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
  border-right: none;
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
    background-color: transparent !important;
    color: #00A2FF !important;
}
::v-deep .el-button--mini, .el-button--mini.is-round{
  padding: 7px 10px;
  margin-right: 8px !important;
}
</style>