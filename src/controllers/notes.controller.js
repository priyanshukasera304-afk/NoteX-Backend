const Note = require('../models/notes.model')

const CreateNote = async(req, res) =>{
    try{
        const {title, content} = req.body;
        if(!title || !content){
            return res.status(400).json({message: "Bhai content and title dono choose kro"})
        }

        const newNote = await Note.create({
            title : title,
            content : content
        })

        res.status(201).json({message: "Note saved successfully!", data: newNote})

    }

    catch(error){
        res.status(500).json({
            message: "Server error please check it!", error: error.message});
        
    }
}   

    const getAllNotes = async (req, res) => {
    try {
        // .find() bina kisi condition ke saare notes nikal kar de dega
        const notes = await Note.find();
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Data fetch nahi ho paya", error: error.message });
    }
};



module.exports = {CreateNote,getAllNotes}