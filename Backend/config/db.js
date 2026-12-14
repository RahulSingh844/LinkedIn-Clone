import mongoose from "mongoose";

const connectDb = async()=>{
    try{
        mongoose.connect(process.env.MONGODB_URL)
        console.log("MongoDb is connected");
    }
    catch(error){
        console.log(`MongoDB connection failed ${error.message}`);
    }
}
export default connectDb;