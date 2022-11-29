<template>
  <div class="dispatch">
    <div class="top">
      <div class="right">
        <div class="rightHead">
          设备概况
        </div>
        <div class="rightBottom">
          <ul>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
          </ul>
        </div>
      </div>
      <div class="middle">
        <div class="middleHead">
          任务概况
        </div>
        <div class="middleBottom">
          <ul>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
            <li>
              <h3>设备总数</h3>
              <span>11</span>
            </li>
          </ul>
        </div>
      </div>
      <div class="left">
        <div class="leftHead">
          构件概况
        </div>
        <div class="leftBottom">
          <ul>
            <li>
              <h3>构件总数</h3>
              <span>11</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="bottom">
      <div class="left">
        <div class="RightHead">设备类型</div>
        <div class="RightList">
          <el-tree 
            ref="tree"
            :data="data" 
            show-checkbox 
            node-key="id" 
            :props="defaultProps"
            @check="check"
            >
          </el-tree>
        </div>
      </div>
      <div class="middle">
        <div v-for="(item,index) in this.midcard" :key="index">
          <Card :name="item.label" :type="item.type"/>
        </div>
      </div>
      <div class="right">
        <div class="LeftHead">
          <div class="nav" :class="{'active':isActive == 0}" @click="finish">今日已完成任务</div>
          <div class="nav" :class="{'active':isActive == 1}" @click="newtask">新建临时任务</div>
        </div>
        <div class="LeftTable">
          <div class="finish" v-show="this.isActive == 0">
          <div class="list">
            
          </div>
        </div>
        <div class="nestask" v-show="this.isActive == 1">
          <div class="head">
            <el-button icon="el-icon-plus" @click="build">创建任务</el-button>
          </div>
          <div class="list">

          </div>
        </div>
        </div>
      </div>
    </div>
    <HomeBox ref='dialog' :title="title" @addList="addList"/>
  </div>
</template>

<script>
import Card from './Card/Card.vue';
import HomeBox from './HomeBox/HomeBox.vue';
export default {
  components: { HomeBox, Card },
    data() {
      return {
        title:'',
        isActive:0,
        data: [
          {
            id: 1,
            label: '无人塔机',
            children: [{
              id: 11,
              label: '123',
              type:'1'
            }]
          }, {
            id: 2,
            label: '无人汽车起重机',
            children: [{
              id: 21,
              label: '1111',
              type:'2'
            }, {
              id: 22,
              label: 'qweq',
              type:'2'
            }]
          }, {
            id: 3,
            label: '挂钩机器人',
            children: [{
              id: 31,
              label: '自行车',
              type:'3'
            }, {
              id: 32,
              label: '彩色',
              type:'3'
            }]
          }, {
            id: 4,
            label: '卸钩机器人',
            children: [{
              id: 41,
              label: '1111',
              type:'4'
            }, {
              id: 42,
              label: 'qweq',
              type:'4'
            }]
          },{
            id: 5,
            label: '无人泵车',
            children: [{
              id: 51,
              label: '1111',
              type:'5'
            }, {
              id: 52,
              label: 'qweq',
              type:'5'
            }]
          },{
            id: 6,
            label: '无人挖机',
            children: [{
              id: 61,
              label: '1111',
              type:'6'
            }, {
              id: 62,
              label: 'qweq',
              type:'6'
            }]
          },{
            id: 7,
            label: '无人搅拌车',
            children: [{
              id: 71,
              label: '1111',
              type:'7'
            }, {
              id: 71,
              label: 'qweq',
              type:'7'
            }]
          },{
            id: 8,
            label: '玻璃安装高机',
            children: [{
              id: 81,
              label: '1111',
              type:'8'
            }, {
              id: 82,
              label: 'qweq',
              type:'8'
            }]
          },],
        defaultProps: {
          children: 'children',
          label: 'label'
        },
        midcard:[],
        svgType:''
      };
    },
  methods: {
    finish() {
      this.isActive = 0
    },
    newtask() {
      this.isActive = 1
    },
    build() {
      //打开弹窗
      this.$refs.dialog.dialogVisible = true;
      this.title = '新建临时任务'
    },
    /**
     *     尚未创建可拖动列表
     */
    addList() {

    },
    check(ele, val) {
      console.log('-----------check1',val)
      let arr = []
      if (ele) {
        if (val.checkedNodes) {
          val.checkedNodes.forEach(ele => {
            if (!ele.children) {
              arr.push(ele)
            }
          });
        }
      }
      this.midcard = arr
      console.log('-------midcard',this.midcard)
    },
    // node(a,b,c){
    //   console.log('---a',a,'---b',b)
    //   b.checked = true
    // },
  }
  };
