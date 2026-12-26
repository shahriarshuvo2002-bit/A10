import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { products, users } from "./seed.js";
dotenv.config();
const app=express();app.use(cors({origin:process.env.CLIENT_URL||"http://localhost:3000"}));app.use(express.json());
let dbConnected=false;
if(process.env.MONGODB_URI){mongoose.connect(process.env.MONGODB_URI).then(()=>{dbConnected=true;console.log("MongoDB connected")}).catch(e=>console.error("MongoDB connection failed; demo memory mode remains available:",e.message));}
app.get("/api/health",(req,res)=>res.json({ok:true,service:"PixelMart API",database:dbConnected?"connected":"demo-memory"}));
app.get("/api/products",(req,res)=>{let rows=[...products];const {q,category,sort,limit}=req.query;if(q){const s=String(q).toLowerCase();rows=rows.filter(p=>(p.name+" "+p.description+" "+p.category+" "+p.tags.join(" ")).toLowerCase().includes(s));}if(category)rows=rows.filter(p=>p.category===category);if(sort==="price_asc")rows.sort((a,b)=>a.price-b.price);if(sort==="price_desc")rows.sort((a,b)=>b.price-a.price);if(sort==="popular")rows.sort((a,b)=>b.totalSales-a.totalSales);res.json({products:rows.slice(0,Math.min(Number(limit)||rows.length,100)),total:rows.length,page:1,totalPages:1,pageSize:Number(limit)||rows.length});});
app.get("/api/products/:id",(req,res)=>{const product=products.find(p=>p._id===req.params.id);if(!product)return res.status(404).json({message:"Product not found"});res.json({product});});
app.post("/api/auth/login",(req,res)=>{const {email,password}=req.body||{};const user=users.find(u=>u.email===email&&u.password===password);if(!user)return res.status(401).json({message:"Invalid demo email or password"});res.json({user:{name:user.name,email:user.email,role:user.role}});});
app.post("/api/auth/register",(req,res)=>{const {name,email,password}=req.body||{};if(!name||!email||!password||password.length<6||!/[A-Z]/.test(password)||!/[a-z]/.test(password))return res.status(400).json({message:"Name, email and password (6+ chars with uppercase and lowercase) are required"});if(users.some(u=>u.email===email))return res.status(409).json({message:"Email already registered"});users.push({name,email,password,role:"Buyer"});res.status(201).json({message:"Registered"});});
app.post("/api/ai/recommendations",(req,res)=>{const q=String(req.body?.query||"").toLowerCase();const matches=products.filter(p=>(p.name+" "+p.category+" "+p.tags.join(" ")).toLowerCase().includes(q)).slice(0,4);res.json({recommendations:matches.length?matches:products.slice(0,3),note:process.env.AI_API_KEY?"Connect your selected AI provider here.":"Demo recommendation fallback; configure AI_API_KEY for live AI."});});
const port=process.env.PORT||5000;app.listen(port,()=>console.log(`PixelMart API running on ${port}`));
