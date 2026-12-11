import mongoose from "mongoose";
import envVariable from "./env.js";

const connectToDb = async () => {
    try {
        await mongoose.connect(envVariable.MONGO_URI)
        console.log("db connect");
    } catch (err) {
        console.log(err)
        throw err
    }
}

export default connectToDb