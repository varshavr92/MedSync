const mongoose = require("mongoose")

const appointmentSchema = new mongoose.Schema({
    patientId:{ type:mongoose.Schema.Types.ObjectId, ref: "patients" ,required: true},
    doctorId :{ type: mongoose.Schema.Types.ObjectId, ref:"Doctor", required : true},
    appointmentDate : {type:Date , required : true},
    appointmentTime :{type : String , required : true},
    regFee :{type :Number , default :50},
    consultFee :{type : Number , default : 250},
    total :{type : Number , required : true},
    consulted:{type:Boolean, default:false},
    tokenNumber: { type: Number, required: true },
    createdAt: {type : Date , default : Date.now()}
    


})

module.exports = mongoose.model("appointments", appointmentSchema)