import { connect } from "mongoose";

export default async () => {
  const connectionParams = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  };

  try {
    await connect(process.env.DBURL, connectionParams); // ✅ await the promise
    console.log("Connected to database successfully");  
  } catch (error) {
    console.error("Could not connect to database:", error);
  }
};
