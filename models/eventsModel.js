const mongoose=require("mongoose")

const eventSchema=new mongoose.Schema({
    eventName:{
        type:String,
        required:true,
        trim:true,
    },
    eventType:{
        type:String,
        enum:["Online","Offline","Both"]
    },
    startDate:{
        type:Date,
        required:true
    },
     endDate:{
        type:Date,
        required:true
    },
    imageUrl:{
        type:String,
        required:true

    },
    hostedBy:{
        type:String,
        required:true,
    },
    details:{
        type:String,
        required:true
    },
     address: {
    type: String,
    required: true,
  },
  price:{
    type:String,
    required:true
  },
speakers: [
    {
        image:{type:String},
      name: { type: String },
      position: { type: String },
    },
  ],
dressCode:{
    type:String,
    required:true,
},
ageRestriction:{
    type:Number,
    required:true
},
eventTags:{
    type:[String],
    required:true
}
},{timestamps:true})

const Event=mongoose.model("Event",eventSchema)

module.exports=Event
