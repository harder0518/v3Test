<template>
  <div class="card">
    <div class="right">
        <div class="top">
            <div class="top-left">
                <input type="checkbox" value="false"><span>{{name}}</span>
            </div>
            <div class="top-right">
                <span>设备正常</span>
                <span>发布任务</span>
                <span>紧急停止</span>
            </div>
        </div>
        <div class="mid">
            暂无图形
        </div>
        <div class="bottom">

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
export default {
props:{
    name:{
        type:String,
    }
}
}
</script>

<style lang="less" scoped>
.card{
    width: 100%;
    height: 130px;
    margin-bottom: 20px;
    border: 1px solid #004f8a;
    background: #01143a;
    color: #fff;
    display: flex;
    justify-content: space-between;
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