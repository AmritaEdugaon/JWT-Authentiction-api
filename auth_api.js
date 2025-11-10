const express=require("express");
const db=require("./db");
const router=express.Router();

//register user
router.post("/register-email",(request,response)=>{
    const {name,email,password,phonenumber}=request.body;
    const viewQuery="SELECT * FROM userdetails WHERE email=?";

    if(!name || !email || !password || !phonenumber)return response.status(404).json({"message":"All fields are required"});
    db.query(viewQuery,[email],(error,result)=>{
        if(error) return response.status(500).json({"error":error.message});
        if(result.length>0)return response.status(409).json({"message":"student is allready register"});
        
    });

    const userData=[name,email,password,phonenumber];
    const insertQuery="INSERT INTO userdetails (name,email,password,phonenumber) VALUES (?,?,?,?)";

    db.query(insertQuery,userData,(error,result)=>{
        if(error)return response.status(500).json({"error":error.message});
        response.status(201).json({
            "message":"insert user successfully",
            "id":result.insertId,
            name,
            email,
            phonenumber
        });
    })
});

//login with email or password
router.post("/login-email",(request,response)=>{
    const {email,password}=request.body;
    const userData=[email,password];

    const matchQuery="SELECT * FROM userdetails WHERE email=? AND password=?";
    db.query(matchQuery,userData,(error,result)=>{
        const students=result[0];

        if(error) return response.status(404).json({"error":error.message});
        response.status(200).json({message:"login successfully"});
    })
});

//login with phone or password
router.post("/login-phonenumber",(request,response)=>{
    const {phonenumber,password}=request.body;
    const userData=[phonenumber,password];
    
    const matchQuery="SELECT * FROM userdetails WHERE phonenumber=? AND password=?";
    db.query(matchQuery,userData,(error,result)=>{
        const students=result[0];
        if(error) return response.status(404).json({"error":error.message});
        response.status(200).json({message:"phone login successfully"});
    })
});

module.exports=router;