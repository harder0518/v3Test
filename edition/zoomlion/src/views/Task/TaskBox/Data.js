export default {
    data(){
        return {
            show: '',   //根据类型不同显示不同表单页面
            radio:'',   //单选框
            // 表单基本数据
            baseForm: {
                name: '',
                taskType: '',
                executece: '',
                state: '',
                planStart: '',
                planEnd: '',
                actStart: '',
                actEnd: '',
                now: '',
            },
            // 任务类型
            taskType: [
                {
                    label: '请选择..',
                    value: 1
                },
                {
                    label: '塔机吊装',
                    value: 2
                },
                {
                    label: '起重机吊装',
                    value: 3
                },
                {
                    label: '挖机挖沟',
                    value: 4
                },
                {
                    label: '场地扫描',
                    value: 5
                },
                {
                    label: '泵车泵送',
                    value: 6
                },
                {
                    label: '搅拌车对接',
                    value: 7
                },
                {
                    label: '高机玻璃安装',
                    value: 8
                },
                {
                    label: '挖机倒运',
                    value: 9
                },
                {
                    label: '挖机刷坡',
                    value: 10
                },
            ],
            // 任务状态
            taskState: [
                {
                    label: '准备就绪',
                    value: '准备就绪'
                },
                {
                    label: '执行中',
                    value: '执行中'
                },
                {
                    label: '已完成',
                    value: '已完成'
                },
            ],
            // 塔机吊装 -- 当前阶段
            TowerHoistingStage: [
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '任务开始，前往挂载点',
                    value: 2
                },
                {
                    label: '到达挂载点，挂钩开始',
                    value: 3
                },
                {
                    label: '挂钩结束，前往安装点',
                    value: 4
                },
                {
                    label: '到达安装点，卸钩开始',
                    value: 5
                },
                {
                    label: '卸钩结束，前往安全点',
                    value: 6
                },
                {
                    label: '到达安全点，任务完成',
                    value: 7
                },
            ],
            // 起重机吊装 -- 当前阶段
            CraneHoistingStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '无人驾驶前往挂载点',
                    value: 2
                },
                {
                    label: '无人驾驶到位，展开支腿',
                    value: 3
                },
                {
                    label: '开始自动吊装到挂载点',
                    value: 4
                },
                {
                    label: '自动吊装到位挂载点。开始挂钩',
                    value: 5
                },
                {
                    label: '挂钩结束，收起支腿',
                    value: 6
                },
                {
                    label: '恢复无人驾驶姿态',
                    value: 7
                },
                {
                    label: '无人驾驶前往目标点',
                    value: 8
                },
                {
                    label: '无人驾驶到位目标点，展开支腿',
                    value: 9
                },
                {
                    label: '开始自动吊装到目标点',
                    value: 10
                },
                {
                    label: '自动吊装到位目标点，卸钩开始',
                    value: 11
                },
                {
                    label: '卸钩结束，收起支腿',
                    value: 12
                },
            ],
            // 挖机挖沟 -  当前阶段
            ExcavatorExcavationStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '挖沟中',
                    value: 2
                },
                {
                    label: '卸载结束，任务完成',
                    value: 3
                },
            ],
            // 场地扫描 -- 当前阶段
            SiteScanStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '扫描中',
                    value: 2
                },
                {
                    label: '扫描结束',
                    value: 3
                },
            ],
            // 泵车泵送 -- 当前阶段
            PumpTruckPumpingStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '行驶至目标点',
                    value: 2
                },
                {
                    label: '到达目标点，展臂',
                    value: 3
                },
                {
                    label: '展臂完成，等待搅拌车对接',
                    value: 4
                },
                {
                    label: '搅拌车对接完成，开始泵送',
                    value: 5
                },
                {
                    label: '泵送完成，收臂',
                    value: 6
                },
                {
                    label: '收臂完成，任务完成',
                    value: 7
                }
            ],
            // 搅拌车对接 -- 当前阶段
            MixingTruckDockingStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '行驶至泵车位置，开始对接',
                    value: 2
                },
                {
                    label: '对接泵车完成，开始运输',
                    value: 3
                }, {
                    label: '任务完成',
                    value: 4
                },
            ],
            // 高机玻璃安装 -- 当前阶段
            AerialMachineGlassInstallationStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '自动驾驶结束，吸附板材开始',
                    value: 2
                },
                {
                    label: '吸附板材完成，框架寻位开始',
                    value: 3
                }, 
                {
                    label: '框架寻位完成，安装板材开始',
                    value: 4
                },
                {
                    label: '安装板材完成，臂架回位',
                    value: 5
                },
                {
                    label: '任务结束',
                    value: 6
                },
                {
                    label: '收臂完成，任务完成',
                    value: 7
                }
            ],
            // 挖机倒运 -- 当前阶段
            ExcavatorBackhaulStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '倒运中',
                    value: 2
                },
                {
                    label: '卸载结束，任务完成',
                    value: 3
                }
            ],
            // 挖机刷坡 -- 当前阶段
            ExcavatorSlopeBrushingStage:[
                {
                    label: '等待任务',
                    value: 1
                },
                {
                    label: '刷坡中',
                    value: 2
                },
                {
                    label: '卸载结束，任务完成',
                    value: 3
                },
            ],
            // 校验规则
            rules: {
                //校验规则
                name: [
                    { required: true, message: "请输入区域名称", trigger: "blur" },
                    { min: 0, max: 20, message: "长度在 2 到 8 个字符", trigger: "blur" },
                ],
                taskType: [{ required: true, message: "请选择区域类型", trigger: 'blur' }],
                state: [{ required: true, message: "请选择状态类型", trigger: 'blur' }],
            },
        }
    },
    methods:{
        filter(row){
        //   console.log(row)
          this.show = row
          console.log(this.show)
        },
    }
}