</script>

<style lang="less" scoped>
.dispatch{
  // margin-left: 200px;
    margin-top: 20px;
    margin-right: 20px;
    margin-left: 20px;
  .top{
    display: flex;
    flex-wrap:wrap;
    height: 120px;
    .right{
      background: #001030;
      border: 1px solid #004f8a;
      border-top: none;
      flex-grow: 3;
      flex-shrink: 0;
      margin-right: 20px;
      .rightHead{
        color: #40A3FF;
        height: 34%;
        line-height: 2.5;
        text-align: center;
        background-image:url('@/assets/imgs/BJB-02.png');
        // background-repeat: no-repeat;
        background-size: 80% 38px;
        background-position: center 3px;
        font-size: 15px;
        margin-top: -6px;
      }
      .rightBottom{
        color: #fff;
        font-size: 16px;
        margin-top: 10px;
        ul{
          display: flex;
          text-align: center;
          align-items: center;
          justify-content: space-around;
          li{
            h3{
              margin-bottom: 10px;
            }
          }
        }
      }
    }
    .middle{
      flex-grow: 2;
      flex-shrink: 1;
      background: #001030;
      border: 1px solid #004f8a;
      border-top: none;
      margin-right: 20px;
      .middleHead{
        color: #40A3FF;
        height: 34%;
        line-height: 2.5;
        text-align: center;
        background-image:url('@/assets/imgs/BJB-02.png');
        // background-repeat: no-repeat;
        background-size: 80% 38px;
        background-position: center 3px;
        font-size: 15px;
        margin-top: -6px;
      }
      .middleBottom{
        color: #fff;
        font-size: 16px;
        margin-top: 10px;
        ul{
          display: flex;
          text-align: center;
          align-items: center;
          justify-content: space-around;
          li{
            h3{
              margin-bottom: 10px;
            }
          }
        }
      }
    }
    .left{
      flex-grow: 1;
      background: #001030;
      border: 1px solid #004f8a;
      border-top: none;
      .leftHead{
        color: #40A3FF;
        height: 34%;
        line-height: 2.5;
        text-align: center;
        background-image:url('@/assets/imgs/BJB-02.png');
        // background-repeat: no-repeat;
        background-size: 100% 38px;
        background-position: center 3px;
        font-size: 15px;
        margin-top: -6px;
      }
      .leftBottom{
        color: #fff;
        font-size: 16px;
        margin-top: 10px;
        ul{
          display: flex;
          text-align: center;
          align-items: center;
          justify-content: space-around;
          li{
            h3{
              margin-bottom: 10px;
            }
          }
        }
      }
    }
  }

  .bottom{
    display: flex;
    margin-top: 20px;
    .left{
      border: 1px solid #004f8a;
      background: #001030;
      width: 22%;
      height: 100%;
      .RightHead{
        color: #40A3FF;
        height: 20%;
        line-height: 2.5;
        text-align: center;
        background-image:url('@/assets/imgs/BJB-01.png');
        // background-repeat: no-repeat;
        background-size: 100% 40px;
        background-position: center 3px;
        font-size: 15px;
      }
      .RightList{
        height: 400px;
        overflow: auto;
      }
    }
    .middle{
      margin: 0 15px;
      width: 54%;
      height: 440px;
      overflow-y: auto;
      padding-right: 10px;
      // overflow: auto;
    }
    .right{
      background: #001030;
      border: 1px solid #004f8a;
      color: #fff;
      width: 22%;
      height: 100%;
      .LeftHead{
        height: 40px;
        line-height: 40px;
        display: flex;
        .nav{
          width: 50%;
          text-align: center;
        }
        .active{
          color: #fff;
          background: #006cd4;
        }
      }
      .LeftTable{
        height: 400px;
        .head{
          margin-bottom: 5px;
          border-bottom: 2px solid #fff;
          overflow: hidden;
        }
      }
    }
  }
}
::v-deep .el-tree {
  min-width: 100%;
  height: 100%;
  display: inline-block;
  background: transparent !important;
  color: #fff;
  // padding: 3px 3px;
  // border-top: 1px solid #004f8a;
}
::v-deep .el-tree-node.is-focusable{
  border-top: 1px solid #004f8a;
  margin: 5px;
}
.el-button{
  border: none;
  background: transparent;
  color: #fff;
  float: right;
}
::v-deep .el-icon-plus:before{
  background: rgb(169, 166, 166);
  border-radius: 2px;
  padding: 3px;
}
::v-deep .el-tree-node__content:hover {   
         background-color: transparent;
       }
::v-deep .el-tree-node:focus > .el-tree-node__content {
          background-color: transparent;
        }
</style>