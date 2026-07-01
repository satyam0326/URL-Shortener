const router = require('express').Router();
const bcrypt = require('bcrypt');
const userModel = require('../models/user.model');

router.post('/userregister', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existing = await userModel.findOne({ email });
        if (existing) {
            return res.json({ status: false, success: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userModel({ name, email, password: hashedPassword });
        await newUser.save();
        res.json({ status: true, success: "User Created Successfully" });
    } catch (error) {
        console.log(error);
        res.json({ status: false, success: "Something went wrong" });
    }
});

router.post('/userlogin', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ status: false, success: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ status: false, success: "Invalid password" });
        }
        res.json({ status: true, success: user });
    } catch (error) {
        console.log(error);
        res.json({ status: false, success: "Something went wrong" });
    }
});

module.exports = router;
