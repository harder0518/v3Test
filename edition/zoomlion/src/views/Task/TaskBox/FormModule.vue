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
            <el-input v-model="baseForm.executece">
                <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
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
    <div v-show="this.show == '塔机吊装'">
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
                <el-input v-model="baseForm.member">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">构件</template>
                </el-input>
                <el-input type="number" v-model="baseForm.weight">
                    <template slot="prepend">构件重量</template>
                </el-input>
                <el-input v-model="baseForm.memberType">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">构件类型</template>
                </el-input>
                <el-input type="number" v-model="baseForm.baffle">
                    <template slot="prepend">挡板方向</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 起重机吊装 -->
    <div v-show="this.show == '起重机吊装'">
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
                <el-input v-model="baseForm.member">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">构件</template>
                </el-input>
                <el-input type="number" v-model="baseForm.weight">
                    <template slot="prepend">构件重量</template>
                </el-input>
                <el-input v-model="baseForm.memberType">
                    <el-button type="primary" slot="append" icon="el-icon-search"></el-button>
                    <template slot="prepend">构件类型</template>
                </el-input>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 挖机挖沟 -->
    <div v-show="this.show == '挖机挖沟'">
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
    <div v-show="this.show == '场地扫描'">
        <el-form :model="baseForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="当前阶段" prop="now">
                <el-select v-model="baseForm.now" placeholder="请选择">
                    <el-option v-for="item in SiteScanStage" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
    </div>
    <!-- 表单页面 -- 泵车泵送 -->
    <div v-show="this.show == '泵车泵送'">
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
    <div v-show="this.show == '搅拌车对接'">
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
    <div v-show="this.show == '高机玻璃安装'">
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
    <div v-show="this.show == '挖机倒运'">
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
    <div v-show="this.show == '挖机刷坡'">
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
            show: '',   //根据类型不同显示不同表单页面
            // 任务类型
            taskType: [
                {
                    label: '塔机吊装',
                    value: '塔机吊装'
                },
                {
                    label: '起重机吊装',
                    value: '起重机吊装'
                },
                {
                    label: '挖机挖沟',
                    value: '挖机挖沟'
                },
                {
                    label: '场地扫描',
                    value: '场地扫描'
                },
                {
                    label: '泵车泵送',
                    value: '泵车泵送'
                },
                {
                    label: '搅拌车对接',
                    value: '搅拌车对接'
                },
                {
                    label: '高机玻璃安装',
                    value: '高机玻璃安装'
                },
                {
                    label: '挖机倒运',
                    value: '挖机倒运'
                },
                {
                    label: '挖机刷坡',
                    value: '挖机刷坡'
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
            // 构建类型
            memberTypes:[
                {
                    label: '墙板',
                    value: '墙板'
                },
                {
                    label: '楼板',
                    value: '楼板'
                },
                {
                    label: '窗户',
                    value: '窗户'
                },
                {
                    label: '基槽',
                    value: '基槽'
                },
                {
                    label: '3D打印构件',
                    value: '3D打印构件'
                },
                {
                    label: '柱子',
                    value: '柱子'
                },
            ],
            // 塔机吊装 -- 当前阶段
            TowerHoistingStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '任务开始，前往挂载点',
                    value: '任务开始，前往挂载点',
                },
                {
                    label: '到达挂载点，挂钩开始',
                    value: '到达挂载点，挂钩开始',
                },
                {
                    label: '挂钩结束，前往安装点',
                    value: '挂钩结束，前往安装点',
                },
                {
                    label: '到达安装点，卸钩开始',
                    value: '到达安装点，卸钩开始',
                },
                {
                    label: '卸钩结束，前往安全点',
                    value: '卸钩结束，前往安全点'
                },
                {
                    label: '到达安全点，任务完成',
                    value: '到达安全点，任务完成',
                },
            ],
            // 起重机吊装 -- 当前阶段
            CraneHoistingStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '无人驾驶前往挂载点',
                    value: '无人驾驶前往挂载点',
                },
                {
                    label: '无人驾驶到位，展开支腿',
                    value: '无人驾驶到位，展开支腿',
                },
                {
                    label: '开始自动吊装到挂载点',
                    value: '开始自动吊装到挂载点',
                },
                {
                    label: '自动吊装到位挂载点。开始挂钩',
                    value: '自动吊装到位挂载点。开始挂钩',
                },
                {
                    label: '挂钩结束，收起支腿',
                    value: '挂钩结束，收起支腿',
                },
                {
                    label: '恢复无人驾驶姿态',
                    value: '恢复无人驾驶姿态',
                },
                {
                    label: '无人驾驶前往目标点',
                    value: '无人驾驶前往目标点',
                },
                {
                    label: '无人驾驶到位目标点，展开支腿',
                    value: '无人驾驶到位目标点，展开支腿',
                },
                {
                    label: '开始自动吊装到目标点',
                    value: '开始自动吊装到目标点',
                },
                {
                    label: '自动吊装到位目标点，卸钩开始',
                    value: '自动吊装到位目标点，卸钩开始',
                },
                {
                    label: '卸钩结束，收起支腿',
                    value: '卸钩结束，收起支腿',
                },
            ],
            // 挖机挖沟 -  当前阶段
            ExcavatorExcavationStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '挖沟中',
                    value: '挖沟中',
                },
                {
                    label: '卸载结束，任务完成',
                    value: '卸载结束，任务完成',
                },
            ],
            // 场地扫描 -- 当前阶段
            SiteScanStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '扫描中',
                    value: '扫描中',
                },
                {
                    label: '扫描结束',
                    value: '扫描结束',
                },
            ],
            // 泵车泵送 -- 当前阶段
            PumpTruckPumpingStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '行驶至目标点',
                    value: '行驶至目标点',
                },
                {
                    label: '到达目标点，展臂',
                    value: '到达目标点，展臂',
                },
                {
                    label: '展臂完成，等待搅拌车对接',
                    value: '展臂完成，等待搅拌车对接',
                },
                {
                    label: '搅拌车对接完成，开始泵送',
                    value: '搅拌车对接完成，开始泵送',
                },
                {
                    label: '泵送完成，收臂',
                    value: '泵送完成，收臂',
                },
                {
                    label: '收臂完成，任务完成',
                    value: '收臂完成，任务完成',
                }
            ],
            // 搅拌车对接 -- 当前阶段
            MixingTruckDockingStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '行驶至泵车位置，开始对接',
                    value: '行驶至泵车位置，开始对接',
                },
                {
                    label: '对接泵车完成，开始运输',
                    value: '对接泵车完成，开始运输',
                }, {
                    label: '任务完成',
                    value: '任务完成',
                },
            ],
            // 高机玻璃安装 -- 当前阶段
            AerialMachineGlassInstallationStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '自动驾驶结束，吸附板材开始',
                    value: '自动驾驶结束，吸附板材开始',
                },
                {
                    label: '吸附板材完成，框架寻位开始',
                    value: '吸附板材完成，框架寻位开始',
                },
                {
                    label: '框架寻位完成，安装板材开始',
                    value: '框架寻位完成，安装板材开始',
                },
                {
                    label: '安装板材完成，臂架回位',
                    value: '安装板材完成，臂架回位',
                },
                {
                    label: '任务结束',
                    value: '任务结束',
                },
                {
                    label: '收臂完成，任务完成',
                    value: '收臂完成，任务完成',
                }
            ],
            // 挖机倒运 -- 当前阶段
            ExcavatorBackhaulStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '倒运中',
                    value: '倒运中',
                },
                {
                    label: '卸载结束，任务完成',
                    value: '卸载结束，任务完成',
                }
            ],
            // 挖机刷坡 -- 当前阶段
            ExcavatorSlopeBrushingStage: [
                {
                    label: '等待任务',
                    value: '等待任务',
                },
                {
                    label: '刷坡中',
                    value: '刷坡中',
                },
                {
                    label: '卸载结束，任务完成',
                    value: '卸载结束，任务完成',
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