<template>
  <div class="card">
    <div class="right">
        <div class="top">
            <div class="top-left">
                <input type="checkbox" value="false"><span>{{name}}</span>
            </div>
            <div class="top-right">
                <span>设备正常</span>
                <a href="#" @click="task" style="color:green">
                    <span >发布任务</span>
                </a>
                <a href="#" @click="stop" style="color:red">
                    <span >紧急停止</span>
                </a>
                
            </div>
        </div>
        <div class="mid">
            <SvgGroup :type="this.type"/>
        </div>
        <div class="bottom">
            <h3>任务构建信息</h3>
            <div class="time">任务开始时间：</div>
            <div class="time">任务结束时间：</div>
        </div>
    </div>
    <div class="left">
        <div class="left-top">
            <h3>正在执行</h3>
        </div>
        <div class="left-bottom">
            <span>任务队列</span>
        </div>
    </div>
  </div>
</template>

<script>
import SvgGroup from '../Svg/SvgGroup.vue';
export default {
props:{
    name:{
        type:String,
    },
    type:{
        type:String,
    }
},
components:{
    SvgGroup
},
data(){
    return{

    }
},
methods:{
    task(){
        this.$confirm('确认是否发布任务?', '发布任务', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$message({
            type: 'success',
            message: '发布任务成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '发布任务取消'
          });          
        });
    },
    stop(){
        this.$confirm('确定是否紧急停止设备?', '紧急停止', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$message({
            type: 'success',
            message: '紧急停止成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '紧急停止失败'
          });          
        });
    }
}
}
</script>

<style lang="less" scoped>
.card{
    width: 100%;
    height: 100%;
    margin-bottom: 20px;
    border: 1px solid #004f8a;
    background: #01143a;
    color: #fff;
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 300;
    .right{
        width: 60%;
        padding: 5px;
        .top{
            display: flex;
            justify-content: space-between;
            .top-right{
                span{
                    margin-left: 20px;
                }
            }
        }
        .mid{
            border-bottom: 1px solid #004f8a;
        }
        .bottom{
            h3{
                font-weight: 500;
                margin: 10px 0;
            }
            .time{
                margin-right: 40px;
                display: inline-flex;
            }
        }
    }
    .left{
        width: 40%;
        background: #021133;
        padding: 5px;
        .left-top{
            background: #010b21;
            h3{
                color: #02A7F0;
                font-size: 15px;
            }
        }
        .left-bottom{
            margin: 5px;
        }
    }
}
</style>