<template>
  <div class="content">
    <iframe src="Layout/1.html" style="width: 100%; height: 800px;" id="tempHtml" ref="tempHtml" frameborder="0"></iframe>
    <div class="container login">
        <form >
            <h1 class="title">欢迎登录</h1>
            <div class="form-item form-input">
                <i class="fas fa-user-tie"></i>
                <input asp-for="Username" placeholder="请输入用户名" autocomplete="off" />
            </div>
            <div class="form-item form-input">
                <i class="fas fa-lock"></i>
                <input asp-for="Password" placeholder="请输入密码" />
            </div>
            <div class="form-item">
                <div class="remember-check">
                    <input asp-for="RememberLogin" value="true" checked="checked" />
                    <label for="RememberLogin">自动登录</label>
                </div>
                <a href="~/Account/Register" class="register-btn">注册</a>
            </div>
            <div class="form-item">
                <button type="submit">登录</button>
            </div>
        </form>
    </div>

    <!-- <div class="container register">
        <form >
            <h1 class="title">注册</h1>
            <div class="form-item form-input">
                <i class="fas fa-user-tie"></i>
                <input asp-for="UserName" placeholder="请输入用户名" autocomplete="off" />
            </div>
            <div class="form-item form-input">
                <i class="fas fa-lock"></i>
                <input asp-for="Password" placeholder="请输入密码" />
            </div>
            <div class="form-item form-input">
                <i class="fas fa-lock"></i>
                <input asp-for="ConfirmPassword" placeholder="请输入确认密码" />
            </div>
            <div class="form-item">
                <button type="submit">注册</button>
            </div>
        </form>
    </div> -->
  </div>
</template>

<script>

export default {

data(){
    return{
 
    }
},
mounted(){

}
}
</script>

<style lang="less" scoped>

#animation_container {
    position: absolute;
    margin: auto;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    width: 100% !important;
    height: 100% !important;
}
#animation_container #canvas{ left:50%; transform:translateX(-50%);}
.text-danger{ color:#ff0000;}

.container{ position:absolute; top:50%; right:150px; transform:translateY(-50%); width:370px; height:430px; background-color: rgba(0, 16, 48, 0.5); padding:30px 60px; box-sizing:border-box}
.container::before{ content:""; position:absolute; top:0; bottom:0; left:0; right:0; border-image:linear-gradient(180deg, #0488d8 0%, #0488d8 15px, transparent 16px, transparent 15%, #0488d8 50%, transparent 85%, transparent calc(100% - 16px), #0488d8 calc(100% - 15px), #0488d8 100%) 2 2 2 2; border-left:2px solid; border-right:2px solid; z-index:10;}
.container::after{ content:""; position:absolute; top:0; bottom:0; left:0; right:0; border-image:linear-gradient(90deg, #0488d8 0%, #0488d8 15px, transparent 16px, transparent 15%, #0488d8 50%, transparent 85%, transparent calc(100% - 16px), #0488d8 calc(100% - 15px), #0488d8 100%) 2 2 2 2; border-top:2px solid; border-bottom:2px solid; z-index:10;}
.container *{ box-sizing:border-box;}
.container form{ position:relative; z-index:11;}
.container .title{ text-align:center; color:#fff; font-weight:400; letter-spacing:5px; font-size:25px; margin:30px 0;}
.container .form-item{ position:relative; margin:20px 0; color:rgba(17,54,130,1); font-size:14px; display:flex; align-items:center;}
.container .form-item > label{ width:80px; padding:10px; color:#fff; }
.container .form-item > label + input{ flex:1;}
.container .form-item > input{ padding:12px 10px; border-radius:3px; color:rgba(17,54,130,1); font-size:16px; background-color:#fff; border:none;}
.container .form-item > input:focus{ outline:none;}
.container .form-item > input::-webkit-input-placeholder{ color:rgba(17,54,130,1);}
.container .form-item > input:-moz-placeholder{ color:rgba(17,54,130,1);}
.container .form-item > input::-moz-placeholder{ color:rgba(17,54,130,1);}
.container .form-item > input:-ms-input-placeholder{ color:rgba(17,54,130,1);}
.container .form-item > input:-webkit-autofill{ background-color:#fff !important; color:rgba(17,54,130,1) !important;}
.container .form-item input[type=checkbox]{ margin:0; vertical-align:middle;}
.container .form-item input[type=checkbox] +label{ color:#fff; vertical-align:middle;}
.container .form-item .register-btn{ color:rgba(14,215,229,1); text-decoration:none; float:right;}
.container .form-item button[type=submit]{ width:100%; padding:12px 0; letter-spacing:3px; border-radius:3px; border:none; cursor:pointer; color:#fff; background-image:linear-gradient(180deg, rgba(55,167,241,1) 0, rgba(1,82,166,1) 65%, rgba(7,106,196,1) 100%);}
.container .form-item .remember-check{ flex:1;}

.container .form-input > input{ padding:12px 10px 12px 55px; width:100%;}
.container .form-input::before{ content:""; position:absolute; height:16px; top:13px; left:42px; border-left:1px solid rgba(17,54,130,1);}
.container .form-input > i{ position:absolute; top:11px; left:12px; font-size:20px;}


</style>