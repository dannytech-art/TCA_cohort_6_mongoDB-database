const express = require('express')
// instantiating express
const app = express()

const port = 9948

// import db configuration 
require('./config/database')

// import router
const userRouter = require('./routes/userRouter')

// use bodyparser
app.use(express.json())

// using our routes
app.use(userRouter)

app.listen(port,()=>{
    console.log(`app is running on port:${port}`);
})