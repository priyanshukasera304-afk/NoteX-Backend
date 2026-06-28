const Note  = require('../models/noteapp.model')

const createNote  = async(req, res)=>{
    try{
        const {title, description} = req.body;
        if(!title || !description){
            return res.status(400).json({message : "title and desciption both need"})
        }

        const newNote = await Note.create({
            title,
            description,
            user : req.user.id
        });

        res.status(201).json({
            success: true,
            message : "Note Created successfully",
            note : newNote
        });

    }catch(error){
        console.error("Create Note Error:", error);
        res.status(500).json({message : "Server me jhol hua note banate wqt"})
    }
};


const getNotes = async(req, res)=>{
    try{
        const notes = await Note.find({user: req.user.id}).sort({createdAt : -1})
        res.status(200).json({success: true,
            count : notes.length,
            notes
        });
    }catch(error){
        console.error("Get notes Error:", error);
        res.status  (500).json({message :"Server me jhol hua hai notes nikalte wqt"})
    };
}

const updateNote = async(req, res)=>{
    try{
        const{title, description} = req.body;
        const noteId = req.params.id;
        const note = await Note.findById(noteId);
        if(!note){
            return res.status(404).json({message : "Note not found"})
        }

        if(note.user.toString() != req.user.id){
            return res.status(401).json({message : "This is not your note don't try to edit it."})
        }

        note.title = title || note.title;
        note.description = description || note.description;
        const updateNote = await note.save();

        res.status(200).json({
            success : true,
            message : "Note updated successfully",
            note : updateNote
        });
    }catch(error){
        console.error("Update Note error: ", error);
        res.status(500).json({message : "Server me jholl hua note update kte wqt"})
    }

}


const deleteNote  = async(req, res)=>{
    try{
        const noteId = req.params.id;
        const note = await Note.findById(noteId);
        if(!note){
            return res.status(404).json({message : "Note not Found"})
        }
        if(note.user.toString() !== req.user.id){
            return res.status(401).json({message : "dont try to delete its not your note!"})
        }
        await note.deleteOne();
        res.status(200).json({
            success: true,
            message :"Note deleted sucessfully "
        });


    }catch(error){
        console.error("Delete note error :", error);
        res.status(500).json({message: "Server me jhol hau note udate wqt"})
    }   
};


module.exports = {createNote, getNotes, updateNote, deleteNote}