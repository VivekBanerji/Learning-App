const { register } = require('../../Controllers/userController')

const userRouter =  require('express').Router()





userRouter.post("/register",register)

module.exports = userRouter