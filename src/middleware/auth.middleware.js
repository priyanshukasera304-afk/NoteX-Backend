const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// 🔥 1. Yahan 'next' ko parameter me jodh diya hai
const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 🔥 2. Sahi tarika: space se todo aur phir index [1] ka token uthao
            token = req.headers.authorization.split(' ')[1];

            // Token ko verify karo
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Database se user nikal kar request me chipkao
            req.user = await User.findById(decoded.id).select('-password');

            // Agle function (controller) ko pass karo
            return next();

        } catch (error) {
            console.error("Token verification failed:", error);
            // 🔥 Tip: req.res.status nahi hota, direct res.status hota hai
            return res.status(401).json({ message: "Bhai entry nhi milegi, token kharab hai" });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Bhai entry nahi milegi, token kahan hai?" });
    }
};

module.exports = { protect };