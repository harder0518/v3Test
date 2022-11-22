<template>
<div class="content">
    <div>
        <el-form :model="baseForm" :rules="rules" ref="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备名称" prop="name">
                <el-input v-model="baseForm.name"></el-input>
            </el-form-item>
            <el-form-item label="设备类型" prop="type">
                <el-select v-model="baseForm.type" placeholder="请选择" @change="filter">
                    <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
        </el-form>
    </div>
    <!-- 内容区域 -->
    <div v-show="this.show == ''">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm" key="">
            <el-form-item label="当前任务" prop="task" >
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 无人塔机 -->
    <div v-show="this.show == '无人塔机'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in CraneWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
            <el-form-item label="吊钩位置" prop="hookAddress">
                <el-input v-model="baseForm.X2" type="number" @input="X2input">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="baseForm.Y2" type="number" @input="Y2input">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="baseForm.Z2" type="number" @input="Z2input">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
            <el-form-item label="回位点" prop="resetAddress">
                <el-input v-model="baseForm.X3" type="number" @input="X3input">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="baseForm.Y3" type="number" @input="Y3input">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="baseForm.Z3" type="number" @input="Z3input">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="设备参数" prop="params">
                <el-input type="number" v-model="baseForm.turn" >
                    <template slot="prepend">回转角度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.luff">
                    <template slot="prepend">变幅距离</template>
                </el-input>
                <el-input type="number" v-model="baseForm.winch">
                    <template slot="prepend">卷扬高度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.towerType">
                    <template slot="prepend">塔基类型</template> <!-- 设置选择框-->
                </el-input>
                <el-input type="number" v-model="baseForm.arm">
                    <template slot="prepend">臂长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.height">
                    <template slot="prepend">高度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.vertical">
                    <template slot="prepend">水平垂直同步因子</template>
                </el-input>
                <el-input type="number" v-model="baseForm.leve">
                    <template slot="prepend">水平面径回转同步因子</template>
                </el-input>
                <el-input type="number" v-model="baseForm.turnSpeed">
                    <template slot="prepend">回转速率</template>
                </el-input>
                <el-input type="number" v-model="baseForm.promoteSpeed">
                    <template slot="prepend">提升速率</template>
                </el-input>
                <el-input type="number" v-model="baseForm.safe">
                    <template slot="prepend">安全距离</template>
                </el-input>
                <el-input type="number" v-model="baseForm.power">
                    <template slot="prepend">倍率</template>
                </el-input>
                <el-input type="number" v-model="baseForm.priority">
                    <template slot="prepend">通行优先级</template>
                </el-input>
                <el-input type="number" v-model="baseForm.down">
                    <template slot="prepend">停机时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.free">
                    <template slot="prepend">空闲时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.idlerWait">
                    <template slot="prepend">空载运输前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.idler">
                    <template slot="prepend">空载运输时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.loadWait">
                    <template slot="prepend">装载前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.load">
                    <template slot="prepend">装载时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.loadAfterWait">
                    <template slot="prepend">装载后运输前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.loadAfter">
                    <template slot="prepend">装载后运输时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.installWait">
                    <template slot="prepend">安装前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.uninstall">
                    <template slot="prepend">卸载时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.turnWait">
                    <template slot="prepend">回位前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.turnTime">
                    <template slot="prepend">回位时长</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 无人汽车起重机 -->
    <div v-show="this.show =='无人汽车起重机'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in CraneWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
            <el-form-item label="吊钩位置" prop="hookAddress">
                <el-input v-model="baseForm.X2" type="number" @input="X2input">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="baseForm.Y2" type="number" @input="Z2input">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="baseForm.Z2" type="number" @input="Y2input">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
            <el-form-item label="回位点" prop="resetAddress">
                <el-input v-model="baseForm.X3" type="number" @input="X3input">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="baseForm.Y3" type="number" @input="Y3input">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="baseForm.Z3" type="number" @input="Z3input">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="设备参数" prop="params">
                <el-input type="number" v-model="baseForm.turn">
                    <template slot="prepend">回转角度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.luff">
                    <template slot="prepend">变幅距离</template>
                </el-input>
                <el-input type="number" v-model="baseForm.winch">
                    <template slot="prepend">卷扬高度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.arm">
                    <template slot="prepend">臂长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.height">
                    <template slot="prepend">高度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Speed">
                    <template slot="prepend">移动速度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.priority">
                    <template slot="prepend">通行优先权</template>
                </el-input>
                <el-input type="number" v-model="baseForm.down">
                    <template slot="prepend">停机时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.free">
                    <template slot="prepend">空闲时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.idlerWait">
                    <template slot="prepend">空载运输前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.idler">
                    <template slot="prepend">空载运输时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.loadWait">
                    <template slot="prepend">装载前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.load">
                    <template slot="prepend">装载时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.loadAfterWait">
                    <template slot="prepend">装载后运输前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.loadAfter">
                    <template slot="prepend">装载后运输时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.installWait">
                    <template slot="prepend">安装前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.uninstall">
                    <template slot="prepend">卸载时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.turnWait">
                    <template slot="prepend">回位前等待时长</template>
                </el-input>
                <el-input type="number" v-model="baseForm.turnTime">
                    <template slot="prepend">回位时长</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 挂钩机器人 -->
    <div v-show="this.show == '挂钩机器人'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in HookRobotWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input> 
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 卸钩机器人 -->
    <div v-show="this.show == '卸钩机器人'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in HookRobotWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input> 
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 无人泵车 -->
    <div v-show="this.show == '无人泵车'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in PumpTruckWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
            <el-form-item label="臂架末端位置" prop="armAddress">
                <el-input v-model="baseForm.X2" type="number" @input="X2input">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="baseForm.Y2" type="number" @input="Y2input">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="baseForm.Z2" type="number" @input="Z2input">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="设备参数" prop="params">
                <el-input type="number" v-model="baseForm.carFace">
                    <template slot="prepend">车身朝向</template>
                </el-input>
                <el-input type="number" v-model="baseForm.arm1">
                    <template slot="prepend">臂架角度1</template>
                </el-input>
                <el-input type="number" v-model="baseForm.arm2">
                    <template slot="prepend">臂架角度2</template>
                </el-input>
                <el-input type="number" v-model="baseForm.arm3">
                    <template slot="prepend">臂架角度3</template>
                </el-input>
                <el-input type="number" v-model="baseForm.arm4">
                    <template slot="prepend">臂架角度4</template>
                </el-input>
                <el-input type="number" v-model="baseForm.arm5">
                    <template slot="prepend">臂架角度5</template>
                </el-input>
                <el-input type="number" v-model="baseForm.arm6">
                    <template slot="prepend">臂架角度6</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 无人挖机 -->
    <div v-show="this.show == '无人挖机'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in ExcavatorWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="设备参数" prop="params">
                <el-input type="number" v-model="baseForm.turn">
                    <template slot="prepend">回转角度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.armAngle">
                    <template slot="prepend">动臂角度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.rodAngle">
                    <template slot="prepend">抖杆角度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.scraperAngle">
                    <template slot="prepend">铲斗角度</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 无人搅拌车 -->
    <div v-show="this.show =='无人搅拌车'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in MixerTruckWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 高机玻璃安装 -->
    <div v-show="this.show == '玻璃安装高机'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="设备状态" prop="state">
                <el-select v-model="baseForm.state" placeholder="请选择">
                    <el-option v-for="item in AerialWorkStatus" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="当前任务" prop="task">
                <el-input v-model="baseForm.task" @focus="openflag">
                    <el-button slot="append" icon="el-icon-search" @click="openflag"></el-button>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_base">
            <el-form-item label="当前位置" prop="address">
                <el-input v-model="address.X" type="number" @input="Xinput">
                    <template slot="prepend">X</template>
                </el-input>
                <el-input v-model="address.Y" type="number" @input="Yinput">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input v-model="address.Z" type="number" @input="Zinput">
                    <template slot="prepend">Z</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <el-dialog
      width="70%"
      title="选择"
      :visible.sync="flag"
      append-to-body>
      <el-table
      :data="flagData"
      style="width: 100%"
      @select="select" 
      @select-all="selectAll"
      ref="flagData"
      @row-click="checkBox"
      >
      <el-table-column type="selection" width="55">
          </el-table-column>
      <el-table-column
        prop="name"
        label="任务名称"
        width="180">
      </el-table-column>
      <el-table-column
        prop="type"
        label="任务类型"
        width="180">
      </el-table-column>
      <el-table-column
        prop="planStr"
        label="计划开始时间">
      </el-table-column>
      <el-table-column
        prop="planEnd"
        label="计划结束时间">
      </el-table-column>
    </el-table>
    <span slot="footer" class="dialog-footer">
        <el-button type="info" @click="back" icon="el-icon-circle-close">关闭</el-button>
        <el-button type="danger" @click="clearName" icon="el-icon-circle-close">清除</el-button>
        <el-button type="primary" @click="getName" icon="el-icon-search">选择</el-button>
    </span>
    </el-dialog>
