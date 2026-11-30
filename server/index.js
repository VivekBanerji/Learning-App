const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(express.json())
const { MongoClient } = require("mongodb");
const apiRouter = require("./Routes")

const client = new MongoClient("mongodb+srv://vivek8301banerji_db_user:SP51XXFpKiDZRI4e@learning.vwcvo2i.mongodb.net/");

async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("You successfully connected to MongoDB!");
        return client;
    } catch (err) {
        console.dir(err);
    }
}

// Call this only when your application terminates
async function disconnectFromMongoDB() {
    await client.close();
}


app.use("api",apiRouter)
app.listen(4000, () => {
    console.log('server is Live on port 4000')
})

