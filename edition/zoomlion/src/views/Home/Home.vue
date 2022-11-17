<template>
  <div class="dispatch">
    <div class="top">
      <div class="right">
        <div class="rightHead">
          <h1>设备概况</h1>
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
          <h1>任务概况</h1>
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
          <h1>构件概况</h1>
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
      <div class="right">
        <div class="RightList">
          <div class="listHead">
            <h5>自定义颜色</h5>
          </div>
          <div class="listBottom">
            <el-col :span="3">
              <el-menu default-active="2" 
              class="el-menu-vertical-demo" 
              background-color="#545c64" 
              text-color="#fff"
              active-text-color="#ffd04b">
                <el-submenu index="1">
                  <template slot="title">
                    <i class="el-icon-location"></i>
                    <span>导航一</span>
                  </template>
                  <el-menu-item-group>
                    <el-menu-item index="1-1">选项1</el-menu-item>
                    <el-menu-item index="1-2">选项2</el-menu-item>
                  </el-menu-item-group>
                </el-submenu>
              </el-menu>
            </el-col>
          </div>
        </div>
      </div>
      <div class="middle"></div>
      <div class="left"></div>
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return{

    }
  }
}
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
      // background: #001030;
      border: 1px solid #004f8a;
      border-top: none;
      flex-grow: 1;
      flex-shrink: 0;
      margin-right: 20px;
      .rightHead{
        color: #fff;
        text-align: center;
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
        color: #fff;
        text-align: center;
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
        color: #fff;
        text-align: center;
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
    .right{
      border: 1px solid #004f8a;
      .listHead{
          h5{
          color: #fff;
        }
      }
      .listBottom{

      }
    }
    .middle{}
    .left{}
  }
}

</style>