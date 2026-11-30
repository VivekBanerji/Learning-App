const userDB = require("../Models/userModel")

const register =async  (req, res)=>{
    try{
        const {name,email,phone,password,confirmpassword}=req.body

        if(!name || !email || !phone || !password || !confirmpassword){
            return res.status(400).json({error:"All fields are required"})
        }

        if(password !== confirmpassword){
            return res.status(400).json({error:"Password does not match"})
        }

        const userExist = await userDB.findOne({email})

        if (userExist){
            return res.status(400).json({error:"Email already exist"})
        }

        const newUser = new userDB({
            name,email,phone,password
        })

        const saved = await newUser.save()
        if(saved){
            return res.status(200).json({message:"User Created ..."})
        }

    }catch(error){
        console.log(error);
        res.status(error.status || 500).json({error:error.message || "internal server error"})
    }
}



module.exports={
    register
}