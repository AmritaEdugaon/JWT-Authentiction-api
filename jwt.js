const express =require("express");
const jwtAuth=require("jsonwebtoken");
const db=require("./db");
const router=express.Router();
const scret_key ="ramya";

//insert user
router.post("/register-email",(request,response)=>{
    const {name,email,password,phonenumber}=request.body;
    if(!name||!email||!password,!phonenumber){
        return response.status(400).json({message:"All fields are required"});
    }
    const checkEmailSql="SELECT * FROM userdetails WHERE email=?"
    db.query(checkEmailSql,[email],(error,request)=>{
        if(error){return response.status(500).json({error:error.message})};
        if(result.length>0){
            return response.status(409).json({
                message: "Student already registered"
            })
        }
    })
    const userData=[name,email,password,phonenumber];
    const insertUser="INSERT INTO userdetails(name,email,passwort,phonenumber)VALUES(?,?,?,?)";
    db.query(insertUser,userData,(error,result)=>{
        if(error){return response.status(500).json({error:error.message})};
        return response.status(201).json({message: "Data inserted successfully."})
    });
})
    
router.post("/login-email",(request,response)=>{
    const{email,password}=request.body;
    if(!email||!password){return response.status(400).json({message:"All feilds are requred"})};
    const checkEmail="SELECT * FROM userdetails WHERE email=? AND passwords=?";
    db.query(checkEmail,[email,password],(error,result)=>{
        if(error){return response.status(500).json({ "message":error.message });};
        if(result.length>0){return response.status(401).json({ message: "Invalid email or password." });};

        const user=result[0];
        const token=jwtAuth.sign(
            {id:user.id,email:user.email,password:user.password},
            scret_key,{expiresin:"1h"}
        );
        if (error) throw error;
        response.json({message: "Login successfully.",
          token:token,
            student: {
                name: student.name,
                email: student.email,
                phone: student.phone
            }
        });
    })

})

router.post("/login-phone",(request,response)=>{
    const{phonenumber,password}=request.body;
    if(!phonenumber||!password){return response.status(400).json({message:"All feilds are requred"})};
    const checkEmail="SELECT * FROM userdetails WHERE phonenumber=? AND passwords=?";
    db.query(checkEmail,[email,password],(error,result)=>{
        if(error){return response.status(500).json({ "message":error.message });};
        if(result.length>0){return response.status(401).json({ message: "Invalid email or password." });};

        const user=result[0];

        const token=jwtAuth.sign(
            {id:user.id,phone:user.phonenumber,password:user.password},
            scret_key,{expiresin:"1h"}
        );

        if (error) throw error;
        response.json({message: "Login successfully.",
          token:token,
            student: {
                name: student.name,
                email: student.email,
                phone: student.phone
            }
        });
    })

})

module.exports=router;