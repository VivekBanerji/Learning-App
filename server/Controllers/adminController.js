const adminDB = require("../Models/adminModel");   
const { createToken } = require("../Utilities/generateToken");
const { hashPassword, comparePassword } = require("../Utilities/passwordUtilities");

const register =async (req, res) => {
    try {
        const {email, password} = req.body
        if(!email || !password){
            return res.status(400).json({error:"All fileds are required"})
        }
        const alreadyExist = await adminDB.findOne({email})
        if(alreadyExist){
            return res.status(400).json({error:"Email already exist"})
        }
        const hashedPassword = await hashPassword(password)
        const newAdmin = new adminDB({
            email,password:hashPassword
        })
        const saved = await newAdmin.save()
        if(saved){
            return res.status(200).json({message:"admin created",saved})
        }

    } catch {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ error: "All fileds required" })
        }
        const adminExist = await adminDB.findOne({ email })
        if (!adminExist) {
            return res.status(400).json({ error: "User not Found" })
        }
        const passwordMatch = await comparePassword(password, adminExist.password)
        console.log(passwordMatch)
        if (!passwordMatch) {
            return res.status(400).json({ error: "password does not match" })
        }
        const token = createToken(adminExist._id,"admin")
        res.cookie("token", token)
        return res.status(200).json({ message: "user login sucessfull", adminExist })

    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}


module.exports = {
    register,
    login

}