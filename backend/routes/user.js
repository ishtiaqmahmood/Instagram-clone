const express = require('express');
const mongoose = require('mongoose');
const requireLogin = require('../middleware/requireLogin.js');
const router = express.Router();
const Post = mongoose.model("Post");
const User = mongoose.model("User");

router.get('/user/:id', requireLogin, async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id }).select("-password");
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        const posts = await Post.find({ postedBy: req.params.id })
            .populate("postedBy", "_id name");
        res.json({ user, posts });
    } catch (err) {
        return res.status(404).json({ error: "User not found" });
    }
});

router.put('/follow', requireLogin, async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.body.followId, {
            $push: { followers: req.user._id }
        }, {
            new: true
        });
        const result = await User.findByIdAndUpdate(req.user._id, {
            $push: { following: req.body.followId }
        }, { new: true }).select("-password");
        res.json(result);
    } catch (err) {
        return res.status(422).json({ error: err });
    }
});

router.put('/unfollow', requireLogin, async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.body.unfollowId, {
            $pull: { followers: req.user._id }
        }, {
            new: true
        });
        const result = await User.findByIdAndUpdate(req.user._id, {
            $pull: { following: req.body.unfollowId }
        }, { new: true }).select("-password");
        res.json(result);
    } catch (err) {
        return res.status(422).json({ error: err });
    }
});

router.put('/updatepic', requireLogin, async (req, res) => {
    try {
        const result = await User.findByIdAndUpdate(req.user._id, { $set: { pic: req.body.pic } }, { new: true });
        res.json(result);
    } catch (err) {
        return res.status(422).json({ error: "pic cannot post" });
    }
});

module.exports = router;
