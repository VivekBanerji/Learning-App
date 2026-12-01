const userDB = require("../Models/userModel")
const { createToken } = require("../Utilities/generateToken")
const { hashPassword, comparePassword } = require("../Utilities/passwordUtilities")


const register = async (req, res) => {
    try {
        const { name, email, phone, password, confirmpassword } = req.body

        if (!name || !email || !phone || !password || !confirmpassword) {
            return res.status(400).json({ error: "All fields are required" })
        }

        if (password !== confirmpassword) {
            return res.status(400).json({ error: "Password does not match" })
        }

        const userExist = await userDB.findOne({ email })

        if (userExist) {
            return res.status(400).json({ error: "Email already exist" })
        }

        const hashedPassword = await hashPassword(password)
        const newUser = new userDB({
            name, email, phone, password: hashedPassword
        })

        const saved = await newUser.save()
        if (saved) {
            const token = createToken(saved._id)
            res.cookie("token", token)
            return res.status(200).json({ message: "User Created ..." })
        }

    } catch (error) {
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
        const userExist = await userDB.findOne({ email })
        if (!userExist) {
            return res.status(400).json({ error: "User not Found" })
        }
        const passwordMatch = await comparePassword(password, userExist.password)
        console.log(passwordMatch)
        if (!passwordMatch) {
            return res.status(400).json({ error: "password does not match" })
        }
        const token = createToken(userExist._id)
        res.cookie("token", token)
        return res.status(200).json({ message: "user login sucessfull", userExist })

    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "internal server error" })
    }
}



module.exports = {
    register,
    login
}