import axios from "axios";

const API_URL = 'https://hom-backend.vercel.app/api/profile/'

// Get user profile
const getProfile = async (profileId) => {
    const response = await axios.get(API_URL + profileId)
    return response.data
} 
const profileService = {
   getProfile
}

export default profileService
