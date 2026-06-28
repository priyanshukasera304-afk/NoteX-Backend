        const mongoose = require('mongoose');
        const userSchema = new mongoose.Schema({
            name: {
                type : String,
                required: [true, "Bhai name dena Zroori hai"]
            },
            email: {
            type: String,
            required: [true, "Email bharna zaroori hai bhai!"],
            unique: true,
            trim: true,
            lowercase: true, // 🔥 Yeh humne jo controller me kiya tha, ab schema hi handle kar lega!
            match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Bhai, sahi email format dalo! (Jaise: example@gmail.com)"
    ] // 🔥 Yeh Regex rule `.co` jaise adhure domains ko turant block kar dega
},
        
            password: {
                type : String,
                required:[true],
                minlength:[6, "Password 6 character atleast hona chiye"],


            }
        }, {
            timestamps :true
        });

        const User = mongoose.model('User',userSchema );
        module.exports = User;