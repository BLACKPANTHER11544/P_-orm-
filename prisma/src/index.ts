import express from "express";

const app = express() ;

app.use(express.json()) ;

app.get("/:name", (req,res)=>{
    // dont use promtp as they aren't in node
    const {name }  = req.params; 
    res.json ({message: `hello ${name}, i am PRISMA_ORM`})
})
app.listen(8080,()=>{
    console.log("Listening to 8080")
})