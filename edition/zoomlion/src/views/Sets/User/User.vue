<template>
  <div class="app-container">
    <el-table :data="list" ref="listTable" row-key="id" width="100%">
      <el-table-column label="序号" prop="id" align="center" width="50">
        <template slot-scope="scope">
          <span>{{ scope.$index + 1 }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="name" label="名称" min-width="180" />
    </el-table>
  </div>
</template>

<script>
import Sortable from 'sortablejs'
  export default {
    data() {
      return {
        list: [
          {name:'123',},
          {name:'22',},
          {name:'3',},
          {name:'4',},
          {name:'532',},
          {name:'22',},
        ]
      }
    },
    mounted() {
      this.rowDrop();
    },
    methods: {
      //行拖拽,排序方法
      rowDrop() {
        const el = this.$refs.listTable.$el.querySelectorAll('.el-table__body-wrapper > table > tbody')[0]
        this.sortable = Sortable.create(el, {
          ghostClass: 'sortable-ghost',
          setData: function(dataTransfer) {
            dataTransfer.setData('Text', '')
          },
          onEnd: evt => {
            const targetRow = this.list.splice(evt.oldIndex, 1)[0];
            this.list.splice(evt.newIndex, 0, targetRow);
          }
        });
      },
    }
  }
</script>

<style>

</style>