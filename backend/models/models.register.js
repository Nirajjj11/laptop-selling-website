import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    userName:{
        type:String,
        require:true,
    },
    email:{
        type: String,
        require:true
    },
    
    contact_number:{
        type:Number,
        require:true
    },
    city:{
        type:String
    },
    Password:{
        type:String,
        require:true
    },
    ConfirmPassword:{
        type:String,
        require:true
    },
})

const User = mongoose.model("User", userSchema)

export default User