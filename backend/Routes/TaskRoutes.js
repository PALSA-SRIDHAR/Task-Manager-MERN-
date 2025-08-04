const express=require('express')
const {createTask,getTasks,updateTask,deleteTask}=require('../Controllers/TaskController')
const router=express.Router()
const {isAuthenticate}=require('../middleware')

router.post('/create',isAuthenticate,createTask)
router.get('/getTasks/:user',isAuthenticate,getTasks)
router.put('/updateTask/:id',isAuthenticate,updateTask)
router.delete('/deleteTask/:id',isAuthenticate,deleteTask)

module.exports=router
 