</div>
</template>
<script>
export default {
    // 接收父组件的传值
    props: {
        baseForm: {
            type: Object,
        },
        address:{
            type:Object
        },
    },
    data() {
        return {
            // 表单数据
            flagData: [{
                name: '111',
                type:'塔机吊装',
                planStr:'',
                planEnd: ''
                }, {
                name: '222',
                type:'塔机吊装',
                planStr:'',
                planEnd: ''
                },
            ],
            // 用于存储当前任务的名称
            taskName:'',
            // 控制二级表单的展示与隐藏
            flag:false,
            // 根据不同类型控制表单的页面显示
            show: '',
            // 设备类型
            type: [
                {
                    label: '无人塔机',
                    value: '无人塔机',
                },
                {
                    label: '无人汽车起重机',
                    value: '无人汽车起重机',
                },
                {
                    label: '挂钩机器人',
                    value: '挂钩机器人',
                },
                {
                    label: '卸钩机器人',
                    value: '卸钩机器人',
                },
                {
                    label: '无人泵车',
                    value: '无人泵车',
                },
                {
                    label: '无人挖机',
                    value: '无人挖机',
                },
                {
                    label: '无人搅拌车',
                    value: '无人搅拌车',
                },
                {
                    label: '玻璃安装高机',
                    value: '玻璃安装高机',
                },
            ],
            // 塔机类型
            CraneType: [
                {
                    label: 'T型',
                    value: 'T型',
                },
                {
                    label: '动臂',
                    value: '动臂',
                },
            ],
            //  无人塔机 、 无人汽车起重机 -- 设备状态
            CraneWorkStatus: [
                {
                    label: '空闲',
                    value: '空闲',
                },
                {
                    label: '前往放置点规划',
                    value: '前往放置点规划',
                },
                {
                    label: '前往放置点',
                    value: '前往放置点',
                },
                {
                    label: '构建二维码识别',
                    value: '构建二维码识别',
                },
                {
                    label: '装钩调姿等待',
                    value: '装钩调姿等待',
                },
                {
                    label: '装钩等待',
                    value: '装钩等待',
                },
                {
                    label: '前往安装点规划',
                    value: '前往安装点规划',
                },
                {
                    label: '前往安装点',
                    value: '前往安装点',
                },
                {
                    label: '卸钩调姿等待',
                    value: '卸钩调姿等待',
                },
                {
                    label: '装配等待',
                    value: '装配等待',
                },
                {
                    label: '卸钩等待',
                    value: '卸钩等待',
                },
                {
                    label: '前往安全点规划',
                    value: '前往安全点规划',
                },
                {
                    label: '前往安全点',
                    value: '前往安全点',
                },
                {
                    label: '吊钩位置调整规划',
                    value: '吊钩位置调整规划',
                },
                {
                    label: '吊钩位置调整',
                    value: '吊钩位置调整',
                },
                {
                    label: '前往避让点规划',
                    value: '前往避让点规划',
                },
                {
                    label: '前往避让点',
                    value: '前往避让点',
                },
                {
                    label: '避让等待',
                    value: '避让等待',
                },
                {
                    label: '失败',
                    value: '失败',
                },
                {
                    label: '塔基急停',
                    value: '塔基急停',
                },
                {
                    label: '展臂(汽车起重机)',
                    value: '展臂(汽车起重机)',
                },
                {
                    label: '收臂(汽车起重机)',
                    value: '收臂(汽车起重机)',
                },
                {
                    label: '行驶(汽车起重机)',
                    value: '行驶(汽车起重机)',
                },
            ],
            //  挂钩机器人 、 卸钩机器人 -- 设备状态
            HookRobotWorkStatus: [
                {
                    label: '空闲',
                    value: '空闲',
                },
                {
                    label: '安全检查',
                    value: '安全检查',
                },
                {
                    label: '行驶中',
                    value: '行驶中',
                },
                {
                    label: '扫码中',
                    value: '扫码中',
                },
                {
                    label: '挂钩中',
                    value: '挂钩中',
                },
                {
                    label: '卸钩中',
                    value: '卸钩中',
                },
            ],
            //  无人挖机 -- 设备状态
            ExcavatorWorkStatus: [
                {
                    label: '空闲',
                    value: '空闲',
                },
                {
                    label: '行驶',
                    value: '行驶',
                },
                {
                    label: '挖掘',
                    value: '挖掘',
                },
                {
                    label: '回转',
                    value: '回转',
                },
                {
                    label: '卸载',
                    value: '卸载',
                },
            ],
            // 无人泵车 -- 设备状态
            PumpTruckWorkStatus: [
                {
                    label: '空闲',
                    value: '空闲',
                },
                {
                    label: '行驶',
                    value: '行驶',
                },
                {
                    label: '展臂',
                    value: '展臂',
                },
                {
                    label: '收臂',
                    value: '收臂',
                },
                {
                    label: '搅拌车对接',
                    value: '搅拌车对接',
                },
                {
                    label: '泵送',
                    value: '泵送',
                },
            ],
            // 无人搅拌车 -- 设备状态
            MixerTruckWorkStatus: [
                {
                    label: '空闲',
                    value: '空闲',
                },
                {
                    label: '行驶',
                    value: '行驶',
                },
                {
                    label: '搅拌',
                    value: '搅拌',
                },
                {
                    label: '对接泵车',
                    value: '对接泵车',
                },
                {
                    label: '输送泵车',
                    value: '输送泵车',
                },
            ],
            // 玻璃安装高机 --设备状态
            AerialWorkStatus: [
                {
                    label: '空闲',
                    value: '空闲',
                },
                {
                    label: '就绪状态',
                    value: '就绪状态',
                },
                {
                    label: '自动安装开始',
                    value: '自动安装开始',
                },
                {
                    label: '自动安装结束',
                    value: '自动安装结束',
                },
            ],
            // 校验规则
            rules: {
                name: [{ required: true, message: '请输入设备名称', trigger: 'blur' },],
                type: [{ required: true, message: '请选择设备类型', trigger: 'blur' }],
            }
        }
    },
    methods: {
        // 将类型保存下来  用作不同表单页面的判断
        filter(row) {
            //   console.log(row)
            this.show = row
            console.log(this.show)
        },
        // 控制表单坐标不能以零开头
        Xinput(val) { this.address.X = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Yinput(val) { this.address.Y = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Zinput(val) { this.address.Z = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        X2input(val) { this.baseForm.X2 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Y2input(val) { this.baseForm.Y2 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Z2input(val) { this.baseForm.Z2 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        X3input(val) { this.baseForm.X3 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Y3input(val) { this.baseForm.Y3 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        Z3input(val) { this.baseForm.Z3 = val.replace(/\D/g, '').replace(/^0{1,}/g, ''); },
        // 内弹框事件
        openflag(){
            // console.log('----this',this)
            // 关闭外弹窗
            this.$parent.$parent.dialogVisible = false
            // 打开内弹窗
            this.flag = true
        },
        // 实现单选事件
        checkBox(val){
            // console.log('------box',val)
            // 存储选中行的信息
            this.taskName = val
            // 判断是否多选
            if (val) {
                // 清空选项
                this.$refs.flagData.clearSelection();
                // 选中某项
                this.$refs.flagData.toggleRowSelection(val);
                return;
            }
        },  
        // 选项框事件
        select(val) {
            // console.log(val)
            // 存储选中行的信息
            this.taskName = val
            // 判断是否多选
            if (val.length > 1) {
                // 清空选项
                this.$refs.flagData.clearSelection();
                // 选中某项
                this.$refs.flagData.toggleRowSelection(val.pop());
                return;
            }
        },
        // 全选框事件
        selectAll(){
            alert("不可全选")
            // 清空选项
            this.$refs.flagData.clearSelection();
        },  
        // 关闭事件
        back(){
            // 打开外弹窗
            this.$parent.$parent.dialogVisible = true
            // 关闭内弹窗
            this.flag = false
        },
        // 清除事件
        clearName(){
            // 清空选项
            this.$refs.flagData.clearSelection();
            // 将当前任务名称设为空
            this.baseForm.task = ''
            // 打开外弹窗
            this.$parent.$parent.dialogVisible = true
            // 关闭内弹窗
            this.flag = false
        },
        // 选择事件
        getName(){
            // 判断是选项框事件还是点击行事件
            if(this.taskName.length){
                // 将选中的行的名称赋值给当前任务
                this.baseForm.task = this.taskName[0].name
            } else{  this.baseForm.task = this.taskName.name  }
            // 打开外弹窗
            this.$parent.$parent.dialogVisible = true
            // 关闭内弹窗
            this.flag = false
        }
    }
}
</script>
  
<style lang="less" scoped>
  .demo-ruleForm{
            display: flex;
            flex-wrap: wrap;
            .el-form{
            display: flex;
            
        }
        .el-form-item{
            width: 50%;
        }
        .el-select{
            width: 100% !important;
        }
     }
     .form_base{
      //   float: left;
        overflow: hidden;
        .el-input{
            width: 33%;
            float: left;
          //   margin-right: 20px;
        }
        .el-select{
          float: left;
        }
     }
     .form_params{
    .el-input{
        float: left;
        // display: flex;
        width: 31.6%;
        margin-left: 13px;
        margin-top: 10px;
    }
   }
     .el-date-editor.el-input, .el-date-editor.el-input__inner{
      width: 100%;
     }
     ::v-deep .el-form-item__label{
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        text-align: left;
        padding: 0 0 0 5px;
     }
  </style>