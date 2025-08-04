const mongoose=require('mongoose')

const connectDB=async(req,res)=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/task-MERN")
        console.log("Database connected successfull...")
    }
    catch(err){
        console.log("Database not connected...!")
    }
} 

module.exports={connectDB}