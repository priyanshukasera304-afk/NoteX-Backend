const Gym = require('../models/gym.model');
const Note = require('../models/notes.model');

const addWorkout  = async(req,res)=>{
    try{
        const {exerciseName,weight}  = req.body;
        if(!exerciseName || !weight){
            return res.status(400).json({message: "Please enter exercisename and weight"})
        }

        const GymData = await Gym.create({
            exerciseName : exerciseName,
            weight: weight,
        })
         res.status(201).json({message: "Gym Data saved successfully!", data: GymData})
   

    }

        catch(error){
        res.status(500).json({
            message: "Server error please check it!", error: error.message});
        
    }



}

const getWorkout = async(req, res)=>{
    try{
        const workouts = await Gym.find()
        res.status(200).json(workouts)
    }

       catch (error) {
        res.status(500).json({ message: "Data fetch nahi ho paya", error: error.message });
    
}
}


const deleteworkout = async(req, res)=>{
    try{
        const {id} = req.params;
        const deletedWorkout = await Gym.findByIdAndDelete(id);

        if(!deletedWorkout){
            return res.status(404).json({message: "Bhai id nhi mili"})
        }

        res.status(200).json({message: "Workout deleted successfully" ,data: deletedWorkout})
    }
    catch (error) {
        res.status(500).json({ message: "Delete karne me kuch gadbad hui", error: error.message });
    }
}


// 4. Workout Update Karne Ka Logic
const updateWorkout = async (req, res) => {
    try {
        const { id } = req.params;
        const { exerciseName, weight } = req.body;

        // findByIdAndUpdate database me entry dhoondh kar use naye data se badal deta hai
        // { new: true } lagane se hume updated data wapas milta hai response me
        const updatedWorkout = await Gym.findByIdAndUpdate(
            id,
            { exerciseName, weight },
            { new: true }
        );

        if (!updatedWorkout) {
            return res.status(404).json({ message: "Bhai, update karne ke liye is ID ka koi workout nahi mila!" });
        }

        res.status(200).json({ message: "Workout updated successfully!", data: updatedWorkout });

    } catch (error) {
        res.status(500).json({ message: "Update karne me kuch gadbad hui", error: error.message });
    }
};

module.exports = {addWorkout, getWorkout, deleteworkout, updateWorkout}