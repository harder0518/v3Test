<template>
  <div class="content">
    <el-dialog :title="title" :visible.sync="dialogVisible" width="40%" :before-close="closeAdd">
        <!-- 内容区域 -->
        <el-form :model="baseForm" ref="baseForm" label-width="100px" class="demo-ruleForm">
          <el-form-item label="属性名" prop="name">
            <el-input v-model="baseForm.name"></el-input>
          </el-form-item>
          <el-form-item label="数据类型" prop="type">
            <el-select v-model="baseForm.type" placeholder="请选择">
                <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            </el-form-item>
        </el-form>
        <!-- 弹框底部区域 -->
        <span slot="footer" class="dialog-footer">
          <el-button type="info" @click="closeAdd" icon="el-icon-close">关闭</el-button>
          <el-button type="primary" @click="addUser" icon="el-icon-document-checked">保存</el-button>
        </span>
      </el-dialog>
  </div>
</template>

<script>
export default {
    props:{
        title:{
            type:String
        }
    },
    data(){
        return{
            dialogVisible:false,
            type:[
                {
                    label:'整型',
                    value:'整型'
                },{
                    label:'浮点型',
                    value:'浮点型'
                },{
                    label:'塔机类型',
                    value:'塔机类型'
                },
            ],
            baseForm:{
                name:'',
                type:'整形'
            }
        }
    },
    methods:{
        addUser() {
            // 自定义事件,通知父组件进行添加表单
            this.$emit('addList',this.baseForm)
            this.dialogVisible = false
            this.closeAdd()
        },
        closeAdd() {
            this.dialogVisible = false
            // this.
            this.baseForm = {
                name:'',
                type:'整形'
            }
        },
    }
}
</script>

<style>
.el-select{
    width: 100%;
}
.el-form-item__label {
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
    background: #e2dfdf !important;
} 
  
/*定义滑块 内阴影+圆角*/  
::v-deep ::-webkit-scrollbar-thumb  
{  
    background: #6a6e6f !important;
    border-radius: 2.5px;
} 
</style>