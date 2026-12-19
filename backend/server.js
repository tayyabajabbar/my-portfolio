require("dotenv").config();
const express=require("express");
const cors=require("cors");


const { createClient } = require("@supabase/supabase-js");
console.log("URL ki value:", process.env.SUPABASE_URL);
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);



const app=express();

// Middleware
app.use(cors());//frontend k backend s bt krna dy g
app.use(express.json());//kjson fotrmart prhna k luya



// route 
app.get("/",(req,res)=>{
    res.send("Backned is running");
})
// conatct from k route
app.post("/contact",async(req,res)=>{

    const{name,email,subject,message}=req.body;
    //  koi field khli n h
    if(!name||!email||!subject||!message){
     return res.status(400).json({success:false, error:"all fileds are neccessary"})
    }

    // supabase k meaasge table m save krna k lya
    const {error} =await supabase
    .from("messages")
    .insert([{name,email,subject,message}]);

    if(error){
        console.log(error);
        return res.status(500).json({success:false,error:"Message not saves"});
    }
    return res.status(201).json({success:true,message:"message has been sent"});
});
const PORT=process.env.PORT||5000

// apna comouter pr hclana k lya 
if(require.main===module){
  
  app.listen(PORT,()=>{
  console.log(`Server is running on http://localhost:${PORT}`);
})
}

// vercel k lya 
module.exports=app;

