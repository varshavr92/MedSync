const mongoose = require('mongoose');

const patientSchema= new mongoose.Schema({
    regId:{type:Number, unique:true,required:true},//auto incremented id
    name : {type:String, required:true},
    email:{type:String, required:true, unique:true},
    phone:{type: String},
    dob:{type:Date, required:true},
    address:{type:String},
    date:{type:Date, default: Date.now()},
    bloodgrp:{type:String, required:true}
   

})

module.exports= mongoose .model("patients",patientSchema);