const mongoose=require('mongoose')

const tasksSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    status:{
        type:Boolean,
        required:true
    },
    startDate:{
        type:String,
        required:true
    },
    dueDate:{
        type:String,
        required:true
    }
},{timestamps:true});

const Tasks=mongoose.model('Task',tasksSchema)

module.exports=Tasks

