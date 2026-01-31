const express=require("express");
const app=express();
const cors=require("cors")
const mongoose=require("mongoose")
app.use(express.json());
app.use(cors())


async function connectdb(){
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/firstdatabase");
        console.log("DB is connected") 
    } catch (err) {
        console.log("error")       
    }
}


const UserSchema=new mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true,
    },
    password:String,
})

const usermodel=mongoose.model("usermodel",UserSchema);

app.post("/user",async(req,res)=>{
    const {name,email,password}=req.body;
    try {
        if(!name || !email || !password){
            return res.status(500).json({
            success:false,
            message:"please fill all the data"
        })
        }
        const findunique=await usermodel.findOne({email})
        if(findunique){
            return res.status(409).json({
                status:false,
                message:"Email already exists"
            })
        }
        // users.push({...req.body,id:users.length+1})
        // console.log(users) 
        const newUser=await usermodel.create({
            name,
            email,
            password,
        })
        
        return res.status(200).json({
            status:true,
            message:"User created successfully",
            newUser
        })
    } catch (err){
       return res.status(500).json({ 
        status:false,  
        message:"Some err occur"
       })
    }
})

app.get("/user",async (req,res)=>{
    try {
       const alluser=await usermodel.find({})
       if(!alluser){
         return res.status(404).json({
            status:false,
            message:"user not found",
         })
       }
       else{
        return res.status(200).json(alluser)
       }
    } catch (err){
       return res.status(500).json({
        status:false,
        message:"Some err occur"
       })
    }
})
app.get("/user/:id",async (req,res)=>{
    try {
          let {id}=req.params;
          console.log(id)
          const user = await usermodel.findById(id);
          console.log(user)
       if(!user){
         return res.status(404).json({
            status:false,
            message:"user not found"
         })
       }
       else{
        // const filteruser=users.filter(user=>user.id==id)
        return res.status(200).json({
            success:true,
            message:"user fetched successfully",
            user
        })   
       }
    } catch (err){
       return res.status(500).json({
        status:false,
        message:"Some err occur"
       })
    }
})

app.patch("/user/:id",async(req,res)=>{
    let {id}=req.params;
    const updatedUser = await usermodel.findByIdAndUpdate(id,req.body,{ new: true, runValidators: true }
).select("-password");

return res.status(200).json({
  success: true,
  user: updatedUser
});
})

app.delete("/user/:id",async (req,res)=>{

    try {
        let {id}=req.params
        const deleteUser=await usermodel.findByIdAndDelete(id)
        if(!deleteUser){
        return res.status(404).json({
            status:false,
            message:"the user is not found"
        })
    }else{
        return res.status(200).json({
            status:true,
            message:"user deleted successfully"
        })
    }
    }catch(err) {
         return res.status(500).json({
            status:true,
            message:"please try again"
        })
    }

    

})


// let blogs=[];

// app.post("/blogs", (req, res) => {
//     blogs.push({...req.body,id:blogs.length+1})
//    return res.json({"message":"blogs created successfully"})
// });

// app.get("/blogs",(req,res)=>{
//     const filterblogs=blogs.filter(blogs=>blogs.draft);
//     return res.json({filterblogs});

// })
// app.get("/blogs/:id",(req,res)=>{
//     const ids=req.params;
//     const filterbyid=blogs.filter(blogs=>blogs.id==ids)
//     return res.json({filterbyid})
// })
// app.patch("/blogs/:id",(req,res)=>{           // update
//     const {id}=req.params;
//     let index=blogs.findIndex(blog=>blog.id==id )
//     blogs[index]={...blogs[index], ...req.body}
//     // let updateblogs=blogs.map(blog=>blog.id==id?{...blogs[index],...req.body}:blog)
//     // console.log(blogs)
//     return res.json({"message":"blog update successfully"})
// }) 
// app.delete("/blogs/:id",(req,res)=>{
//     const {id}=req.params;
//     blogs=blogs.filter(blog=>blog.id!=id)
//     return res.json({"message":"the blogs is deleted"})

// })

app.listen(3000,()=>{
    console.log("the server is started")
    connectdb() 
})