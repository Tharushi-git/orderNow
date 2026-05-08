import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
           "mongodb://orderNow_db:Bkqf2-56-jaV-jN@ac-fyfo15x-shard-00-00.mpzmgaj.mongodb.net:27017,ac-fyfo15x-shard-00-01.mpzmgaj.mongodb.net:27017,ac-fyfo15x-shard-00-02.mpzmgaj.mongodb.net:27017/?ssl=true&replicaSet=atlas-gouxjs-shard-0&authSource=admin&appName=Cluster0"
    );
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

export default connectDB;