const bcrypt = require("bcrypt")

const hashPassword = async (password) => {
    const salt =await bcrypt.genSalt(5)
    const hashed =await bcrypt.hash(password, salt)
    return hashed;
}

const comparePassword =async (password, hashPassword)=>{
    const passwordMatch = await bcrypt.compare(password,hashPassword)
    return passwordMatch
}

module.exports = {hashPassword,comparePassword}
