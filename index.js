const express=require('express')
const app=express()


app.use(express.static('public/'))

app.use(express.urlencoded({extended:true}))


app.use(express.json())


var url=require('url')

const connection = require('./config/db')

const user = require('./model/productSchema')



app.get('/',(req,res)=>{

    // res.send("welcome")

    res.render('form.ejs')
})

app.post('/saveform',async(req,res)=>{

    try{

         const result = new products(req.body)
                await result.save()
        
                console.log("Data Inserted Successfully ✅")
                
        
                res.redirect('/productdata')

    }
    catch(err){


        console.log('Faild To Insert ', err)
        res.status(500).send("Data Faild To Insert ❌")


    }
    
    
})



app.get('/productdata', async (req, res) => {

   

    try {
        const result = await products.find()
        console.log(result)
        



        const obj = { data: result }
        res.render("productdata.ejs", obj)



    } catch (err) {
        console.log(err)
        res.status(500).send("Internal Server Error")

    }

})

const PORT=3000


app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}/`)
})