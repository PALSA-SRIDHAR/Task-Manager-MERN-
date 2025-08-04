const User=require('../Models/Users')
const Tasks=require('../Models/Tasks')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')

const userRegister=async(req,res)=>{
    try{
        const {name,email,password}=req.body
        const exitUser=await User.find({email})
        if(exitUser.length>0){
            return res.status(200).json({ messsage: "user already exist" });
        }
        const hashPassword=await bcrypt.hash(password,10)
        const newUser=new User({name,email,password:hashPassword})
        await newUser.save()
        return res.status(201).json({ message: "User Registered Successfully...!" });
    }
    catch(err){
        return res.status(401).json({ message: "internal server error...!" });
    }
}

const userLogin=async(req,res)=>{
    try {
        const {email,password}=req.body
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"user not existed...!"})
        }
        const isValid=await bcrypt.compare(password,user.password)
        if(!isValid)
            return res.status(400).json({message:"Invalid password...!"})

        const token=await jwt.sign({id:user._id},"secrete",{expiresIn:'1h'})

        return res.status(200).json({token,user,message:"user login successful...!"})

    } catch (error) {
        return res.status(401).json({ message: "internal server error...!" });        
    }
}
   
module.exports={userRegister,userLogin}    