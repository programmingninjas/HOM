const mongoose = require('mongoose')

const statusSchema = mongoose.Schema({
    clientID:{
        type:String,
        required: [true,"Please add a name"]
    },
    paymentStatus:{
        type:Boolean,
        required: [true,"Please add a payment status"],
        default:false
    }
},{
    timestamps: true
})

module.exports = mongoose.model('Status',statusSchema)
