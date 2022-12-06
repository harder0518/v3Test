<template>
  <div class="card">
    <div class="right">
        <div class="top">
            <div class="top-left">
                <input type="checkbox" value="false"><span style="color:#999">{{name}}</span>
            </div>
            <div class="top-right">
                <div class="deng"></div>
                <span style="color:#999">设备正常</span>
                <a  @click="openTask" >
                    <span v-show="this.task == 0" style="color:green" class="el-icon-video-play">发布任务</span>
                    <span v-show="this.task == 1" style="color:red" class="el-icon-video-pause">停止任务</span>
                </a>
                <a  @click="openStop" >
                    <span v-show="this.stop == 1" style="color:green" class="el-icon-video-play">开始任务</span>
                    <span v-show="this.stop == 0" style="color:red" class="el-icon-video-pause">紧急停止</span>
                </a>
                
            </div>
        </div>
        <div class="mid">
          <svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"
            preserveAspectRatio="none" x="0px" y="0px" viewBox="0 0 500 100">
            <defs>
              <g id="AerialMachine_G_9">
                <path
                  d="M27,21.63H1.83A1.58,1.58,0,0,0,.25,23.21v6.54a.94.94,0,0,0,.94.94H2.41a4,4,0,0,1,7.77,0h9.34a4,4,0,0,1,7.76,0,3.42,3.42,0,0,0,3.18-3.4V25.06A3.43,3.43,0,0,0,27,21.63Z"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.503392756256104px" />
                <circle cx="6.29" cy="31.7" r="3.02"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.503392756256104px" />
                <circle cx="23.41" cy="31.7" r="3.02"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.503392756256104px" />
                <rect x="0.87" y="11.18" width="27.18" height="3.51" rx="1.35" transform="translate(-4.2 7.64) rotate(-25.97)"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.665031423325218px" />
                <path
                  d="M8.28,16.88a3.51,3.51,0,0,0-7,0s0,0,0,.05v4.36a.34.34,0,0,0,.33.34H8a.34.34,0,0,0,.34-.34V16.93S8.29,16.9,8.28,16.88Z"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.665031423325218px" />
                <rect x="27.66" y="0.93" width="2.35" height="10.45" rx="1.17" transform="translate(0.14 12.94) rotate(-25.36)"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.665px" />
                <rect x="29.26" y="0.28" width="2" height="3" rx="1" transform="translate(2.34 13.59) rotate(-26.3)"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.665px" />
                <rect x="31.98" y="6.03" width="2" height="3" rx="1" transform="translate(0.08 15.39) rotate(-26.3)"
                  style="fill:#aace39;stroke:#fff;stroke-miterlimit:10;stroke-width:0.665px" />
        
              </g>
        
              <path id="AerialMachine_Path_1" stroke="#999999" stroke-width="0.5" stroke-linejoin="round" stroke-linecap="round"
                fill="none" d="
                M 39.7 70.8
                L 39.7 28.3 458.8 28.3 458.65 71.1 39.7 70.8 Z" />
            </defs>
        
            <g transform="matrix( 1, 0, 0, 1, 0,0) ">
              <use xlink:href="#AerialMachine_Path_1" />
            </g>
        
            <g ref="Aerial" :transform="this.item.executing.now == 0 ? zoom(1.5,1,-53,0) : matrix(1,1,-53,0)">
              <path :fill="(stage() > 30 ? '#666' :'#ffcc00')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
              <g transform="matrix(1, 0, 0, 1, 80, 73) ">
                <text writing-mode="lr">
                  <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5" fill="#000000"
                    xml:space="preserve">等待任务</tspan>
                </text>
              </g>
            </g>
        
            <g  :transform="this.item.executing.now == 1 ? zoom(1.5,1,25,0) : matrix(1,1,25,0)">       
              <path :fill="(stage()>107 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
              <g transform="matrix(1, 0, 0, 1, 86, 73) ">
                <text writing-mode="lr">
                  <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5" fill="#FFFFFF"
                    xml:space="preserve">行驶</tspan>
                </text>
              </g>
            </g>
        
            <g  :transform="this.item.executing.now == 2 ? zoom(1.5,1,110,0) : matrix(1,1,110,0)">
              <path :fill="(stage() > 192 ? '#666' : '#AACE39')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
              <g transform="matrix(1, 0, 0, 1, 80, 73) ">
                <text writing-mode="lr">
                  <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5" fill="#000000"
                    xml:space="preserve">吸附板材</tspan>
                </text>
              </g>
            </g>
        
            <g :transform="this.item.executing.now == 3 ? zoom(1.5,1,196,0) : matrix(1,1,196,0)">
              <path :fill="(stage() > 278 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
              <g transform="matrix(1, 0, 0, 1, 80, 73) ">
                <text writing-mode="lr">
                  <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5" fill="#FFFFFF"
                    xml:space="preserve">框架寻位</tspan>
                </text>
              </g>
            </g>
        
            <g  :transform="this.item.executing.now == 4 ? zoom(1.5,1,280,0) : matrix(1,1,280,0)">
              <path :fill="(stage() > 362 ? '#666' : '#aace39')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
              <g transform="matrix(1, 0, 0, 1, 86, 73) ">
                <text writing-mode="lr">
                  <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5" fill="#000000"
                    xml:space="preserve">安装</tspan>
                </text>
              </g>
            </g>
        
            <g  :transform="this.item.executing.now == 5 ? zoom(1.5,1,365,0) : matrix(1,1,365,0)">
              <path :fill="(stage() > 449 ? '#666' : '#ffcc00')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
              <g transform="matrix(1, 0, 0, 1, 86, 73)">
                <text writing-mode="lr">
                  <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5" fill="#000000"
                    xml:space="preserve">回位</tspan>
                </text>
              </g>
            </g>
        
            <g :transform="matrix(0.5,0.5,this.stage(),positionY)">
              <use @click="messageTask" xlink:href="#AerialMachine_G_9" />
            </g>
          </svg>
        </div>
        <div class="bottom">
            <h3>任务构建信息</h3>
            <div class="time">任务开始时间：</div>
            <div class="time">任务结束时间：</div>
        </div>
    </div>
    <div class="left">
        <div class="left-top">
            <h3>正在执行 <span class="ing" @click="messageTask">{{this.executing()}}</span></h3>
        </div>
        <div class="left-bottom">
            <span style="color:#8e8e8e">任务队列</span>
            <draggable class="draggable-list" :list="this.item.list1" group="my-group" @add="add">
            <div class="list-item" v-for="element in this.item.list1" :key="element.__ob__.dep.id">
              <span @click="message(element.__ob__.dep.id)">{{ element.name }}</span>
              <button @click="remove(element.__ob__.dep.id)">取消任务</button>
            </div>
          </draggable>
        </div>
    </div>
  </div>
