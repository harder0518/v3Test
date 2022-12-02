<template>
    <!-- 主要内容区域 -->
    <div>
        <el-dialog :title="title" :visible.sync="dialogVisible" width="70%" :before-close="clearForm">
            <el-form :model="baseForm" label-width="100px" :rules="rules" ref="baseForm" class="demo-ruleForm">
                <el-form-item label="构件名称" prop="name">
                    <el-input v-model="baseForm.name"></el-input>
                </el-form-item>
                <el-form-item label="构件类型" prop="type">
                    <el-select v-model="baseForm.type" placeholder="请选择">
                        <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="计划安装开始时间" prop="planStart">
                    <el-date-picker v-model="baseForm.planStart" type="datetime" placeholder="选择日期时间"
                        default-time="12:00:00" value-format="yyyy-MM-dd HH:mm:ss">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="计划安装结束时间" prop="planEnd">
                    <el-date-picker v-model="baseForm.planEnd" type="datetime" placeholder="选择日期时间"
                        default-time="12:00:00" value-format="yyyy-MM-dd HH:mm:ss">
                    </el-date-picker>
                </el-form-item>
            </el-form>
            <el-form :model="baseForm" label-width="100px" class="form_base">
                <el-form-item label="初始位置" prop="strAddress">
                    <el-input v-model="positionForm.X" type="number" @input="Xinput">
                        <template slot="prepend">X</template>
                    </el-input>
                    <el-input v-model="positionForm.Y" type="number" @input="Yinput">
                        <template slot="prepend">Y</template>
                    </el-input>
                    <el-input v-model="positionForm.Z" type="number" @input="Zinput">
                        <template slot="prepend">Z</template>
                    </el-input>
                </el-form-item>
                <el-form-item label="目标装在位置" prop="endAddress">
                    <el-input v-model="positionForm.X1" type="number" @input="X1input">
                        <template slot="prepend">X</template>
                    </el-input>
                    <el-input v-model="positionForm.Y1" type="number" @input="Y1input">
                        <template slot="prepend">Y</template>
                    </el-input>
                    <el-input v-model="positionForm.Z1" type="number" @input="Z1input">
                        <template slot="prepend">Z</template>
                    </el-input>
                </el-form-item>
            </el-form>
            <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
                <el-form-item label="目标安装点方向" prop="target">
                    <el-input v-model="baseForm.target" type="number"></el-input>
                </el-form-item>
                <el-form-item label="挡板方向" prop="face">
                    <el-input v-model="baseForm.face" type="number"></el-input>
                </el-form-item>
                <el-form-item label="单元" prop="unit">
                    <el-input v-model="baseForm.unit"></el-input>
                </el-form-item>
                <el-form-item label="楼层" prop="floor">
                    <el-input v-model="baseForm.floor"></el-input>
                </el-form-item>
                <el-form-item label="材料" prop="stuff">
                    <el-input v-model="baseForm.stuff"></el-input>
                </el-form-item>
                <el-form-item label="重量" prop="weight">
                    <el-input v-model="baseForm.weight" type="number"></el-input>
                </el-form-item>
                <el-form-item label="供应区域" prop="feedArea">
                    <el-input v-model="baseForm.feedArea" @focus="openFeed">
                        <el-button slot="append" icon="el-icon-search" @click="openFeed"></el-button>
                    </el-input>
                </el-form-item>
                <el-form-item label="需求区域" prop="needArea">
                    <el-input v-model="baseForm.needArea" @focus="openNeed">
                        <el-button slot="append" icon="el-icon-search" @click="openNeed"></el-button>
                    </el-input>
                </el-form-item>
                <el-form-item label="支撑构件" prop="brace">
                    <el-input v-model="baseForm.brace" @focus="openBrace">
                        <el-button slot="append" icon="el-icon-search" @click="openBrace"></el-button>
                    </el-input>
                </el-form-item>
                <el-form-item label="构件状态" prop="state">
                    <el-select v-model="baseForm.state" placeholder="请选择">
                        <el-option v-for="item in state" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
            </el-form>
            <el-form :model="baseForm" label-width="86px">
                <el-form-item label="描述" prop="account">
                    <el-input v-model="baseForm.account" type="textarea"></el-input>
                </el-form-item>
            </el-form>
            <!-- 弹框底部区域 -->
            <span slot="footer" class="dialog-footer">
                <el-button type="info" @click="clearForm" icon="el-icon-close">关闭</el-button>
                <el-button type="primary" @click="submitForm" icon="el-icon-document-checked">保存</el-button>
            </span>
        </el-dialog>
        <el-dialog width="70%" title="选择" :visible.sync="flag" :before-close="back" append-to-body>
            <el-table :data="flagData" style="width: 100%" @select="select" @select-all="selectAll" ref="flagData"
                @row-click="checkBox">
                <el-table-column type="selection" width="55">
                </el-table-column>
                <el-table-column prop="name" label="设备名称" width="180">
                </el-table-column>
                <el-table-column prop="type" label="设备类型" width="180">
                </el-table-column>
                <el-table-column prop="address" label="当前位置">
                </el-table-column>
            </el-table>
            <span slot="footer" class="dialog-footer">
                <el-button type="info" @click="back" icon="el-icon-circle-close">关闭</el-button>
                <el-button type="danger" @click="clearName" icon="el-icon-circle-close">清除</el-button>
                <el-button type="primary" @click="getName" icon="el-icon-search">选择</el-button>
            </span>
        </el-dialog>
        <el-dialog width="70%" title="选择" :visible.sync="flag1" :before-close="back" append-to-body>
            <el-table :data="flagData1" style="width: 100%" @select="select" @select-all="selectAll" ref="flagData1"
                @row-click="checkBox">
                <el-table-column type="selection" width="55">
                </el-table-column>
                <el-table-column prop="name" label="构件名称" width="180">
                </el-table-column>
                <el-table-column prop="type" label="构件类型" width="100">
                </el-table-column>
                <el-table-column prop="strAddress" label="初始位置" width="300">
                </el-table-column>
                <el-table-column prop="endAddress" label="目标装载位置" width="300">
                </el-table-column>
                <el-table-column prop="weight" label="重量">
                </el-table-column>
            </el-table>
            <span slot="footer" class="dialog-footer">
                <el-button type="info" @click="back" icon="el-icon-circle-close">关闭</el-button>
                <el-button type="danger" @click="clearName" icon="el-icon-circle-close">清除</el-button>
                <el-button type="primary" @click="getName" icon="el-icon-search">选择</el-button>
            </span>
        </el-dialog>
        <el-dialog width="20%" title="选择" :visible.sync="flag2" :before-close="back" append-to-body>
            <el-table :data="flagData2" style="width: 100%" @select="select" @select-all="selectAll" ref="flagData2"
                @row-click="checkBox">
                <el-table-column type="selection" width="55">
                </el-table-column>
                <el-table-column prop="type" label="构件类型" width="180">
                </el-table-column>
            </el-table>
            <span slot="footer" class="dialog-footer">
                <el-button type="info" @click="back" icon="el-icon-circle-close">关闭</el-button>
                <el-button type="primary" @click="getName" icon="el-icon-search">选择</el-button>
            </span>
        </el-dialog>
    </div>

