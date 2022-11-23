<template>
<div class="content">
    <!-- 主要内容区域 -->
    <div>
        <el-form :model="baseForm" :rules="rules" ref="baseForm" label-width="100px" class="demo-ruleForm">
        <el-form-item label="任务名称" prop="name">
            <el-input v-model="baseForm.name"></el-input>
        </el-form-item>
        <el-form-item label="任务类型" prop="taskType">
            <el-select v-model="baseForm.taskType" placeholder="请选择" @change="filter">
                <el-option v-for="item in taskType" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="执行设备" prop="executece">
            <el-input v-model="baseForm.executece" @focus="openflag">
                <el-button type="primary" slot="append" icon="el-icon-search" @click="openflag"></el-button>
            </el-input>
        </el-form-item>
        <el-form-item label="任务状态" prop="state">
            <el-select v-model="baseForm.state" placeholder="请选择">
                <el-option v-for="item in taskState" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="计划开始时间" prop="planStart">
            <el-date-picker 
            v-model="baseForm.planStart" 
            type="datetime" 
            placeholder="选择日期时间" 
            default-time="12:00:00"
            value-format="yyyy-MM-dd HH:mm:ss"
            >
            </el-date-picker>
        </el-form-item>
        <el-form-item label="计划结束时间" prop="planEnd">
            <el-date-picker 
            v-model="baseForm.planEnd" 
            type="datetime" 
            placeholder="选择日期时间" 
            default-time="12:00:00"
            value-format="yyyy-MM-dd HH:mm:ss"
            >
            </el-date-picker>
        </el-form-item>
        <el-form-item label="实际开始时间" prop="actStart">
            <el-date-picker 
            v-model="baseForm.actStart" 
            type="datetime" 
            placeholder="选择日期时间" 
            default-time="12:00:00"
            value-format="yyyy-MM-dd HH:mm:ss"
            >
            </el-date-picker>
        </el-form-item>
        <el-form-item label="实际结束时间" prop="actEnd">
            <el-date-picker 
            v-model="baseForm.actEnd" 
            type="datetime" 
            placeholder="选择日期时间" 
            default-time="12:00:00"
            value-format="yyyy-MM-dd HH:mm:ss"
            >
            </el-date-picker>
        </el-form-item>
    </el-form>
    </div>
    <!-- 表单页面 -- 塔机吊装 -->
    <div v-show="this.show == 2">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in TowerHoistingStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>堆放点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                    <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">坐标：X</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Y</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Z</template>
                    </el-input>
                    <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.face">
                        <template slot="prepend">朝向角度</template>
                    </el-input>
                <div class="place">
                    <label>安装点</label>
                    <el-radio v-model="baseForm.spot1" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot1" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area1" v-show="this.baseForm.spot1 == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                <el-input type="number" v-model="baseForm.face1">
                    <template slot="prepend">朝向角度</template>
                </el-input>
                <div class="place">
                    <label>安全点</label>
                    <el-radio v-model="baseForm.spot2" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot2" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X2" v-show="this.baseForm.spot2 == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y2" v-show="this.baseForm.spot2 == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z2" v-show="this.baseForm.spot2 == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area2" v-show="this.baseForm.spot2 == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                <el-input type="number" v-model="baseForm.face2">
                    <template slot="prepend">朝向角度</template>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="任务参数" prop="params">
                <el-input v-model="baseForm.member" @focus="openflag1">
                    <el-button type="primary" slot="append" icon="el-icon-search" @click="openflag1"></el-button>
                    <template slot="prepend">构件</template>
                </el-input>
                <el-input type="number" v-model="baseForm.weight">
                    <template slot="prepend">构件重量</template>
                </el-input>
                <el-input v-model="baseForm.memberType" @focus="openflag2">
                    <el-button type="primary" slot="append" icon="el-icon-search" @click="openflag2"></el-button>
                    <template slot="prepend">构件类型</template>
                </el-input>
                <el-input type="number" v-model="baseForm.baffle">
                    <template slot="prepend">挡板方向</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 起重机吊装 -->
    <div v-show="this.show == 3">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>堆放点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                </el-input>
                <el-input type="number" v-model="baseForm.face">
                    <template slot="prepend">朝向角度</template>
                </el-input>
                <div class="place">
                    <label>安装点</label>
                    <el-radio v-model="baseForm.spot1" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot1" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area1" v-show="this.baseForm.spot1 == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                </el-input>
                <el-input type="number" v-model="baseForm.face1">
                    <template slot="prepend">朝向角度</template>
                </el-input>
                <div class="place">
                    <label>安全点</label>
                    <el-radio v-model="baseForm.spot2" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot2" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X2" v-show="this.baseForm.spot2 == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y2" v-show="this.baseForm.spot2 == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z2" v-show="this.baseForm.spot2 == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area2" v-show="this.baseForm.spot2 == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                </el-input>
                <el-input type="number" v-model="baseForm.face2">
                    <template slot="prepend">朝向角度</template>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="任务参数" prop="params">
                <el-input v-model="baseForm.member" @focus="openflag1">
                    <el-button type="primary" slot="append" icon="el-icon-search" @click="openflag1"></el-button>
                    <template slot="prepend">构件</template>
                </el-input>
                <el-input type="number" v-model="baseForm.weight">
                    <template slot="prepend">构件重量</template>
                </el-input>
                <el-input v-model="baseForm.memberType" @focus="openflag2">
                    <el-button type="primary" slot="append" icon="el-icon-search" @click="openflag2"></el-button>
                    <template slot="prepend">构件类型</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 挖机挖沟 -->
    <div v-show="this.show == 4">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>挖沟点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                </el-input>
                <el-input type="number" v-model="baseForm.face">
                    <template slot="prepend">朝向角度</template>
                </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="任务参数" prop="params">
                <el-input type="number" v-model="baseForm.longs">
                    <template slot="prepend">挖沟长度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.widths">
                    <template slot="prepend">挖沟宽度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.deeps">
                    <template slot="prepend">挖沟深度</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 场地扫描 -->
    <div v-show="this.show == 5">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 泵车泵送 -->
    <div v-show="this.show == 6">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>泵送点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">坐标：X</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Y</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Z</template>
                    </el-input>
                    <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.face">
                        <template slot="prepend">朝向角度</template>
                    </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="任务参数" prop="params">
                <el-input type="number" v-model="baseForm.heights">
                    <template slot="prepend">限高</template>
                </el-input>
                <el-input type="number" v-model="baseForm.gear">
                    <template slot="prepend">泵送挡位</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 搅拌机对接 -->
    <div v-show="this.show == 7">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>对接点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">坐标：X</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Y</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Z</template>
                    </el-input>
                    <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.face">
                        <template slot="prepend">朝向角度</template>
                    </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 高机玻璃安装 -->
    <div v-show="this.show == 8">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>行驶点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                </el-input>
                <el-input type="number" v-model="baseForm.face">
                    <template slot="prepend">朝向角度</template>
                </el-input>
                <div class="place">
                    <label>安装点</label>
                    <el-radio v-model="baseForm.spot1" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot1" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area1" v-show="this.baseForm.spot1 == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                <el-input type="number" v-model="baseForm.face1">
                    <template slot="prepend">朝向角度</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 挖机倒运 -->
    <div v-show="this.show == 9">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>堆放点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">坐标：X</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Y</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Z</template>
                    </el-input>
                    <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.face">
                        <template slot="prepend">朝向角度</template>
                    </el-input>
                <div class="place">
                    <label>安装点</label>
                    <el-radio v-model="baseForm.spot1" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot1" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">坐标：X</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Y1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Y</template>
                </el-input>
                <el-input type="number" v-model="baseForm.Z1" v-show="this.baseForm.spot1 == 2">
                    <template slot="prepend">Z</template>
                </el-input>
                <el-input v-model="baseForm.area1" v-show="this.baseForm.spot1 == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                <el-input type="number" v-model="baseForm.face1">
                    <template slot="prepend">朝向角度</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 挖机刷坡 -->
    <div v-show="this.show == 10">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="100px" class="form_position">
            <el-form-item label="区域位置参数" prop="position">
                <div class="place">
                    <label>刷坡点</label>
                    <el-radio v-model="baseForm.spot" label="1">区域</el-radio>
                    <el-radio v-model="baseForm.spot" label="2">具体坐标</el-radio>
                </div>
                <el-input type="number" v-model="baseForm.X" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">坐标：X</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Y" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Y</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.Z" v-show="this.baseForm.spot == 2">
                        <template slot="prepend">Z</template>
                    </el-input>
                    <el-input v-model="baseForm.area" v-show="this.baseForm.spot == 1" class="area">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">区域</template>
                    </el-input>
                    <el-input type="number" v-model="baseForm.face">
                        <template slot="prepend">朝向角度</template>
                    </el-input>
            </el-form-item>
        </el-form>
        <el-form :model="baseForm" label-width="86px" class="form_params">
            <el-form-item label="任务参数" prop="params">
                <el-input type="number" v-model="baseForm.slop">
                    <template slot="prepend">坡度</template>
                </el-input>
                <el-input type="number" v-model="baseForm.slopHeight">
                    <template slot="prepend">坡高</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <el-dialog
      width="70%"
      title="选择"
      :visible.sync="flag"
      :before-close="back"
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
        label="设备名称"
        width="180">
      </el-table-column>
      <el-table-column
        prop="type"
        label="设备类型"
        width="180">
      </el-table-column>
      <el-table-column
        prop="address"
        label="当前位置">
      </el-table-column>
    </el-table>
    <span slot="footer" class="dialog-footer">
        <el-button type="info" @click="back" icon="el-icon-circle-close">关闭</el-button>
        <el-button type="danger" @click="clearName" icon="el-icon-circle-close">清除</el-button>
        <el-button type="primary" @click="getName" icon="el-icon-search">选择</el-button>
    </span>
    </el-dialog>
    <el-dialog
      width="70%"
      title="选择"
      :visible.sync="flag1"
      :before-close="back"
      append-to-body>
      <el-table
      :data="flagData1"
      style="width: 100%"
      @select="select" 
      @select-all="selectAll"
      ref="flagData1"
      @row-click="checkBox"
      >
      <el-table-column type="selection" width="55">
          </el-table-column>
      <el-table-column
        prop="name"
        label="构件名称"
        width="180">
      </el-table-column>
      <el-table-column
        prop="type"
        label="构件类型"
        width="100">
      </el-table-column>
      <el-table-column
        prop="strAddress"
        label="初始位置"
        width="300">
      </el-table-column>
      <el-table-column
        prop="endAddress"
        label="目标装载位置"
        width="300">
      </el-table-column>
      <el-table-column
        prop="weight"
        label="重量">
      </el-table-column>
    </el-table>
    <span slot="footer" class="dialog-footer">
        <el-button type="info" @click="back" icon="el-icon-circle-close">关闭</el-button>
        <el-button type="danger" @click="clearName" icon="el-icon-circle-close">清除</el-button>
        <el-button type="primary" @click="getName" icon="el-icon-search">选择</el-button>
    </span>
    </el-dialog>
    <el-dialog
      width="20%"
      title="选择"
      :visible.sync="flag2"
      :before-close="back"
      append-to-body>
      <el-table
      :data="flagData2"
      style="width: 100%"
      @select="select" 
      @select-all="selectAll"
      ref="flagData2"
      @row-click="checkBox"
      >
      <el-table-column type="selection" width="55">
          </el-table-column>
      <el-table-column
        prop="type"
        label="构件类型"
        width="180">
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
    props: {
        baseForm: {
            type: Object,
        }
    },
    data() {
        return {
            flag:false,
            flag1:false,
            flag2:false,
            flagData:[
                {
                    name:'1111111',
                    type:'无人挖机',
                    address:'x:0,y:0,z:0'
                },
                {
                    name:'22222222',
                    type:'无人挖机',
                    address:'x:0,y:0,z:0'
                },
                {
                    name:'3333333',
                    type:'无人挖机',
                    address:'x:0,y:0,z:0'
                },
                {
                    name:'4444444',
                    type:'无人挖机',
                    address:'x:0,y:0,z:0'
                },
            ],
            flagData1:[
                {
                    name:'qwe',
                    type:'墙板',
                    strAddress:"x:1111,y:11111,z:1111",
                    endAddress:"x:1111,y:11111,z:1111",
                    weight:'0'
                },
                {
                    name:'aaa',
                    type:'墙板',
                    strAddress:"x:1111,y:11111,z:1111",
                    endAddress:"x:1111,y:11111,z:1111",
                    weight:'0'
                },
                {
                    name:'sss',
                    type:'墙板',
                    strAddress:"x:1111,y:11111,z:1111",
                    endAddress:"x:1111,y:11111,z:1111",
                    weight:'0'
                },
                {
                    name:'ddd',
                    type:'墙板',
                    strAddress:"x:1111,y:11111,z:1111",
                    endAddress:"x:1111,y:11111,z:1111",
                    weight:'0'
                },
            ],
            flagData2:[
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
            selectName:[],
            show: 0,   //根据类型不同显示不同表单页面
            // 任务类型
            taskType: [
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
                    value: 0
                },
                {
                    label: '执行中',
                    value: 1
                },
                {
                    label: '已完成',
                    value: 2
                },
            ],
            // 塔机吊装 -- 当前阶段
            TowerHoistingStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '任务开始，前往挂载点',
                    value: 1,
                },
                {
                    label: '到达挂载点，挂钩开始',
                    value: 2,
                },
                {
                    label: '挂钩结束，前往安装点',
                    value: 3,
                },
                {
                    label: '到达安装点，卸钩开始',
                    value: 4,
                },
                {
                    label: '卸钩结束，前往安全点',
                    value: 5
                },
                {
                    label: '到达安全点，任务完成',
                    value: 6,
                },
            ],
            // 起重机吊装 -- 当前阶段
            CraneHoistingStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '无人驾驶前往挂载点',
                    value: 1,
                },
                {
                    label: '无人驾驶到位，展开支腿',
                    value: 2,
                },
                {
                    label: '开始自动吊装到挂载点',
                    value: 3,
                },
                {
                    label: '自动吊装到位挂载点。开始挂钩',
                    value: 4,
                },
                {
                    label: '挂钩结束，收起支腿',
                    value: 5,
                },
                {
                    label: '恢复无人驾驶姿态',
                    value: 6,
                },
                {
                    label: '无人驾驶前往目标点',
                    value: 7,
                },
                {
                    label: '无人驾驶到位目标点，展开支腿',
                    value: 8,
                },
                {
                    label: '开始自动吊装到目标点',
                    value: 9,
                },
                {
                    label: '自动吊装到位目标点，卸钩开始',
                    value: 10,
                },
                {
                    label: '卸钩结束，收起支腿',
                    value: 11,
                },
            ],
            // 挖机挖沟 -  当前阶段
            ExcavatorExcavationStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '挖沟中',
                    value: 1,
                },
                {
                    label: '卸载结束，任务完成',
                    value: 2,
                },
            ],
            // 场地扫描 -- 当前阶段
            SiteScanStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '扫描中',
                    value: 1,
                },
                {
                    label: '扫描结束',
                    value: 2,
                },
            ],
            // 泵车泵送 -- 当前阶段
            PumpTruckPumpingStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '行驶至目标点',
                    value: 1,
                },
                {
                    label: '到达目标点，展臂',
                    value: 2,
                },
                {
                    label: '展臂完成，等待搅拌车对接',
                    value: 3,
                },
                {
                    label: '搅拌车对接完成，开始泵送',
                    value: 4,
                },
                {
                    label: '泵送完成，收臂',
                    value: 5,
                },
                {
                    label: '收臂完成，任务完成',
                    value: 6,
                }
            ],
            // 搅拌车对接 -- 当前阶段
            MixingTruckDockingStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '行驶至泵车位置，开始对接',
                    value: 1,
                },
                {
                    label: '对接泵车完成，开始运输',
                    value: 2,
                }, {
                    label: '任务完成',
                    value: 3,
                },
            ],
            // 高机玻璃安装 -- 当前阶段
            AerialMachineGlassInstallationStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '自动驾驶结束，吸附板材开始',
                    value: 1,
                },
                {
                    label: '吸附板材完成，框架寻位开始',
                    value: 2,
                },
                {
                    label: '框架寻位完成，安装板材开始',
                    value: 3,
                },
                {
                    label: '安装板材完成，臂架回位',
                    value: 4,
                },
                {
                    label: '任务结束',
                    value: 5,
                },
            ],
            // 挖机倒运 -- 当前阶段
            ExcavatorBackhaulStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '倒运中',
                    value: 1,
                },
                {
                    label: '卸载结束，任务完成',
                    value: 2,
                }
            ],
            // 挖机刷坡 -- 当前阶段
            ExcavatorSlopeBrushingStage: [
                {
                    label: '等待任务',
                    value: 0,
                },
                {
                    label: '刷坡中',
                    value: 1,
                },
                {
                    label: '卸载结束，任务完成',
                    value: 2,
                },
            ],
            // 校验规则
            rules: {
                //校验规则
                name: [{ required: true, message: "请输入任务名称", trigger: "blur" }],
                taskType: [{ required: true, message: "请选择任务类型", trigger: 'blur' }],
            },
        }
    },
    methods: {
        // 将类型保存下来  用作不同表单页面的判断
        filter(row) {
            //   console.log(row)
            this.show = row
            console.log(this.show)
        },
        openflag() {
            // 关闭外弹窗
            this.$parent.$parent.dialogVisible = false
            // 打开内弹窗
            this.flag = true
        },
        openflag1() {
            // 关闭外弹窗
            this.$parent.$parent.dialogVisible = false
            // 打开内弹窗
            this.flag1 = true
        },
        openflag2() {
            // 关闭外弹窗
            this.$parent.$parent.dialogVisible = false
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
            if(this.flag){
                // 清空选项
                this.$refs.flagData.clearSelection();
            }else if(this.flag1){
                // 清空选项
                this.$refs.flagData1.clearSelection();
            }else if(this.flag2){
                // 清空选项
                this.$refs.flagData2.clearSelection();
            }
        },
        // 关闭事件
        back() {
            if (this.flag) {
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag = false
            }
            else if (this.flag1) {
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag1 = false
            }
            else if (this.flag2) {
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag2 = false
            }
        },
        // 清除事件
        clearName() {
            if (this.flag) {
                this.$refs.flagData.clearSelection();
                // 将当前任务名称设为空
                this.baseForm.executece = ''
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag = false
            }
            else if (this.flag1) {
                this.$refs.flagData1.clearSelection();
                // 将当前任务名称设为空
                this.baseForm.member = ''
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag1 = false
            }
            else if (this.flag2) {
                this.$refs.flagData2.clearSelection();
                // 将当前任务名称设为空
                this.baseForm.memberType = ''
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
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
                    this.baseForm.executece = this.selectName[0].name
                } else { this.baseForm.executece = this.selectName.name }
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag = false
            }
            else if (this.flag1) {
                // 判断是选项框事件还是点击行事件
                console.log('-------selectName')
                if (this.selectName.length) {
                    // 将选中的行的名称赋值给当前任务
                    this.baseForm.member = this.selectName[0].name
                } else { this.baseForm.member = this.selectName.name }
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag1 = false
            }
            else if (this.flag2) {
                // 判断是选项框事件还是点击行事件
                if (this.selectName.length) {
                    // 将选中的行的名称赋值给当前任务
                    this.baseForm.memberType = this.selectName[0].type
                } else { this.baseForm.memberType = this.selectName.type }
                // 打开外弹窗
                this.$parent.$parent.dialogVisible = true
                // 关闭内弹窗
                this.flag2 = false
            }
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
   .form_position{
    //   float: left;
      overflow: hidden;
      .el-input{
          width: 25%;
          float: left;
      }
      .el-select{
        float: left;
      }
      ::v-deep .area.el-input.el-input-group.el-input-group--append.el-input-group--prepend {
                width: 75% !important;
            }
   }
   .form_params{
    .el-input{
        float: left;
        // display: flex;
        width: 31%;
        margin-right: 5px;
        margin-left: 12px;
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