const mongoose=require("mongoose");

require("dotenv").config()

const mongoUri=process.env.MONGOURL

const dbConnection=async()=>{
    try {
      await mongoose.connect(mongoUri)  
      console.log("connection successfull")
    } catch (error) {
        console.error("error",error)
    }
    
}

module.exports={dbConnection}


