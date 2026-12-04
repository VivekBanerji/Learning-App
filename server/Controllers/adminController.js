const adminDB = require("../Models/adminModel");
const { createToken } = require("../Utilities/generateToken");
const { hashPassword, comparePassword } = require("../Utilities/passwordUtilities");

const register = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const alreadyExist = await adminDB.findOne({ email });
        if (alreadyExist) {
            return res.status(400).json({ error: "Email already exists" });
        }

        const hashedPassword = await hashPassword(password);
        const newAdmin = new adminDB({
            email,
            password: hashedPassword // Fixed: use hashedPassword variable
        });

        const saved = await newAdmin.save();
        if (saved) {
            const token = createToken(saved._id, "admin");
            res.cookie("token", token, { httpOnly: true });
            const { password: _, ...adminData } = saved.toObject();
            return res.status(201).json({ message: "Admin created", admin: adminData });
        }
    } catch (error) { 
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "Internal server error" });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const adminExist = await adminDB.findOne({ email });
        if (!adminExist) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const passwordMatch = await comparePassword(password, adminExist.password);
        if (!passwordMatch) {
            return res.status(401).json({ error: "Invalid password" });
        }

        const token = createToken(adminExist._id, "admin");
        res.cookie("token", token, { httpOnly: true });

        const { password: _, ...adminData } = adminExist.toObject();
        return res.status(200).json({ message: "Admin login successful", adminExist: adminData });
    } catch (error) {
        console.log(error);
        res.status(error.status || 500).json({ error: error.message || "Internal server error" });
    }
};

module.exports = {
    register,
    login
};