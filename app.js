const express =require("express");
const db=require("./db");
const app=express();
 
app.use(express.json());


//import flie
const authApi=require("./auth_api");
const jwtApi=require("./jwt");
//use

app.use("/user",authApi);
app.use("/userAuth",jwtApi);


app.listen(3000,()=>{
    console.log("my server is running on http://localhost:3000");
});