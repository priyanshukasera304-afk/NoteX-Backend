const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    title :{
        type: String,
        required: [true, "Bhai title dalna zroori hai"],
        trim : true
    },

    description : {
        type : String,
        required : [true, 'Bhai, Description khali nahi ho skta!']
    }
},{
    timestamps : true
});

const Note = mongoose.model('NoteApp', noteSchema);

module.exports = Note;