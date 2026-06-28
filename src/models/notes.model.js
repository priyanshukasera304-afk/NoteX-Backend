const mongoose = require('mongoose');
 const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title hona zaroori hai bhai !']
    },
    content: {
        type: String,
        required : true

    }
 },{
    timestamps : true
 })

 const Note = mongoose.model("Note", noteSchema);

// 3. Ise export kar do taaki Controller ise use kar sake
module.exports = Note;