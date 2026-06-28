const express = require("express");
const router = express.Router();

const GymController = require("../controllers/gym.controller")

router.post('/add', GymController.addWorkout)
router.get('/know', GymController.getWorkout)
router.delete('/delete/:id', GymController.deleteworkout)
router.put('/update/:id', GymController.updateWorkout);

module.exports = router;