const User=require('../Models/Users')
const Tasks=require('../Models/Tasks')

const createTask=async(req,res)=>{
    try {
        const {user,title,description,status,startDate,dueDate}=req.body
        const newtask=new Tasks({user,title,description,status,startDate,dueDate})
        await newtask.save()
        return res.status(201).json({message:"Task created successfully...!"})
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
}

const getTasks=async(req,res)=>{
    try {
        const user=req.params.user
        const tasks=await Tasks.find({user:user})
        return res.status(200).json(tasks)

    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
}

const updateTask=async(req,res)=>{
    try {
        const id=req.params.id
        const data=req.body
        const update=await Tasks.findByIdAndUpdate(id,data,{ new: true})
        return res.status(200).json(update)            
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})      
    }
}

const deleteTask=async(req,res)=>{
    try {
        const id=req.params.id
        await Tasks.findByIdAndDelete(id)
        return res.status(200).json({message:"Task deleted successfully...!"})            
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})      
    }
}

module.exports={createTask,getTasks,updateTask,deleteTask}