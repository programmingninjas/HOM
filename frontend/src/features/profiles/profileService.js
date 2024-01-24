import axios from "axios";

const API_URL = 'https://hom-backend.vercel.app/api/profiles/'

//create new profile

const createProfile = async (profileData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
  const response = await axios.post(API_URL, profileData, config)
  return response.data
}

// Get user profiles
const getProfiles = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }

  const response = await axios.get(API_URL, config)

  return response.data
}

// Delete Profile
const deleteProfile = async (profileId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }

  const response = await axios.delete(API_URL + profileId, config)

  return response.data
}

// Update Profile
const updateProfile = async (profileId,profileData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }

  const response = await axios.put(API_URL + profileId,profileData, config)

  return response.data
}

const profileService = {
  createProfile,
  getProfiles,
  deleteProfile,
  updateProfile
}

export default profileService
