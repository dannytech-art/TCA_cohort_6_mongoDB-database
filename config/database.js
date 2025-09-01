// import mongoose
const mongoose = require('mongoose');
// import dotenv
require('dotenv').config()

const DB = process.env.MONGODB_CONNECTION
// connect to DB
mongoose.connect(DB).then(()=>{
    console.log('db connected');
}).catch((err)=>{
    console.log(`Error connecting to db:${err.message}`);
})

