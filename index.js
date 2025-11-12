const mongoose=require("mongoose")
const Events=require("./models/eventsModel")
// const fs=require("fs")
const express=require("express")
const {dbConnection}=require("./db/dbConnection")
const cors= require("cors")

dbConnection()

const app=express()
app.use(express.json())
app.use(cors())

//const jsondata=fs.readFileSync("events.json","utf-8")
//const eventsData=JSON.parse(jsondata)

// 
async function seedData(){
try {
    for(const eventData of eventsData){
        const newEvent=await new Events({
            eventName:eventData.eventName,
            eventType:eventData.eventType,
            startDate:eventData.startDate,
            endDate:eventData.endDate,
             imageUrl:eventData.imageUrl,
              hostedBy:eventData.hostedBy,
               details:eventData.details,
                   address:eventData.address,
                   price:eventData.price,
                   speakers:eventData.speakers,
                   dressCode:eventData.dressCode,
                   ageRestriction:eventData.ageRestriction,
                   eventTags:eventData.eventTags,



        })
        await newEvent.save()
        console.log(eventData.eventName)
    }
    console.log("successfull added data")
} catch (error) {
    console.log(error)
}
}

//seedData(eventsData)

// get by name of event

app.get("/events/:eventName",async(req,res)=>{
    try {
       const eName=req.params.eventName 
       if(eName){
        const data= await Events.findOne({eventName:eName})
        if(data){
            res.status(201).json({message:"found event successfully",data})
        }else{
            res.status(404).json({error:"Cant find event please wait"})
        }
       }else{
           res.status(400).json({error:"name cant fetch from url"}) 
       }
    } catch (error) {
        res.status(500).json({error:"some thing wrong in fetching the data",error}) 
        console.log(error)
    }
    

})

// get  all data of events
app.get("/events",async(req,res)=>{
    try {
       
      
        const data= await Events.find()
        if(data){
            res.status(201).json({message:"found event successfully",data})
        }else{
            res.status(404).json({error:"cant find event details please wait "})
        }
       
    } catch (error) {
        res.status(500).json({error:"some thing wrong in fetching the data",error}) 
        console.log(error)
    }
    

})
//  const PORT=3000
// app.listen(PORT,()=>{
//     console.log("server running in PORT:",PORT)
// })

module.exports = app;
