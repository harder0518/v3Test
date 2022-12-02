<template>
    <div class="content">
        <el-dialog :title="title" :visible.sync="dialogVisible" width="80%" :before-close="clearForm">
            <div class="search">
                <div class="right">
                    <span>用户名：</span>
                    <el-input v-model="Search.input" placeholder="请输入内容"></el-input>
                </div>
                <div class="left">
                    <span>显示名称：</span>
                    <el-input v-model="Search.input1" placeholder="请输入内容"></el-input>
                    <el-button type="primary" slot="append" icon="el-icon-search"
                        @click="searchList(Search.input, Search.input1)">搜索</el-button>
                    <el-button type="info" slot="append" icon="el-icon-delete"
                        @click="clearSearch(Search.input, Search.input1)">清空搜索</el-button>
                </div>
            </div>
            <div class="toolbar">
                <el-button type="success" icon="el-icon-plus" @click="addUser">添加用户</el-button>
                <el-button type="danger" icon="el-icon-edit" @click="removeUser">移除</el-button>
            </div>
            <div class="list">
                <template>
                    <el-table :data="tableData" border height="100%" style="width: 100%" @select="select"
                        @select-all="selectAll">
                        <el-table-column type="selection" width="55">
                        </el-table-column>
                        <el-table-column prop="user" label="用户名" width="180" sortable show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column prop="name" label="显示名称" sortable show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column prop="time" label="注册时间" sortable show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column prop="explain" label="说明" sortable show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column label="操作" width="120px" show-overflow-tooltip>
                            <template slot-scope="scope">
                                <el-button size="mini" type="danger" @click="handleDelete(scope.$index, scope.row)"
                                    icon="el-icon-close">移除
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </template>
                <ViewPage />
            </div>
            <!-- 弹框底部区域 -->
            <span slot="footer" class="dialog-footer">
                <el-button type="info" icon="el-icon-circle-close" @click="clearForm">取消</el-button>
            </span>
        </el-dialog>
        <el-dialog :title="title" :visible.sync="add" width="50%" :before-close="closeAdd">
            <el-input placeholder="请输入用户名称"></el-input>
            <!-- 弹框底部区域 -->
            <span slot="footer" class="dialog-footer">
                <el-button type="info" @click="closeAdd" icon="el-icon-close">关闭</el-button>
                <el-button type="primary" @click="addUser" icon="el-icon-document-checked">保存</el-button>
            </span>
        </el-dialog>
    </div>
</template>
      
<script>
import ViewPage from '@/components/ViewPage/ViewPage.vue';
export default {
    components: { ViewPage },
    //  接收父组件的值
    props: {
        title: {
            type: String,
        },
    },
    data() {
        return {
            dialogVisible: false,
            add:false,
            Search: {
                input: "",
                input1: "",
            },
            //    表单基本数据
            baseForm: {
                user: "",
                name: "",
                password: "",
                userPole: "",
                explain: "",
                isPassword: "",
                time: ""
            },
            // 选项框的数据初始化
            evenData: [],
            // 表单数据
            tableData: [{
                user: '123',
                name: 'area1',
                time: '',
                explain: ''
            }, {
                user: '11111',
                name: 'area2',
                time: '',
                explain: ''
            }, {
                user: '2222222',
                name: 'area3',
                time: '',
                explain: ''
            }, {
                user: '333333',
                name: 'area4',
                time: '',
                explain: ''
            }, {
                user: '4444444',
                name: 'area5',
                time: '',
                explain: ''
            },
            ],
            // 用于初始化列表
            list: [{
                user: '123',
                name: 'area1',
                time: '',
                explain: ''
            }, {
                user: '11111',
                name: 'area2',
                time: '',
                explain: ''
            }, {
                user: '2222222',
                name: 'area3',
                time: '',
                explain: ''
            }, {
                user: '333333',
                name: 'area4',
                time: '',
                explain: ''
            }, {
                user: '4444444',
                name: 'area5',
                time: '',
                explain: ''
            },
            ],
        };
    },
    methods: {
        /**
         * 添加表单数据 -----------------
         */
        submitForm() {
            console.log("------this", this.title);
            // 检验表单是否通过
            this.$refs.baseForm.validate((valid) => {
                if (valid) {
                    if (this.title == "新建窗口") {
                        this.getTime();
                    }
                    // 自定义事件,通知父组件进行添加表单
                    this.$emit("addList", this.baseForm);
                    // 清空表单数据
                    this.clearForm();
                }
                else {
                    return false;
                }
            });
        },
        /**
         * 清空表单数据列表
         */
        clearForm() {
            this.dialogVisible = false; //1.关闭弹框
        },
        addUser() {
            this.dialogVisible = false
            this.title = '添加用户'
            this.add = true //添加用户弹框
        },
        closeAdd(){
            this.add = false
            this.dialogVisible  = true
        },  
        removeUser() {
            for (var x in this.evenData) {
                for (var y in this.tableData) {
                    if (this.evenData[x] == this.tableData[y]) {
                        this.tableData.splice(y, 1);
                    }
                }
                ;
            }
            ;
        },
        // 表格的选项框事件
        select(value) {
            // 将选中的内容放在一个容器内
            this.evenData = value;
        },
        // 表格的全选框事件
        selectAll(value) {
            // 将选中的内容放在一个容器内
            this.evenData = value;
        },
        // 表格内的删除按钮事件
        handleDelete(index, row) {
            this.tableData.splice(index, 1);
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
    },

};
</script>
      
<style lang="less" scoped>
::v-deep .el-dialog>.el-dialog__body{
  height: 50vh;
  overflow: auto;
}
  .content{
  color: #fff;
  margin-top: 20px;
  margin-right: 20px;
  margin-left: 20px;
  .search{
    height: 80px;
    display: flex;
    border: 1px solid #d7dce0;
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
  color: #606266 !important;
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
  border: 1px solid #d7dce0 !important;
}
 

::v-deep .el-table th.is-leaf {
  // border: 1px solid #004f8a;
  border-right: 1px solid #d7dce0 !important;
  border-bottom: 1px solid #d7dce0 !important;
}
 
::v-deep .el-table--border td{
  border-right: 1px solid #d7dce0 !important;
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
  ::v-deep .el-form-item__label{
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        text-align: left;
        padding: 0 0 0 5px;
     }
     ::v-deep ::-webkit-scrollbar  
{  
    width: 10px !important;  
}
  
/*定义滚动条轨道 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-track  
{  
    border-radius: 2.5px;
  // 设置滚动条滑块样式
    background: #e2dfdf !important;
} 
  
/*定义滑块 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-thumb  
{  
    background: #6a6e6f !important;
    border-radius: 2.5px;
} 
  </style>