const mongoose=require('mongoose')

const productSchema=new mongoose.Schema({

    productId:Number,
    productName:String,
    productPrice:Number,
    productCategory:String
})


module.exports=mongoose.model("products",productSchema)