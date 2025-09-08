const express=require('express');

const app=express();

app.head('/harika',(req,res)=>{
    res.send("hello world")
})

app.listen(3000,()=>{
    console.log("Server is running")
});