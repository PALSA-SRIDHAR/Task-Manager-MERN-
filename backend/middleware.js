const jwt=require('jsonwebtoken')


const isAuthenticate=async(req,res,next)=>{
    const token = req.header('Authorization')?.replace('Bearer ', '');
    const decode=jwt.verify(token,"secrete")
    if(!decode){
        return res.status(300).json({message:"Access is denied.....!"})
    }
    req.user=decode
    next();
}

module.exports={isAuthenticate}    

    