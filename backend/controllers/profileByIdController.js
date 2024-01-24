const asyncHandler = require("express-async-handler")
const Profile = require("../models/profileModel")


// @desc  Get Profile
// @route GET /api/profile/:id
// @access Public
const getProfile = asyncHandler( async (req,res) => {
    const profile = await Profile.findById(req.params.id)
    if(!profile){
        res.status(400)
        throw new Error("Profile not found")
    }
    res.status(200).json(profile)
})

module.exports = {
    getProfile
}