const mongoose = require('mongoose')

const gymSchema = new mongoose.Schema({
    exerciseName :{
        type: String,
        required: true
    },

    weight :{
        type: Number,
        required: true,

    }
}, {
    timestamps:true
})

const Gym = mongoose.model("Gym", gymSchema)

module.exports = Gym;