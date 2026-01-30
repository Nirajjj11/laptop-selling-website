import mongoose from 'mongoose'

const imageScheme = new mongoose.Schema({
    name:String,
    image:{
        data: Buffer,
        contentType:String
    }
})

module.exports = mongoose.model("Image",imageScheme)