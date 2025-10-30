// const { default: mongoose } = require("mongoose")

// const connection=(async()=>{

//     try{

//         await mongoose.connect('mongodb://localhost:27017/db')
//         console.log('connection succefully')
//         console.log(mongoose.connection.readyState)


//     }catch (err){

//         console.log(err)
//         console.log('connection failed',err)
//         console.log(mongoose.connection.readyState)
//     }
// })

// connection()

// module.exports={connection}

const mongoose = require('mongoose')



const connection =mongoose.connect('mongodb://localhost:27017/db')
    .then(() => {
        console.log("Connection Successfully !!")
    }).catch((err) => {
        console.log(err)
        console.log("Faild to connect")
    })


module.exports = { connection }            