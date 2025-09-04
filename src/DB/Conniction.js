import mongoose from "mongoose";

const ConnecteDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL , {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("Connected to MongoDB");
        
        
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};

export default ConnecteDB