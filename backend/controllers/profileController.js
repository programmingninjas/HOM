const asyncHandler = require("express-async-handler")
const Profile = require("../models/profileModel")
const User = require("../models/userModel")

// @desc  Get Profiles
// @route Get /api/profiles
// @access Private

const getProfiles = asyncHandler( async (req,res) => {
    const profiles = await Profile.find({user:req.user.id})
    res.status(200).json(profiles)
})
// @desc  Set Profile
// @route Post /api/profiles
// @access Private
const setProfile = asyncHandler( async (req,res) => {
    if(!req.body){
        res.status(400)
        throw new Error("Please add a profile field")
    }
    const profile = await Profile.create({
        profile: req.body,
        user: req.user.id
    })
    res.status(200).json(profile)
})

// @desc  Update Profile
// @route Put /api/profiles/:id
// @access Private
const updateProfile = asyncHandler(async (req, res) => {
    try {
      const profileId = req.params.id;
      const profile = await Profile.findById(profileId);
  
      if (!profile) {
        res.status(404);
        throw new Error("Profile not found");
      }
  
      const user = req.user;
  
      if (!user) {
        res.status(401);
        throw new Error("User not found");
      }
  
      if (profile.user.toString() !== user.id) {
        res.status(401);
        throw new Error("User not authorized");
      }
      const updatedProfile = await Profile.findByIdAndUpdate(
        profileId,
        {'profile':req.body} ,
        { new: true }
      ); 
      res.status(200).json(updatedProfile);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

// @desc  Delete Profile
// @route delete /api/profiles/:id
// @access Private
const deleteProfile = asyncHandler( async (req,res) => {
    const profile = await Profile.findById(req.params.id)
    if(!profile){
        res.status(400)
        throw new Error("Profile not found")
    }
    const user = await User.findById(req.user.id)
    if(!user){
        res.status(401)
        throw new Error("User not found")
    }
    if (profile.user.toString()!==user.id){
        res.status(401)
        throw new Error("User not authorized")
    }
    await profile.deleteOne()
    res.status(200).json({id:req.params.id})
})

module.exports = {
    getProfiles,
    setProfile,
    updateProfile,
    deleteProfile
}