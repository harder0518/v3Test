<template>
    <div class="app-container">
        <el-dialog :title="title" :visible.sync="taskSort" width="70%" :before-close="closeSort">
            <el-table :data="tableData" ref="listTable" row-key="id" width="100%" class="sort">
                <el-table-column label="序号" type="index" align="center" width="100" />
                <el-table-column label="状态" :formatter="filterState" prop="state" align="center" width="100" />
                <el-table-column prop="name"  label="名称" align="center" width="650" />
                <el-table-column prop="taskType" :formatter="filterType" label="类型" align="center" />
            </el-table>
            <!-- 弹框的底部 -->
            <span slot="footer" class="dialog-footer">
                <el-button type="info" @click="closeSort" icon="el-icon-close">关闭</el-button>
                <el-button type="primary" @click="saveSort" icon="el-icon-document-checked">保存排序</el-button>
                <el-button type="primary" @click="simulate" icon="el-icon-sort">仿真模拟</el-button>
            </span>
        </el-dialog>
    </div>
</template>
  
<script>
import Sortable from 'sortablejs'
export default {
    props: {
        title: {
           type:String,
           default:'任务排序'
        },
        tableData:{
            type:Array
        }
    },
    data() {
        return {
            taskSort: false,
        }
    },
    methods: {
        //行拖拽,排序方法
        rowDrop() {
            setTimeout(() => {
                const el = this.$refs.listTable.$el.querySelectorAll('.el-table__body-wrapper > table > tbody')[0]
                this.sortable = Sortable.create(el, {
                    ghostClass: 'sortable-ghost',
                    setData: function (dataTransfer) {
                        dataTransfer.setData('Text', '')
                    },
                    onEnd: evt => {
                        const targetRow = this.tableData.splice(evt.oldIndex, 1)[0];
                        this.tableData.splice(evt.newIndex, 0, targetRow);
                    }
                })
            }, 100);
        },
        closeSort() {
            
            this.taskSort = false
        },
        saveSort(){
            this.taskSort = false
        },
        simulate(){
            this.$message({
                showClose: true,
                message: '仿真模拟失败，服务断开连接',
                type: 'error'
             });
        },
        filterState(row) {
            if (row.taskType == 2) {
                return '塔机吊装'
            } else if (row.taskType == 3) {
                return '起重机吊装'
            } else if (row.taskType == 4) {
                return '挖机挖沟'
            } else if (row.taskType == 5) {
                return '场地扫描'
            } else if (row.taskType == 6) {
                return '泵车泵送'
            } else if (row.taskType == 7) {
                return '搅拌车对接'
            } else if (row.taskType == 8) {
                return '高机玻璃安装'
            } else if (row.taskType == 9) {
                return '挖机倒运'
            } else if (row.taskType == 10) {
                return '挖机刷坡'
            }
            return row.taskType;
        },
        filterType(row) {
            if (row.state == 0) {
                return '准备就绪'
            } else if (row.state == 1) {
                return '执行中'
            } else if (row.state == 2) {
                return '已完成'
            }
        },
    }
}
</script>
  
<style lang="less" scoped>
  ::v-deep tr.el-table__row {
    color: black;
    box-shadow: black;
    padding: 5px 10px;
    border: 1px solid #ddd;
    border-radius: 8px;
    box-shadow: rgb(0 0 0 / 40%) 1px 1px 1px;
    margin-top: 10px;
}
::v-deep .has-gutter th{
    border: none !important;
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