</template>
  
<script>
export default {
    data() {
        return {
            flag: false,  //控制供应区域的弹窗
            flag1: false, //控制需求区域的弹窗
            flag2: false, //控制支撑构件区域的弹窗
            flagData: [
                {
                    name: '1111111',
                    type: '无人挖机',
                    address: 'x:0,y:0,z:0'
                },
                {
                    name: '22222222',
                    type: '无人挖机',
                    address: 'x:0,y:0,z:0'
                },
                {
                    name: '3333333',
                    type: '无人挖机',
                    address: 'x:0,y:0,z:0'
                },
                {
                    name: '4444444',
                    type: '无人挖机',
                    address: 'x:0,y:0,z:0'
                },
            ],
            flagData1: [
                {
                    name: 'qwe',
                    type: '墙板',
                    strAddress: "x:1111,y:11111,z:1111",
                    endAddress: "x:1111,y:11111,z:1111",
                    weight: '0'
                },
                {
                    name: 'aaa',
                    type: '墙板',
                    strAddress: "x:1111,y:11111,z:1111",
                    endAddress: "x:1111,y:11111,z:1111",
                    weight: '0'
                },
                {
                    name: 'sss',
                    type: '墙板',
                    strAddress: "x:1111,y:11111,z:1111",
                    endAddress: "x:1111,y:11111,z:1111",
                    weight: '0'
                },
                {
                    name: 'ddd',
                    type: '墙板',
                    strAddress: "x:1111,y:11111,z:1111",
                    endAddress: "x:1111,y:11111,z:1111",
                    weight: '0'
                },
            ],
            flagData2: [
                {
                    type: '墙板',
                },
                {
                    type: '楼板',
                },
                {
                    type: '窗户',
                },
                {
                    type: '基槽',
                },
                {
                    type: '3D打印构件',
                },
                {
                    type: '柱子',
                },
            ],
            selectName: [],
            dialogVisible: false, //外弹框
            title: '编辑窗口',
            //    表单基本数据
            baseForm: {
                name: '',
                type: '',
                planStart: '',
                planEnd: '',
                target: '',
                face: '',
                unit: '0',
                floor: '0',
                stuff: '0',
                weight: '',
                feedArea: '',
                needArea: '',
                brace: '',
                state: '',
                account: '',
                strAddress: '',
                endAddress: '',
            },
            positionForm: {
                X: '0',
                Y: '0',
                Z: '0',
                X1: '0',
                Z1: '0',
                Y1: '0',
            },
            type: [
                {
                    label: '墙板',
                    value: 1
                },
                {
                    label: '楼板',
                    value: 2
                },
                {
                    label: '窗户',
                    value: 3
                },
                {
                    label: '基槽',
                    value: 4
                },
                {
                    label: '3D打印件',
                    value: 5
                },
                {
                    label: '柱子',
                    value: 6
                },
            ],
            state: [
                {
                    label: '未安装',
                    value: 2
                },
                {
                    label: '吊装中',
                    value: 3
                },
                {
                    label: '吊装完成',
                    value: 4
                },
            ],
            rules: {
                name: [
                    { required: true, message: '请输入构件名称', trigger: 'blur' },
                ],
                type: [
                    { required: true, message: '请选择构件类型', trigger: 'blur' }
                ],
            }
        }
    },
    methods: {
        // 控制表单坐标不能以零开头
        Xinput(val) { this.positionForm.X = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Yinput(val) { this.positionForm.Y = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Zinput(val) { this.positionForm.Z = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        X1input(val) { this.positionForm.X1 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Y1input(val) { this.positionForm.Y1 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Z1input(val) { this.positionForm.Z1 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        /**
         * 添加表单数据
         */
        submitForm() {
            // 处理位置坐标的数据格式
            this.baseForm.strAddress = 'x:' + this.positionForm.X + ',y:' + this.positionForm.Y + ',z:' + this.positionForm.Z
            this.baseForm.endAddress = 'x:' + this.positionForm.X1 + ',y:' + this.positionForm.Y1 + ',z:' + this.positionForm.Z1
            console.log("获取输入的信息", this.baseForm,);
            this.$refs.baseForm.validate((valid) => {
                if (valid) {
                    // 自定义事件,通知父组件Area进行添加表单
                    this.$emit('addList', this.baseForm)
                    // 清空表单数据
                    this.clearForm()
                } else {
                    return false;
                }
            });
        },
        /**
         * 清空表单数据列表
         */
        clearForm() {
            this.dialogVisible = false; //1.关闭弹框
            // 自己手动初始化baseForm,address
            this.baseForm = {
                name: '',
                type: '',
                planStart: '',
                planEnd: '',
                target: '',
                face: '',
                unit: '0',
                floor: '0',
                stuff: '0',
                weight: '',
                feedArea: '',
                needArea: '',
                brace: '',
                state: '',
                account: '',
                strAddress: '',
                endAddress: '',
            };
            this.positionForm = {
                X: '',
                Y: '',
                Z: '',
                X1: '',
                Z1: '',
                Y1: '',
            };
        },
        // 打开供应区域的弹窗事件
        openFeed() {
            // 关闭外弹窗
            this.dialogVisible = false
            // 打开内弹窗
            this.flag = true
        },
        // 打开需求区域的弹窗事件
        openNeed() {
            // 关闭外弹窗
            this.dialogVisible = false
            // 打开内弹窗
            this.flag1 = true
        },
        // 打开支撑构建区域的弹窗事件
        openBrace() {
            // 关闭外弹窗
            this.dialogVisible = false
            // 打开内弹窗
            this.flag2 = true
        },
        // 实现单选事件
        checkBox(val) {
            // console.log('------box',val)
            // 存储选中行的信息
            this.selectName = ''
            this.selectName = val
            // 判断是否多选
            if (val) {
                if (this.flag) {
                    // 清空选项
                    this.$refs.flagData.clearSelection();
                    // 选中某项
                    this.$refs.flagData.toggleRowSelection(val);
                }
                else if (this.flag1) {
                    // 清空选项
                    this.$refs.flagData1.clearSelection();
                    // 选中某项
                    this.$refs.flagData1.toggleRowSelection(val);
                }
                else if (this.flag2) {
                    // 清空选项
                    this.$refs.flagData2.clearSelection();
                    // 选中某项
                    this.$refs.flagData2.toggleRowSelection(val);
                }
                return;
            }
        },
        // 选项框事件
        select(val) {
            // console.log(val)
            // 存储选中行的信息
            this.selectName = ''
            this.selectName = val
            // 判断是否多选
            if (val.length > 1) {
                if (this.flag) {
                    // 清空选项
                    this.$refs.flagData.clearSelection();
                    // 选中某项
                    this.$refs.flagData.toggleRowSelection(val.pop());
                }
                else if (this.flag1) {
                    // 清空选项
                    this.$refs.flagData1.clearSelection();
                    // 选中某项
                    this.$refs.flagData1.toggleRowSelection(val.pop());
                }
                else if (this.flag2) {
                    // 清空选项
                    this.$refs.flagData2.clearSelection();
                    // 选中某项
                    this.$refs.flagData2.toggleRowSelection(val.pop());
                }
                return;
            }
        },
        // 全选框事件
        selectAll() {
            alert("不可全选")
            if (this.flag) {
                // 清空选项
                this.$refs.flagData.clearSelection();
            } else if (this.flag1) {
                // 清空选项
                this.$refs.flagData1.clearSelection();
            } else if (this.flag2) {
                // 清空选项
                this.$refs.flagData2.clearSelection();
            }
        },
        // 关闭事件
        back() {
            if (this.flag) {
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag = false
            }
            else if (this.flag1) {
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag1 = false
            }
            else if (this.flag2) {
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag2 = false
            }
        },
        // 清除事件
        clearName() {
            if (this.flag) {
                this.$refs.flagData.clearSelection();
                // 将当前任务名称设为空
                this.baseForm.feedArea = ''
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag = false
            }
            else if (this.flag1) {
                this.$refs.flagData1.clearSelection();
                // 将当前任务名称设为空
                this.baseForm.needArea = ''
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag1 = false
            }
            else if (this.flag2) {
                this.$refs.flagData2.clearSelection();
                // 将当前任务名称设为空
                this.baseForm.brace = ''
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag2 = false
            }
        },
        // 选择事件
        getName() {
            if (this.flag) {
                // 判断是选项框事件还是点击行事件
                if (this.selectName.length) {
                    // 将选中的行的名称赋值给当前任务
                    this.baseForm.feedArea = this.selectName[0].name
                } else { this.baseForm.feedArea = this.selectName.name }
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag = false
            }
            else if (this.flag1) {
                // 判断是选项框事件还是点击行事件
                console.log('-------selectName')
                if (this.selectName.length) {
                    // 将选中的行的名称赋值给当前任务
                    this.baseForm.needArea = this.selectName[0].name
                } else { this.baseForm.needArea = this.selectName.name }
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag1 = false
            }
            else if (this.flag2) {
                // 判断是选项框事件还是点击行事件
                if (this.selectName.length) {
                    // 将选中的行的名称赋值给当前任务
                    this.baseForm.brace = this.selectName[0].type
                } else { this.baseForm.brace = this.selectName.type }
                // 打开外弹窗
                this.dialogVisible = true
                // 关闭内弹窗
                this.flag2 = false
            }
        }
    }
}
</script>
  
<style lang="less" scoped>
::v-deep .el-dialog>.el-dialog__body {
    height: 50vh;
    overflow: auto;
}

.demo-ruleForm {
    display: flex;
    flex-wrap: wrap;

    .el-form {
        display: flex;

    }

    .el-form-item {
        width: 50%;
    }

    .el-select {
        width: 100% !important;
    }
}

.form_base {
    .el-input {
        float: left;
        // display: flex;
        width: 33%;
        margin-top: 10px;

        ::v-deep .control {
            float: left;
            // display: flex;
            width: 31%;
            margin-right: 21px;
            margin-top: 10px;
        }
    }
}

.el-date-editor.el-input,
.el-date-editor.el-input__inner {
    width: 100%;
}

::v-deep .el-form-item__label {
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