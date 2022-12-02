<template>
  <div class="card">
    <TowerCraneSvg v-show="this.type == '1'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
    <TruckCraneSvg v-show="this.type == '2'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
    <HookRobotSvgDown v-show="this.type == '4'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
    <HookRobotSvgUp v-show="this.type == '3'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
    <PumpTruckSvg v-show="this.type == '5'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
    <ExcavatorSvg v-show="this.type == '6'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
    <MixingTruckSvg v-show="this.type == '7'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
    <AerialMachineSvg v-show="this.type == '8'" :name="name" :item="item" @retlist="retlist" @remove="remove" />
  </div>
</template>

<script>
import TowerCraneSvg from '../Svg/TowerCraneSvg.vue';  //无人塔机
import TruckCraneSvg from '../Svg/TruckCraneSvg.vue';  //无人汽车起重机
import HookRobotSvgDown from '../Svg/HookRobotSvgDown.vue';    //挂钩 ， 卸钩机器人
import HookRobotSvgUp from '../Svg/HookRobotSvgUp.vue';    //挂钩 ， 卸钩机器人
import PumpTruckSvg from '../Svg/PumpTruckSvg.vue';    //无人泵车
import ExcavatorSvg from '../Svg/ExcavatorSvg.vue';    // 无人挖机
import MixingTruckSvg from '../Svg/MixingTruckSvg.vue'; //无人搅拌车
import AerialMachineSvg from '../Svg/AerialMachineSvg.vue';  //玻璃安装高机
export default {
  props: {
    type: {
      type: String
    },
    name: {
      type: String,
    },
    item: {
      type: Object,
    },
  },
  data() {
    return {

    };
  },
  components: {
    AerialMachineSvg, ExcavatorSvg,
    HookRobotSvgUp, MixingTruckSvg,
    PumpTruckSvg, TowerCraneSvg,
    TruckCraneSvg, HookRobotSvgDown
  },
  methods: {
    //自定义返回事件，让父组件的临时任务列表返回数据(因拖拽组件的add强制发生，所以在拖拽事件产生时，通知父组件新增一个原有的数据)
    retlist(val) {
      this.$emit("retList", val)
    },
    //自定义列表的删除事件(当拖拽事件成功时，移除临时任务列表中对应的项)
    remove(val) {
      this.$emit("Remove", val)
    }
  }
}
</script>

<style>

</style>
