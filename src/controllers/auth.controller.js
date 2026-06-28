const User = require('../models/user.model');
const bcrypt = require('bcryptjs'); // 1. Bcrypt ko import kiya
const jwt = require('jsonwebtoken');
// 1. SIGNUP LOGIC
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Bhai sabhi fields bharna zaroori hai!" });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Bhai yeh email toh pehle se registered hai!" });
        }

        // 🔥 2. PASSWORD HASHING KA KHEL 🔥
        // Salt ek random string hoti hai jo password ko aur secure banati hai (10 rounds standard hai)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Naya User database me save karo (hashedPassword ke sath)
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword // Ab asli password nahi, khoofiya code save hoga!
        });

        res.status(201).json({
            message: "User registered safely!",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Signup me kuch gadbad hui", error: error.message });
    }
};

const login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({message : "Bhai email or password dono dalo"})
        }

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message : "Bhai email registered nhi hai"})
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message: "Bhai password glt hai"}) 
        }
        const token = jwt.sign(
            { id: user._id }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' } // Token 1 din tak valid rahega
        );

        res.status(200).json({
            message : "Login successfully ,maza aagya",
            token : token,
            user:{
                id :user._id,
                name : user.name,
                email : user.email

            }
        });

    }catch(error){
        res.status(500).json({message: "Login me kuch gadbad hui", error: error.message})
    }
}

const getUserProfile  = async(req, res)=>{
    try{
        if(!req.user){
            return res.status(404).json({message: "User nahi  mila bhai "})
        };
         res.status(200).json({
            id : req.user._id,
            name : req.user.name,
            email : req.user.email
         });

    }catch(error){
        res.status(500).json({message : "Profile lane me server par kuch gadbad hui"})
    }
};




module.exports = { signup, login, getUserProfile };