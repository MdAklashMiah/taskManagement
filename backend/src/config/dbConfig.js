const { default: mongoose } = require("mongoose");

const dbConnection = ()=>{
    mongoose.connect(`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.taly7jm.mongodb.net/${process.env.DB_USERNAME}?retryWrites=true&w=majority&appName=Cluster0`).then(()=>{
        console.log(`Database Connected Successfully`)
    }).catch((err)=>{
        console.log(err.message || "Database Connection Fail")
    })
}

module.exports = dbConnection;