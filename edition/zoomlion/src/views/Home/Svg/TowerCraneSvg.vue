<template>
    <div class="card">
        <div class="right">
            <div class="top">
                <div class="top-left">
                    <input type="checkbox" value="false"><span style="color:#999">{{ name }}</span>
                </div>
                <div class="top-right">
                    <div class="deng"></div>
                    <span style="color:#999">设备正常</span>
                    <a @click="openTask">
                        <span v-show="this.task == 0" style="color:green" class="el-icon-video-play">发布任务</span>
                        <span v-show="this.task == 1" style="color:red" class="el-icon-video-pause">停止任务</span>
                    </a>
                    <a @click="openStop">
                        <span v-show="this.stop == 1" style="color:green" class="el-icon-video-play">开始任务</span>
                        <span v-show="this.stop == 0" style="color:red" class="el-icon-video-pause">紧急停止</span>
                    </a>

                </div>
            </div>
            <div class="mid">
                <svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"
                    preserveAspectRatio="none" x="0px" y="0px" viewBox="0 0 500 100" >
                    <defs>
                        <g id="TowerCrane_G_10" >
                            <path class="path-tower"
                                d="M34.81.25H1.76A1.52,1.52,0,0,0,.25,1.76V9a1.52,1.52,0,0,0,1.51,1.51H7.09V33H3.59v3h17.5V33H17.53V10.51H30.59V21.14A1.5,1.5,0,0,0,32,22.64h.08a.56.56,0,0,1,.52.59.6.6,0,0,1-.27.62c-.25.14-.74.09-1.39-.44L29,25.76A4.85,4.85,0,0,0,32,27a3.55,3.55,0,0,0,3.55-4,3.53,3.53,0,0,0-2-2.95v-9.5h1.2A1.51,1.51,0,0,0,36.31,9V1.76A1.49,1.49,0,0,0,34.81.25ZM32.08,22.64a1.84,1.84,0,0,0,.53-.09A1.29,1.29,0,0,1,32.08,22.64Zm1.13-.49a1.67,1.67,0,0,0,.24-.35A1.36,1.36,0,0,1,33.21,22.15ZM33.3,6.44,29.81,3.27H33.3V6.44ZM14.51,24.52l-3.42-2.91,3.42-2.94v5.85Zm-4.41.21,3.2,2.72L10.1,30.2Zm0-6.25V13l3.2,2.72Zm-1.51-11H6.74L10.51,4l3.81,3.46Zm5.57-4.22h8.39L18.38,7.09Zm12,.76L30,7.49H22.4ZM6.88,3.27,3.26,6.59V3.27ZM11.47,33l3-2.63V33Zm3-20.18L11.8,10.51h2.71Z" />
                        </g>

                        <path  
                                id="TowerCrane_Path_1" 
                                stroke="#999999" 
                                stroke-width="0.5" 
                                stroke-linejoin="round"
                                stroke-linecap="round" fill="none" d="
                  M 39.7 70.8
                  L 39.7 28.3 458.8 28.3 458.65 71.1 39.7 70.8 Z" />
                  
                    </defs>

                    <!-- <g transform="matrix(1,0,0,1,-83,0)">
                  <path fill="#FFCC00" stroke="none" d="
                      M 105.65 65.3
                      Q 103.45 67.7 103.45 71.05 103.45 74.4 105.65 76.7 107.8 79.1 110.9 79.1
                      L 136.15 79.1
                      Q 139.25 79.1 141.45 76.7 143.65 74.4 143.65 71.05 143.65 67.7 141.45 65.3 139.25 63 136.15 63
                      L 110.9 63
                      Q 107.8 63 105.65 65.3 Z" />
                  <g transform="matrix(1, 0, 0, 1, 110, 73) ">
                      <text writing-mode="lr">
                          <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                              fill="#000000" xml:space="preserve">等待任务</tspan>
                      </text>
                  </g>
              </g>
      
              <g transform="matrix(1,0,0,1,40,0)" >
                  <path fill="#009966" stroke="none" d="
                      M 187 71.05
                      Q 187 74.4 189.2 76.7 191.35 79.1 194.4 79.1
                      L 219.7 79.1
                      Q 222.8 79.1 225 76.7 227.15 74.4 227.15 71.05 227.15 67.7 225 65.3 222.8 63 219.7 63
                      L 194.4 63
                      Q 191.35 63 189.2 65.3 187 67.7 187 71.05 Z" />
                  <g transform="matrix(1, 0, 0, 1, 197,73) ">
                      <text writing-mode="lr">
                          <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5" fill="#FFFFFF" xml:space="preserve">扫描中</tspan>
                      </text>
                  </g>
              </g>
      
              <g>
                  <path fill="#FFCC00" stroke="none" d="
                      M 439.65 76.7
                      Q 441.8 79.1 444.9 79.1
                      L 470.2 79.1
                      Q 473.3 79.1 475.45 76.7 477.65 74.4 477.65 71.05 477.65 67.7 475.45 65.3 473.3 63 470.2 63
                      L 444.9 63
                      Q 441.8 63 439.65 65.3 437.45 67.7 437.45 71.05 437.45 74.4 439.65 76.7 Z" />
                  <g transform="matrix(1, 0, 0, 1, 450,73) ">
                      <text writing-mode="lr">
                          <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                              fill="#000000" xml:space="preserve">结束</tspan>
                      </text>
                  </g>
              </g> -->

                    <g transform="matrix( 1, 0, 0, 1, 0,0) " >
                        <use xlink:href="#TowerCrane_Path_1" />
                    </g>
                    <!-- matrix(1.5,0,0,1.5,-145,-35) -->
                    <g ref="Tower" :transform="this.item.executing.now == 0 ? zoom(1.5,1,-85,0) : matrix(1,1,-85,0)">
                        <path :fill="(stage() > 30 ? '#666' : '#ffcc00')" stroke="none" d="
                      M 105.65 65.3
                      Q 103.45 67.7 103.45 71.05 103.45 74.4 105.65 76.7 107.8 79.1 110.9 79.1
                      L 136.15 79.1
                      Q 139.25 79.1 141.45 76.7 143.65 74.4 143.65 71.05 143.65 67.7 141.45 65.3 139.25 63 136.15 63
                      L 110.9 63
                      Q 107.8 63 105.65 65.3 Z" />
                        <g transform="matrix(1, 0, 0, 1, 110, 73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#000000" xml:space="preserve">等待任务</tspan>
                            </text>
                        </g>
                    </g>
                    <!-- matrix(1.5,0,0,1.5,-,-35) -->
                    <g :transform="this.item.executing.now == 1 ? zoom(1.5,1,0,0) : ''">
                        <path :fill="(stage() > 115 ? '#666' : '#006cd4')" stroke="none" d="
                      M 105.65 65.3
                      Q 103.45 67.7 103.45 71.05 103.45 74.4 105.65 76.7 107.8 79.1 110.9 79.1
                      L 136.15 79.1
                      Q 139.25 79.1 141.45 76.7 143.65 74.4 143.65 71.05 143.65 67.7 141.45 65.3 139.25 63 136.15 63
                      L 110.9 63
                      Q 107.8 63 105.65 65.3 Z" />
                        <g transform="matrix(1, 0, 0, 1, 108,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#FFFFFF" xml:space="preserve">前往供应点</tspan>
                            </text>
                        </g>
                    </g>
                    <!-- matrix(1.5,0,0,1.5,-105,-35) -->
                    <g :transform="this.item.executing.now == 2 ? zoom(1.5,1,-40,0) : ''">
                        <path :fill="(stage() > 200 ? '#666' : '#009966')" stroke="none" d="
                      M 187 71.05
                      Q 187 74.4 189.2 76.7 191.35 79.1 194.4 79.1
                      L 219.7 79.1
                      Q 222.8 79.1 225 76.7 227.15 74.4 227.15 71.05 227.15 67.7 225 65.3 222.8 63 219.7 63
                      L 194.4 63
                      Q 191.35 63 189.2 65.3 187 67.7 187 71.05 Z" />
                        <g transform="matrix(1, 0, 0, 1, 194,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#FFFFFF" xml:space="preserve">挂钩等待</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 3 ? zoom(1.5,1,-85,0) : ''">
                        <path :fill="(stage() > 280 ? '#666' : '#006cd4')" stroke="none" d="
                      M 272.7 76.7
                      Q 274.85 79.1 277.95 79.1
                      L 303.25 79.1
                      Q 306.3 79.1 308.5 76.7 310.65 74.4 310.65 71.05 310.65 67.7 308.5 65.3 306.3 63 303.25 63
                      L 277.95 63
                      Q 274.85 63 272.7 65.3 270.5 67.7 270.5 71.05 270.5 74.4 272.7 76.7 Z" />
                        <g transform="matrix(1, 0, 0, 1, 275,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#FFFFFF" xml:space="preserve">前往安装点</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 4 ? zoom(1.5,1,-128,0) : ''">
                        <path :fill="(stage() > 365 ? '#666' : '#009966')" stroke="none" d="
                      M 356.2 76.7
                      Q 358.3 79.1 361.4 79.1
                      L 386.7 79.1
                      Q 389.8 79.1 392 76.7 394.15 74.4 394.15 71.05 394.15 67.7 392 65.3 389.8 63 386.7 63
                      L 361.4 63
                      Q 358.3 63 356.2 65.3 354 67.7 354 71.05 354 74.4 356.2 76.7 Z" />
                        <g transform="matrix(1, 0, 0, 1, 361,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#FFFFFF" xml:space="preserve">卸钩等待</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 5 ? zoom(1.5,1,-165,0) : ''">
                        <path :fill="(stage() > 450 ? '#666' : '#ffcc00')" stroke="none" d="
                      M 439.65 76.7
                      Q 441.8 79.1 444.9 79.1
                      L 470.2 79.1
                      Q 473.3 79.1 475.45 76.7 477.65 74.4 477.65 71.05 477.65 67.7 475.45 65.3 473.3 63 470.2 63
                      L 444.9 63
                      Q 441.8 63 439.65 65.3 437.45 67.7 437.45 71.05 437.45 74.4 439.65 76.7 Z" />
                        <g transform="matrix(1, 0, 0, 1, 442,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#000000" xml:space="preserve">返回安全点</tspan>
                            </text>
                        </g>
                    </g>

                    <g class="tower" @click="messageTask" :transform="matrix(0.5, 0.5, stage(), positionY)">
                        <use xlink:href="#TowerCrane_G_10" />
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
                <h3>正在执行 <span class="ing" @click="messageTask">{{ this.executing() }}</span></h3>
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
import $ from 'jquery';
// import 'bootstrap/dist/css/bootstrap.min.css'
// import 'bootstrap/dist/js/bootstrap.min.js'
export default {
    props: {
        name: {
            type: String,
        },
        type: {
            type: String,
        },
        item: {
            type: Object,
        }
    },
    components: {
    draggable,
},
    data() {
        return {
            position:'',
            task: 0,  //用于判断发布任务与停止任务的显示
            stop: 0,  //用于判断紧急停止与开始任务的显示
            baseForm:{},
            //   list1:[],
            positionX: [30, 115, 200, 280, 365, 450],  //svg图对应的阶段的X轴坐标
            positionY: 38                         //svg图对应的阶段的Y轴坐标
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
                this.$emit('retlist', this.baseForm)
                console.log('-------remove',this.item.list1[0].__ob__.dep.id)
                this.$message({
                    type: 'success',
                    message: '取消任务成功!',
                });
            })
        },
        //拖拽事件完成时的弹窗事件
        add(val) {
            let isIndex = val.item._underlying_vm_.__ob__.dep.id   //获取拖拽元素的参数的id
            let type = val.item._underlying_vm_.taskType           //获取拖拽元素的类型
            let base = val.item._underlying_vm_                    //获取拖拽元素的参数
            this.baseForm = base                    //获取拖拽元素的参数
            //先将任务队列中新增的元素删除(因拖拽组件的add是强制执行，所以在拖拽事件完成时先进行删除在判断是否添加)
            this.item.list1 = this.item.list1.filter(item => item.__ob__.dep.id != isIndex)
            //通知父组件执行relist函数，让临时任务进行添加数据
            this.$emit('retlist', base)
            //   console.log('----------type',type)
            //进行判断任务类型是否相对应
            if (type == 2 || type == 5) {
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
                    this.item.list1.push(base)  //确定按钮事件，任务队列的数据添加
                    this.$emit('remove', isIndex) //删除临时任务相对应的数据   
                    this.$message({
                        type: 'success',
                        message: '分配任务成功!',
                    });
                })
            } else if (type == 3) {
                this.$confirm("'超重机吊装'类型任务不能分配给'无人塔机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 4) {
                this.$confirm("'挖机挖沟'类型任务不能分配给'无人塔机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 6) {
                this.$confirm("'泵车泵送'类型任务不能分配给'无人塔机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 7) {
                this.$confirm("'搅拌车对接'类型任务不能分配给'无人塔机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 8) {
                this.$confirm("'高机玻璃安装'类型任务不能分配给'无人塔机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 9) {
                this.$confirm("'挖机倒运'类型任务不能分配给'无人塔机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 10) {
                this.$confirm("'挖机刷坡'类型任务不能分配给'无人塔机'", '任务分配错误', {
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
        matrix(Sacle1, Sacle2, translateX, translateY) {
            // console.log('----------now',this.item.executing.now)
            // console.log('----------X',`matrix(${Sacle1},0,0,${Sacle2},${translateX},${translateY})`)
            return `matrix(${Sacle1},0,0,${Sacle2},${translateX},${translateY})`
        },
        /**
         * 1、获取设备的当前阶段，
         * 2、进行判断当前阶段的value值
         * 3、赋值当前阶段所对应的positionX的坐标
         * 4、return positionX对应的下标
         */
        stage() {
            return this.positionX[this.item.executing.now]
        },
        // big(){},
        //正在执行任务的数据回显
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
                // console.log('zooma1-----------', this.$refs.Tower.getBBox())
                let rect = this.$refs.Tower.getBBox();
                let tx = (rect.x + rect.width / 2) * calcScale - (rect.x + rect.width / 2) * scale;
                let ty = (rect.y + rect.height / 2) * calcScale - (rect.y + rect.height / 2) * scale;
                let transform = "matrix(" + calcScale + ", 0, 0, " + calcScale + ", " + (translateX - tx) + ", " + (translateY - ty) + ")";

                this.position = transform
            });
            // console.log('position-----------', this.position)
            return this.position
        }
    },
    mounted(){
        // $('[data-toggle="popover"]').popover();   
    }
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
    font-weight: 300;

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
                font-weight: 500;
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
    font-weight: 300;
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
.myBox {
    background-color: rgba(9, 22, 55, .86) !important;
    border-color: #006cd4 !important;
    color: #fff !important;

    .el-message-box__title {
        color: #fff;
    }

    .el-message-box__message {
        color: #fff;
    }
}

.path-tower {
    fill: #aace39;
    stroke: #fff;
    stroke-miterlimit: 10;
    stroke-width: 0.5px;
}

</style>