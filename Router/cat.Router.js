import express from "express";
import { Category } from "../model/category.model.db.js";
import Hotel from "../model/hotel.db.js";
import upload from "../config/multer.upload.js";
const CatRouter = express.Router();

CatRouter.get("/", (req, res) => {  
    res.render("Categories/index");
});
CatRouter.get("/categories", (req, res) => { 
    res.render("Categories/addcateogery");
});

CatRouter.post("/addcateogery", (req, res) => { 
    const { name } = req.body;
   Category({ name }).save().then((data) => {
        res.end("Cateogery added successfully");
    }).catch((err) => {
        res.status(500).json({ message: err.message });
    });
});

CatRouter.get("/view_cateogery", (req, res) => { 
    Category.find().then((data) => {
        res.render("Categories/view_cateogery", { categories: data });
    }).catch((err) => {
        res.status(500).json({ message: err.message });
    });
     
});
//hotel router 
CatRouter.get("/hotel", (req, res) => { 
    res.render("Categories/hotel/add_hotel");
});

CatRouter.get("/room",(req,res)=>{
res.render("Categories/add_room");
});

CatRouter.post("/add_hotel", upload.single("file"), (req,res)=>{

    

const {
hotel_name,
city,
location,
short_desc,
long_desc,


}=req.body;

new Hotel({
hotel_name,
city,
location,
short_desc,
long_desc,
Image: req.file.path
}).save();

res.send("Hotel Added");

});


export default CatRouter;