export default{
    data() {
        return {
          dialogVisible: false, //外弹框
          //    表单基本数据
          baseForm: {
            name:'',
            type:'',
            state:'',
            face:'',
            position:'',
            pale:'',
            X:'',
            Y:'',
            Z:'',
          },
          areaType:[
            {
                label:'供应区',
                value:1
            },
            {
                label:'供应区',
                value:2
            },
          ],
          areaState:[
            {
                label:'空闲',
                value:1
            },
            {
                label:'忙碌',
                value:2
            },
          ],
          rules: {
            //校验规则
            name: [
              { required: true, message: "请输入区域名称", trigger: "blur" },
              { min: 0, max: 20, message: "长度在 2 到 8 个字符", trigger: "blur" },
            ],
            type: [{ required: true , message:"请选择区域类型" , trigger:'blur'}],
            state: [{ required: true , message:"请选择状态类型" , trigger:'blur'}],
          },
        };
    },
    





    data1(){
      return{
      Search:{
        input:'',
        select:'',  
      }
    }
    }
}