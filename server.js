const express = require("express");
const cors = require('cors');
const dotenv = require("dotenv");
// const notesRoutes = require("./src/routes/notes.routes");
// Isko badal kar aisa kar do bhai:
const noteAppRoutes = require("./src/routes/noteapp.routes");
const gymRoutes = require("./src/routes/gym.routes");
const authRoutes = require("./src/routes/auth.routes")

const connectDB = require("./src/db/dbConnection") 

dotenv.config();
connectDB();


const app = express();
app.use(cors());

app.use(express.json());

app.get('/', (req,res)=>{
    res.send("Note API is Working fine!")
})
app.use('/api/notes', noteAppRoutes);       
app.use('/api/gym', gymRoutes);
app.use('/api/auth', authRoutes);



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});