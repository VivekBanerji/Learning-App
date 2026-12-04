const { register,login } = require('../../Controllers/adminController')

const adminRouter = require('express').Router()

adminRouter.post("/register",register)
adminRouter.post("/login",login)

module.exports = adminRouter