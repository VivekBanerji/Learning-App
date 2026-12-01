require("node:dns").setServers(["8.8.8.8", "1.1.1.1"]) 
require("node:dns").setDefaultResultOrder("ipv4first")
require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const apiRouter = require("./Routes")
const cookieparser = require("cookie-parser")

const app = express()
app.use(cors())
app.use(express.json())
app.use("/api", apiRouter)
app.use(cookieparser())

mongoose
    .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
    .then(() => {
        console.log("DB connected successfully")
        app.listen(4000, () => console.log("server is Live on port 4000"))
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err.message)
    })