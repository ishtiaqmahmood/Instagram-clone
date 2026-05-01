const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/keys.js');
const requireLogin = require('../middleware/requireLogin.js');

const router = express.Router();
const User = mongoose.model("User");

router.post('/signup', async (req, res) => {
    const { name, email, password, pic } = req.body;
    if (!email || !password || !name) {
        return res.status(422).json({ error: "Please add all the fields" });
    }
    try {
        const savedUser = await User.findOne({ email: email });
        if (savedUser) {
            return res.status(422).json({ error: "user already exists with that email" });
        }
        const hashedpassword = await bcrypt.hash(password, 12);
        const user = new User({
            email,
            password: hashedpassword,
            name,
            pic
        });
        await user.save();
        res.json({ message: "saved successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

router.post('/signin', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(422).json({ error: "please add email or password" });
    }
    try {
        const savedUser = await User.findOne({ email: email });
        if (!savedUser) {
            return res.status(422).json({ error: "Invalid Email or Password" });
        }
        const doMatch = await bcrypt.compare(password, savedUser.password);
        if (doMatch) {
            const token = jwt.sign({ _id: savedUser._id }, JWT_SECRET);
            const { _id, name, email, followers, following, pic } = savedUser;
            res.json({ token, user: { _id, name, email, followers, following, pic } });
        } else {
            return res.status(422).json({ error: "Invalid Email or Password" });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;
