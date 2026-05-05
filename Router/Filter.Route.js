import express from "express";
import { dataentry } from "../model/Userdetail.js";

const filterRouter = express.Router();

filterRouter.get("/", (req,res)=>{
 res.render("Filter/Mainpage");
});

filterRouter.get("/addhar", (req,res)=>{
 res.render("Filter/aadhar/index");
});


filterRouter.post("/addhar", async (req,res)=>{

try{

const aadhar = Number(req.body.aadhar);

const data = await dataentry.findOne({
 Aadhar_No: aadhar
});

console.log(data); // terminal me print

res.send(data || "No Record Found");

}
catch(err){
console.log(err);
res.send("Error");
}

});

filterRouter.get("/phone",(req,res)=>{
res.render("Filter/phone/index");
});

filterRouter.post("/phone", async(req,res)=>{

const phone = Number(req.body.phone);

const data = await dataentry.find({
 Phone_No: phone
});

console.log(data);

res.send(data);

});

filterRouter.get("/date",(req,res)=>{
 res.render("Filter/date/index");
});


filterRouter.post("/date", async(req,res)=>{

const {from,to} = req.body;

const data = await dataentry.find({
 Start_Date:{
   $gte: from,
   $lte: to
 }
});

console.log(data);

res.send(data);

});


export default filterRouter;