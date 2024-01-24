import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import profileService from './profileService'

const initialState = {
    profiles:[],
    isError: false,
    isSuccess:false,
    isLoading:false,
    message:''
}

// Create new profile
export const createProfile = createAsyncThunk('profiles/create',async (profileData,thunkAPI)=>{
    try {
        const token = thunkAPI.getState().auth.user.token
        return await profileService.createProfile(profileData,token)
        
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString()
        return thunkAPI.rejectWithValue(message)
    }
})

// Get user profiles
export const getProfiles = createAsyncThunk(
    'profiles/getAll',
    async (_, thunkAPI) => {
      try {
        const token = thunkAPI.getState().auth.user.token
        return await profileService.getProfiles(token)
      } catch (error) {
        const message =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString()
        return thunkAPI.rejectWithValue(message)
      }
    }
  )

// Delete user profile
export const deleteProfile = createAsyncThunk(
    'profiles/delete',
    async (id, thunkAPI) => {
      try {
        const token = thunkAPI.getState().auth.user.token
        return await profileService.deleteProfile(id, token)
      } catch (error) {
        const message =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString()
        return thunkAPI.rejectWithValue(message)
      }
    }
  )

//Update Profile
export const updateProfile = createAsyncThunk(
  'profiles/update',
  async ({ profileId, profileData }, thunkAPI) => {
    console.log('Updating profile:', profileId, profileData);
    try {
      const token = thunkAPI.getState().auth.user.token
      return await profileService.updateProfile(profileId, profileData, token)
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString()
      return thunkAPI.rejectWithValue(message)
    }
  }
)

export const profilesSlice = createSlice({
    name:'profiles',
    initialState,
    reducers:{
        reset: (state) => initialState
    },
    extraReducers:(builder)=>{
        builder
        .addCase(createProfile.pending,(state)=>{
            state.isLoading = true
        })
        .addCase(createProfile.fulfilled,(state,action)=>{
            state.isLoading = false
            state.isSuccess = true
            state.profiles.push(action.payload)
        })
        .addCase(createProfile.rejected,(state,action)=>{
            state.isLoading = false
            state.isError = true
            state.message = action.payload
        })
        .addCase(getProfiles.pending, (state) => {
            state.isLoading = true
          })
          .addCase(getProfiles.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.profiles = action.payload
          })
          .addCase(getProfiles.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
          })
          .addCase(deleteProfile.pending, (state) => {
            state.isLoading = true
          })
          .addCase(deleteProfile.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.profiles = state.profiles.filter(
              (profile) => profile._id !== action.payload.id
            )
          })
          .addCase(deleteProfile.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
          })
          .addCase(updateProfile.pending, (state) => {
            state.isLoading = true
          })
          .addCase(updateProfile.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            // Replace the updated profile in the profiles array
            const updatedProfileIndex = state.profiles.findIndex(profile => profile._id === action.payload._id);
            if (updatedProfileIndex !== -1) {
              state.profiles[updatedProfileIndex] = action.payload;
            }
          })
          .addCase(updateProfile.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.payload
          })
    }
})

export const {reset} = profilesSlice.actions
export default profilesSlice.reducer