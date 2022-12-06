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
                    preserveAspectRatio="none" x="0px" y="0px" viewBox="0 0 500 100">
                    <defs>
                        <g id="PumpTruck_G_8">
                            <path class="path-pumptruck"
                                d="M37.64,20.38a1.62,1.62,0,0,0-.14-.92c-.92-2.33-1.85-4.65-2.75-7a.9.9,0,0,0-1-.71c-1.67,0-3.34,0-5,0-.44,0-.56.14-.55.6q0,6.56,0,13.1c0,.29,0,.63.37.55s.8.29.89-.41a3.49,3.49,0,0,1,7-.28c.14.74.14.74.85.66a2.43,2.43,0,0,0,.21-1.22c0-1.27,0-2.53,0-3.79C37.47,20.76,37.38,20.51,37.64,20.38Zm-6.59-1.46c0,.08-.07.08-.1,0s-.43,0-.54-.22a.21.21,0,0,1-.18-.23c0-1.4,0-2.81,0-4.22,0-.22.13-.16.25-.12.92,0,1.85,0,2.78,0a.6.6,0,0,1,.66.47c.47,1.25,1,2.5,1.45,3.75.22.58.22.57-.34.58Z" />
                            <path class="path-pumptruck"
                                d="M4.09,29.41a2.64,2.64,0,0,0,2.55-2.82,2.67,2.67,0,0,0-2.56-2.77A2.73,2.73,0,0,0,1.45,26.6,2.7,2.7,0,0,0,4.09,29.41Zm0-1.64a1.15,1.15,0,0,1,0-2.3A1.09,1.09,0,0,1,5.12,26.6,1.08,1.08,0,0,1,4.06,27.77Z" />
                            <path class="path-pumptruck"
                                d="M9,26.65a2.65,2.65,0,0,0,2.6,2.78,2.8,2.8,0,0,0,0-5.59A2.67,2.67,0,0,0,9,26.65Zm2.59-1.16a1.09,1.09,0,0,1,1.06,1.18,1.1,1.1,0,0,1-1.06,1.13,1.16,1.16,0,0,1,0-2.31Z" />
                            <path class="path-pumptruck"
                                d="M35.52,26.05a2.6,2.6,0,1,0-2.63,2.75A2.66,2.66,0,0,0,35.52,26.05Zm-3.65,0a1.09,1.09,0,0,1,1-1.16,1.15,1.15,0,0,1,0,2.3A1.07,1.07,0,0,1,31.87,26Z" />
                            <path class="path-pumptruck"
                                d="M37.64,20.38c-.26.13-.17.38-.17.59,0,1.26,0,2.52,0,3.79A2.43,2.43,0,0,1,37.26,26c.35.05.4-.21.4-.49C37.65,23.79,37.64,22.08,37.64,20.38Z" />
                            <path class="path-pumptruck"
                                d="M30.41,18.7c0-1.32,0-2.64,0-4a6,6,0,0,1,0-.61c-.12,0-.25-.1-.25.12,0,1.41,0,2.82,0,4.22A.21.21,0,0,0,30.41,18.7Z" />
                            <path class="path-pumptruck" d="M31.05,18.92H31C31,19,31,19,31.05,18.92Z" />
                            <rect class="path-pumptruck" x="0.32" y="18.79" width="26.8" height="1.64"
                                transform="translate(27.45 39.22) rotate(180)" />
                            <rect class="path-pumptruck" x="0.25" y="15.71" width="26.95" height="2.12"
                                transform="translate(27.45 33.54) rotate(180)" />
                            <polygon class="path-pumptruck"
                                points="0.54 17.85 27.12 13.17 26.91 11.07 0.33 15.75 0.54 17.85" />
                            <polygon class="path-pumptruck"
                                points="0.66 8.3 27.2 13.35 27.42 11.26 0.89 6.21 0.66 8.3" />
                            <polygon class="path-pumptruck"
                                points="1.26 8.47 27.68 2.39 27.41 0.3 0.99 6.38 1.26 8.47" />
                            <polygon class="path-pumptruck"
                                points="26.74 1.8 37.8 2.23 37.82 1.35 26.76 0.93 26.74 1.8" />
                            <path class="path-pumptruck"
                                d="M27.18,21.59v4.49H14.6a3,3,0,0,0-6,0H7a3,3,0,0,0-6,0H.38V21.59Z" />
                        </g>

                        <path id="PumpTruck_Path_1" stroke="#999999" stroke-width="0.5" stroke-linejoin="round"
                            stroke-linecap="round" fill="none" d="
      M 39.7 70.8
      L 39.7 28.3 458.8 28.3 458.65 71.1 39.7 70.8 Z" />
                    </defs>

                    <g transform="matrix( 1, 0, 0, 1, 0,0) ">
                        <use xlink:href="#PumpTruck_Path_1" />
                    </g>

                    <g ref="Pump" :transform="this.item.executing.now == 0 ? zoom(1.5,1,-53,0) : matrix(1,1,-53,0)">
                        <path :fill="(stage() > 30 ? '#666' : '#ffcc00')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                        <g transform="matrix(1, 0, 0, 1, 80,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#000000" xml:space="preserve">等待任务</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 1 ? zoom(1.5,1,31,0) : matrix(1, 1, 31, 0)">
                        <path :fill="(stage() > 114 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                        <g transform="matrix(1, 0, 0, 1, 86, 73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#FFFFFF" xml:space="preserve">行驶</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 2 ? zoom(1.5,1,116,0) : matrix(1, 1, 116, 0)">
                        <path :fill="(stage() > 198 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                        <g transform="matrix(1, 0, 0, 1, 86,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#FFFFFF" xml:space="preserve">展臂</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 3 ? zoom(1.5,1,199,0) : matrix(1, 1, 199, 0)">
                        <path :fill="(stage() > 280 ? '#666' : '#AACE39')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                        <g transform="matrix(1, 0, 0, 1, 80,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#000000" xml:space="preserve">泵送对接</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 4 ? zoom(1.5,1,282,0) : matrix(1, 1, 282, 0)">
                        <path :fill="(stage() > 364 ? '#666' : '#AACE39')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                        <g transform="matrix(1, 0, 0, 1, 86,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#000000" xml:space="preserve">泵送</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="this.item.executing.now == 5 ? zoom(1.5,1,367,0) : matrix(1, 1, 367, 0)">
                        <path :fill="(stage() > 449 ? '#666' : '#009966')" stroke="none" d="
                      M 110.5 65.35
                      Q 108.3 63.05 105.2 63.05
                      L 79.9 63.05
                      Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                      L 105.2 79.15
                      Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                        <g transform="matrix(1, 0, 0, 1, 86,73) ">
                            <text writing-mode="lr">
                                <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold"
                                    font-size="6.5" fill="#FFFFFF" xml:space="preserve">收臂</tspan>
                            </text>
                        </g>
                    </g>

                    <g :transform="matrix(0.5, 0.5, this.stage(), positionY)">
                        <use @click="messageTask" xlink:href="#PumpTruck_G_8" />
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
export default {
    props: {
        name: {
            type: String,
        },
        type: {
            type: String,
        },
        item: {
            type: Object
        }
    },
    components: {
        draggable
    },
    data() {
        return {
            position:'',
            task: 0,  //用于判断发布任务与停止任务的显示
            stop: 0,  //用于判断紧急停止与开始任务的显示
            baseForm:{},
            //   list1:[],
            positionX: [30, 114, 198, 280, 364, 449],  //svg图对应的阶段的X轴坐标
            positionY: 40                         //svg图对应的阶段的Y轴坐标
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
            let type = val.item._underlying_vm_.taskType          //获取拖拽元素的类型
            let base = val.item._underlying_vm_                   //获取拖拽元素的参数
            this.baseForm = base
            //先将任务队列中新增的元素删除(因拖拽组件的add是强制执行，所以在拖拽事件完成时先进行删除在判断是否添加)
            this.item.list1 = this.item.list1.filter(item => item.__ob__.dep.id != isIndex)
            //通知父组件执行relist函数，让临时任务进行添加数据
            this.$emit('retlist', base)
            // console.log('----------type',type)
            //进行判断任务类型是否相对应
            if (type == 6) {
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
                    this.$emit('remove', isIndex)    //删除临时任务相对应的数据
                    this.$message({
                        type: 'success',
                        message: '分配任务成功!',
                    });
                })
            } else if (type == 2) {
                this.$confirm("'塔机吊装'类型任务不能分配给'无人泵车'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 3) {
                this.$confirm("'超重机吊装'类型任务不能分配给'无人泵车'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 4) {
                this.$confirm("'挖机挖沟'类型任务不能分配给'无人泵车'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 5) {
                this.$confirm("'场地扫描'类型任务不能分配给'无人泵车'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 7) {
                this.$confirm("'搅拌车对接'类型任务不能分配给'无人泵车'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 8) {
                this.$confirm("'高机玻璃安装'类型任务不能分配给'无人泵车'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 9) {
                this.$confirm("'挖机倒运'类型任务不能分配给'无人泵车'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 10) {
                this.$confirm("'挖机刷坡'类型任务不能分配给'无人泵车'", '任务分配错误', {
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
                // console.log('zooma1-----------',this.$refs.Excava.getBBox())
                let rect = this.$refs.Pump.getBBox();
                let tx = (rect.x + rect.width / 2) * calcScale - (rect.x + rect.width / 2) * scale;
                let ty = (rect.y + rect.height / 2) * calcScale - (rect.y + rect.height / 2) * scale;
                let transform = "matrix(" + calcScale + ", 0, 0, " + calcScale + ", " + (translateX - tx) + ", " + (translateY - ty) + ")";

                this.position = transform
            }, 0);
            // console.log('position-----------',this.position)
            return this.position
        }
    },
    mounted(){
        this.stage()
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

.path-pumptruck {
    fill: #aace39;
    stroke: #fff;
    stroke-miterlimit: 10;
    stroke-width: 0.5px;
}
</style>