</template>

<script>
import draggable from "vuedraggable";
export default {
props:{
    name:{
        type:String,
    },
    type:{
        type:String,
    },
    item:{
        type:Object
    }
},
components:{
    draggable
},
data(){
    return{
        position:'',
        task:0,  //用于判断发布任务与停止任务的显示
        stop:0,  //用于判断紧急停止与开始任务的显示
        baseForm:{},
        // list1:[],
        positionX:[30,107,192,278,362,449,],  //svg图对应的阶段的X轴坐标
        positionY:37                          //svg图对应的阶段的Y轴坐标
    }
},
  methods: {
    //发布任务的点击事件
    openTask() {
      if (this.task == 0) {
        this.$confirm('确定是否发布任务?', '发布任务', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).then(() => {
          this.task = 1
          this.$message({
            type: 'success',
            message: '发布成功!',
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消发布'
          });
        });
        console.log('---------', this.$message)
      } else {
        this.$confirm('确定是否停止设备执行任务?', '停止任务', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).then(() => {
          this.task = 0
          this.$message({
            type: 'success',
            message: '停止成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消停止'
          });
        });
      }
    },
    //紧急停止的点击事件
    openStop() {
      if (this.stop == 0) {
        this.$confirm('确定是否紧急停止任务?', '紧急停止', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).then(() => {
          this.stop = 1
          this.$message({
            type: 'success',
            message: '紧急停止成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消暂停'
          });
        });
      } else {
        this.$confirm('确定是否开始执行任务?', '开始任务', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).then(() => {
          this.stop = 0
          this.$message({
            type: 'success',
            message: '开始任务成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消任务开始'
          });
        });
      }
    },
    //任务队列中的删除任务事件
    remove(val) {
      this.$confirm('确定是否将任务从当前队列中取消?', '任务取消', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        center: true,
        customClass: 'myBox',
        showClose: false
      }).then(() => {
        this.item.list1 = this.item.list1.filter(item => item.__ob__.dep.id != val)
        this.$emit('retlist',this.baseForm)
        this.$message({
          type: 'success',
          message: '取消任务成功!',
        });
      })
    },
    //拖拽事件完成时的弹窗事件
    add(val) {
      let isIndex = val.item._underlying_vm_.__ob__.dep.id  //获取拖拽元素的参数的id
      let type = val.item._underlying_vm_.taskType          //获取拖拽元素额的类型
      let base = val.item._underlying_vm_                   //获取拖拽元素的参数
      this.baseForm = base
      //先将任务队列中新增的元素删除(因拖拽组件的add是强制执行，所以在拖拽事件完成时先进行删除在判断是否添加)
      this.item.list1 = this.item.list1.filter(item => item.__ob__.dep.id != isIndex)
      //通知父组件执行relist函数，让临时任务进行添加数据
      this.$emit('retlist', base)
      console.log('----------type', type)
      //进行判断任务类型是否相对应
      if (type == 8) {
        this.$confirm(`
                            <div>
                                <input type="radio" name="line" value="位于队列最后(默认)" checked="checked">位于队列最后(默认)<br>
                                <input type="radio" name="line" value="优先执行">优先执行    
                            </div>
                        `
          , '任务分配选择', {
          dangerouslyUseHTMLString: true,
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).then(() => {
          this.item.list1.push(base)
          this.$emit('remove', isIndex)
          this.$message({
            type: 'success',
            message: '分配任务成功!',
          });
        })
      } else if (type == 2) {
        this.$confirm("'塔机吊装'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      } else if (type == 3) {
        this.$confirm("'超重机吊装'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      } else if (type == 4) {
        this.$confirm("'挖机挖沟'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      } else if (type == 5) {
        this.$confirm("'场地扫描'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      } else if (type == 6) {
        this.$confirm("'泵车泵送'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      } else if (type == 7) {
        this.$confirm("'搅拌车对接'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      } else if (type == 9) {
        this.$confirm("'挖机倒运'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      } else if (type == 10) {
        this.$confirm("'挖机刷坡'类型任务不能分配给'玻璃安装高机'", '任务分配错误', {
          dangerouslyUseHTMLString: true,
          cancelButtonText: '取消',
          type: 'error',
          center: true,
          customClass: 'myBox',
          showClose: false
        }).catch(() => {
        });
      }
    },
    //坐标的动态绑定
    matrix(Sacle1,Sacle2,translateX,translateY){
      return `matrix(${Sacle1},0,0,${Sacle2},${translateX},${translateY})`
    },
    /**
     * 1、获取设备的当前阶段，
     * 2、进行判断当前阶段的value值
     * 3、赋值当前阶段所对应的positionX的坐标
     * 4、return positionX对应的下标
     */
    stage(){
        return this.positionX[this.item.executing.now]
    },
    // 正在执行任务的数据回显
    executing() {
      if (this.item.executing.name) {
        return `${this.item.executing.name}`
      } else {
        return ''
      }
    },
    //正在执行任务的信息弹窗
    messageTask() {
      let dialogson = this.$parent.$parent.$refs.dialog
      dialogson.dialogVisible = true  //打开弹窗
      dialogson.message = true        //判断是否为查看信息
      dialogson.title = '任务信息'    //设置弹窗标题
      dialogson.baseForm = this.item.executing      //将点击信息返回给弹窗表单
      setTimeout(() => {
        dialogson.$refs.dialog.show = this.item.executing.taskType
      }, 100)
    },
    //任务队列的信息弹窗
    message(id) {
      let dialogson = this.$parent.$parent.$refs.dialog
      // console.log('--------message',this.$parent.$parent.$refs.dialog)
      // console.log('--------message',this.item.list1)
      // console.log('--------message id',id)
      this.item.list1.forEach(ele => {
        if (ele.__ob__.dep.id == id) {
          dialogson.dialogVisible = true  //打开弹窗
          dialogson.message = true        //判断是否为查看信息
          dialogson.title = '任务信息'    //设置弹窗标题
          dialogson.baseForm = ele        //将点击信息返回给弹窗表单
          dialogson.$refs.dialog.show = ele.taskType
        }
      });
    },
    zoom(calcScale, scale, translateX, translateY) {
      this.$nextTick(() => {
        // console.log('zooma1-----------',this.$refs.Aerial.getBBox())
        let rect = this.$refs.Aerial.getBBox();
        let tx = (rect.x + rect.width / 2) * calcScale - (rect.x + rect.width / 2) * scale;
        let ty = (rect.y + rect.height / 2) * calcScale - (rect.y + rect.height / 2) * scale;
        let transform = "matrix(" + calcScale + ", 0, 0, " + calcScale + ", " + (translateX - tx) + ", " + (translateY - ty) + ")";

        this.position = transform
      },0);
      // console.log('position-----------',this.position)
      return this.position
    }
  },
}
</script>

<style lang="less" scoped>
.card {
    width: 100%;
    height: 100%;
    margin-bottom: 20px;
    border: 1px solid #004f8a;
    background: #01143a;
    color: #fff;
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    .right {
        width: 70%;
        padding: 5px;

        .top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            .top-left{
                span{
                    margin-left: 8px;
                }
            }
            .top-right {
                display: flex;
                align-items: center;
                span {
                    margin-right: 10px;
                    cursor: pointer;
                    &:first-child{
                        margin-right: 0px;
                    }
                }
            }
        }

        .mid {
            border-bottom: 1px solid #004f8a;
        }

        .bottom {
            h3 {
                // font-weight: 500;
                margin: 10px 0;
            }

            .time {
                margin-right: 40px;
                display: inline-flex;
                font-size: 12px;
            }
        }
    }

    .left {
        width: 30%;
        background: #021133;
        padding: 5px;

        .left-top {
            background: #010b21;

            h3 {
                color: #02A7F0;
                font-size: 14px;
            }
        }

        .left-bottom {
            height: 120px;
            margin: 5px;
            button{
                cursor: pointer;
            }
        }
    }
}
.draggable-list {
    height: 90%;
    overflow: auto;
}
.list-item {
    height: 20px;
    line-height: 20px;
    font-size: 13px;
    display: flex;
    justify-content: space-between;

    button {
        background: transparent !important;
        border: none;
        color: rgba(255, 255, 255, 0.541);
    }
}
.ing {
    color: #fff;
    font-size: 14px;
}
.deng{
    width: 18px;
    height: 18px;
    background-color: white;
    border-radius: 50%;
    display: inline-block;
    margin-right: 3px;
}
@keyframes deng {
    0% {
      background-color: white;
    }

    100% {
      background-color: rgb(79, 156, 79);
    }

  }
  .deng{
    animation: deng .8s  infinite;
  }
</style>
<style lang="less">

.myBox{
    background-color: rgba(9, 22, 55, .86) !important;
    border-color: #006cd4 !important;
    color: #fff !important;
    .el-message-box__title{
        color: #fff;
    }
    .el-message-box__message{
        color: #fff;
    }
}
</style>