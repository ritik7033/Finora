const {model}=require("mongoose")

const Userschema  =  require("../schema/UserSchema")

const Usermodel =  model("userDetail",Userschema)


module.exports=Usermodel;