export default {
    data(){
        return {
            // 根据不同类型控制表单的页面显示
            show: '',
            //  无人塔机 、 无人汽车起重机 -- 工作状态
            CraneWorkStatus: [
                {
                    label: '空闲',
                    value: 1
                },
                {
                    label: '前往放置点规划',
                    value: 2
                },
                {
                    label: '前往放置点',
                    value: 3
                },
                {
                    label: '构建二维码识别',
                    value: 4
                },
                {
                    label: '装钩调姿等待',
                    value: 5
                },
                {
                    label: '装钩等待',
                    value: 6
                },
                {
                    label: '前往安装点规划',
                    value: 7
                },
                {
                    label: '前往安装点',
                    value: 8
                },
                {
                    label: '卸钩调姿等待',
                    value: 9
                },
                {
                    label: '装配等待',
                    value: 10
                },
                {
                    label: '卸钩等待',
                    value: 11
                },
                {
                    label: '前往安全点规划',
                    value: 12
                },
                {
                    label: '前往安全点',
                    value: 13
                },
                {
                    label: '吊钩位置调整规划',
                    value: 14
                },
                {
                    label: '吊钩位置调整',
                    value: 15
                },
                {
                    label: '前往避让点规划',
                    value: 16
                },
                {
                    label: '前往避让点',
                    value: 17
                },
                {
                    label: '避让等待',
                    value: 18
                },
                {
                    label: '失败',
                    value: 19
                },
                {
                    label: '塔基急停',
                    value: 20
                },
                {
                    label: '展臂(汽车起重机)',
                    value: 21
                },
                {
                    label: '收臂(汽车起重机)',
                    value: 22
                },
                {
                    label: '行驶(汽车起重机)',
                    value: 23
                },
            ],
            //  挂钩机器人 、 卸钩机器人 -- 工作状态
            HookRobotWorkStatus:[
                {
                    label: '空闲',
                    value: 1
                },
                {
                    label: '安全检查',
                    value: 2
                },
                {
                    label: '行驶中',
                    value: 3
                },
                {
                    label: '扫码中',
                    value: 4
                },
                {
                    label: '挂钩中',
                    value: 5
                },
                {
                    label: '卸钩中',
                    value: 6
                },
            ],
            //  无人挖机 -- 工作状态
            ExcavatorWorkStatus:[
                {
                    label: '空闲',
                    value: 1
                },
                {
                    label: '行驶',
                    value: 2
                },
                {
                    label: '挖掘',
                    value: 3
                },
                {
                    label: '回转',
                    value: 4
                },
                {
                    label: '卸载',
                    value: 5
                },
            ],
            // 无人泵车 -- 工作状态
            PumpTruckWorkStatus:[
                {
                    label: '空闲',
                    value: 1
                },
                {
                    label: '行驶',
                    value: 2
                },
                {
                    label: '展臂',
                    value: 3
                },
                {
                    label: '收臂',
                    value: 4
                },
                {
                    label: '搅拌车对接',
                    value: 5
                },
                {
                    label: '泵送',
                    value: 6
                },
            ],
            // 无人搅拌车 -- 工作状态
            MixerTruckWorkStatus:[
                {
                    label: '空闲',
                    value: 1
                },
                {
                    label: '行驶',
                    value: 2
                },
                {
                    label: '搅拌',
                    value: 3
                },
                {
                    label: '对接泵车',
                    value: 4
                },
                {
                    label: '输送泵车',
                    value: 5
                },
            ],
            // 玻璃安装高机 --工作状态
            AerialWorkStatus:[
                {
                    label: '空闲',
                    value: 1
                },
                {
                    label: '就绪状态',
                    value: 2
                },
                {
                    label: '自动安装开始',
                    value: 3
                },
                {
                    label: '自动安装结束',
                    value: 4
                },
            ],
            // 基础的信息
            baseForm: {
                //表单容器-对象
                name: '',
                type: '',
                executece: '',
                state:'',
            },
            // 基础的位置信息
            positionForm: {
                //表单容器-对象
                X1: '',
                Y1: '',
                Z1: '',
                X2: '',
                Y2: '',
                Z2: '',
                X3: '',
                Y3: '',
                Z3: '',
            },
            // 设备类型
            type: [
                {
                    label: '无人塔机',
                    value: 1
                },
                {
                    label: '无人汽车起重机',
                    value: 2
                },
                {
                    label: '挂钩机器人',
                    value: 3
                },
                {
                    label: '卸钩机器人',
                    value: 4
                },
                {
                    label: '无人泵车',
                    value: 5
                },
                {
                    label: '无人挖机',
                    value: 6
                },
                {
                    label: '无人搅拌车',
                    value: 7
                },
                {
                    label: '玻璃安装高机',
                    value: 8
                },
            ], 
            // 塔机类型
            CraneType:[
                {
                    label:'T型',
                    value:1
                },
                {
                    label:'动臂',
                    value:2
                },
            ]
        }
    },
}
