const mysql=require("mysql2");
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"auth_demo"
});

db.connect((error)=>{
    if(error){
        console.log("database connection feild"+error);
    }
    else{
        console.log("databse connected successfully");
    }
})

module.exports=db;