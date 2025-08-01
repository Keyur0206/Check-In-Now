const mongoose=require("mongoose")

const initData=require("./data.js")
const Listing=require("../models/listing.js");


const MONGO_URL='mongodb://127.0.0.1:27017/checkinnow'

async function main() {
await mongoose.connect(MONGO_URL);
}
//
//
main().then((res)=>{
   console.log(`connection Successfull`);
}).catch((err)=>{
 console.log(err);
})

const initdb=async()=>{
    await Listing.deleteMany({})
    initData.data=initData.data.map((obj)=>({...obj,owner:"6821eff91c2c913a8fa4dd42"}))
    await Listing.insertMany(initData.data)
    console.log("data saved");
    
}

initdb()

