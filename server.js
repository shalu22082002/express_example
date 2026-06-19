const express = require("express")  

const app = express() 

app.get("/",(req,res)=>{
    res.json({
        message:"welcome to home page"
    }) ;
}) ;

app.get("/profile",(req,res)=>{
    res.json({
        message:"welcome to profile page"
    }) ;
}) ;

app.get("/about",(req,res)=>{
    res.json({
        message:"welcome to about page"
    }) ;

}) ;
app.post("/",(req,res)=>{
    console.log(res.body)
    res.json({
        message:"hy caipton i reciverd data"
    })
})

app.listen(5000,()=>{
    console.log("Welcome to Summer Training")
})