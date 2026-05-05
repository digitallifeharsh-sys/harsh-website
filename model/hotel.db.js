import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({

hotel_name:String,
city:String,
location:String,
short_desc:String,
long_desc:String,
Image:String,

});

export default mongoose.model("hotel",hotelSchema);