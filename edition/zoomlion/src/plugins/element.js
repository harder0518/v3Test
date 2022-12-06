import Vue from 'vue'
import { 
    Button , Col , Menu , 
    Submenu , MenuItemGroup , 
    MenuItem , RadioGroup , 
    RadioButton , Tabs , 
    TabPane , Input , Select,
    Option , Table , TableColumn,
    Pagination , DatePicker , Dialog,
    FormItem , Form , TimePicker , 
    Radio , Message , Tree , Card,
    DropdownMenu , DropdownItem , 
    Dropdown , MessageBox , Tooltip,
    Popover,
    } from 'element-ui'
Vue.prototype.$message = Message
Vue.prototype.$confirm = MessageBox.confirm
// Vue.use(MessageBox)
Vue.use(Popover)
Vue.use(Tooltip)
Vue.use(DropdownMenu)
Vue.use(DropdownItem)
Vue.use(Dropdown)
Vue.use(Card)
Vue.use(Tree)
Vue.use(Radio)
Vue.use(Button)
Vue.use(Col)
Vue.use(Menu)
Vue.use(Submenu)
Vue.use(MenuItemGroup)
Vue.use(MenuItem)
Vue.use(RadioGroup)
Vue.use(RadioButton)
Vue.use(Tabs)
Vue.use(TabPane)
Vue.use(Input)
Vue.use(Select)
Vue.use(Option)
Vue.use(Table)
Vue.use(TableColumn)
Vue.use(Pagination)
Vue.use(DatePicker)
Vue.use(Dialog)
Vue.use(FormItem)
Vue.use(Form)
Vue.use(TimePicker)
