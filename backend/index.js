const express = require("express");
require('dotenv').config()
const dbConnection = require("./src/config/dbConfig");
const router = require("./src/routes");
const app = express();
const port = process.env.PORT || 4000

app.use(express.json())

//database connection
dbConnection()
//router middleware
app.use(router)

app.listen(port, ()=>{
    console.log(`Server is Running Port: ${port}`)
})

