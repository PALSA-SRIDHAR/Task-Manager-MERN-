const express=require('express')
const cors=require('cors')
const userRouter=require('./Routes/UserRoutes')
const tasksRoutes=require('./Routes/TaskRoutes')
const mongoose=require('mongoose')
const {connectDB}=require('./db')

const app=express()
app.use(cors())
app.use(express.json())
connectDB()

app.use('/api/user',userRouter)
app.use('/api/tasks',tasksRoutes)

app.listen(5000,async()=>{
    console.log("server is running...")
})    
                