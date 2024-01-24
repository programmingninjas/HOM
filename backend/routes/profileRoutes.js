const express = require('express')
const { protect } = require('../middleware/authMiddleware')
const { getProfiles, setProfile, updateProfile, deleteProfile } = require('../controllers/profileController')
const router = express.Router()

router.route("/").get(protect,getProfiles).post(protect,setProfile)
router.route("/:id").delete(protect,deleteProfile).put(protect,updateProfile)

module.exports = router