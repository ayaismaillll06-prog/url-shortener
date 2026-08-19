const mongoose=require('mongoose');
const urlSchema=new mongoose.Schema({
    originalUrl:{
        type:String,
        required:true,
        trim:true
    },
     alias:{
        type:String,
        required:true,
        unique:true,
        trim:true
     },
},
{
        timestamps: true,
    }
)
module.exports=mongoose.model('Url',urlSchema)