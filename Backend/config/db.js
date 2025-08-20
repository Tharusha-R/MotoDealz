const mongoose = require("mongoose");

module.exports = () => {
  const connectionParams = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  };
  try {
    mongoose.connect(process.env.DBURL,connectionParams);
    console.log("Connected to database Succesfully");  
  } catch (error) {
    console.log(error);
    console.log("could not connect to databse");
  }

};