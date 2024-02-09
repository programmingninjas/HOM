import { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import { useNavigate, useParams } from 'react-router-dom';
import { FaUserEdit } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../features/profile/profileSlice';
import { updateProfile } from '../features/profiles/profileSlice';
import axios from 'axios';
import { toast } from 'react-toastify';
import imageCompression from 'browser-image-compression';

function EditProfile() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [caption, setCaption] = useState('');
    const [profileImage, setProfileImage] = useState(null);
    const [coverImage, setCoverImage] = useState(null);
    const [profileUploadProgress, setProfileUploadProgress] = useState(0);
    const [coverUploadProgress, setCoverUploadProgress] = useState(0);

    // Getting profile by id
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { profile, isLoading, isError, message } = useSelector((state) => (state.profile ? state.profile.profile : null));
    useEffect(() => {
        if (isError) {
            console.log(message);
        }
        dispatch(getProfile(id));
    }, [id, isError, message, dispatch]);

    const [editedProfile, setEditedProfile] = useState({
        memories: [],
        profile_image: '',
        cover_image: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        headline: '',
        title: '',
        quote: '',
        relationship: '',
        bio: '',
        birth_date: '',
        death_date: '',
        city: '',
        state: '',
    });

    useEffect(() => {
        if (profile) {
            // If the profile is available, set the initial state
            setEditedProfile({
                memories: profile.memories,
                profile_image: profile.profile_image,
                cover_image: profile.cover_image,
                first_name: profile.first_name,
                middle_name: profile.middle_name,
                last_name: profile.last_name,
                headline: profile.headline,
                title: profile.title,
                quote: profile.quote,
                relationship: profile.relationship,
                bio: profile.bio,
                birth_date: profile.birth_date,
                death_date: profile.death_date,
                city: profile.city,
                state: profile.state,
            });
        }
    }, [profile]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditedProfile((prevProfile) => ({ ...prevProfile, [name]: value }));
    };

    if (isLoading) {
        return <Spinner />;
    }
    const isFileValid = (file) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'video/mp4', 'video/webm'];

        if (!allowedTypes.includes(file.type)) {
            toast.error('Invalid file type. Please select an image (JPEG, PNG) or a video (MP4, WebM).');
            return false;
        }

        return true;
    };

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];

        if (file && isFileValid(file)) {
            switch (type) {
                case 'profile':
                    setProfileImage(file);
                    break;
                case 'cover':
                    setCoverImage(file);
                    break;
                case 'memory':
                    setSelectedFile(file);
                    break;
                default:
                    break;
            }
        }
    };

    const handleUpload = async (type) => {
        let selectedFileForUpload = null;
        let imagePathField = '';

        switch (type) {
            case 'profile':
                selectedFileForUpload = profileImage;
                imagePathField = 'profile_image';
                break;
            case 'cover':
                selectedFileForUpload = coverImage;
                imagePathField = 'cover_image';
                break;
            case 'memory':
                selectedFileForUpload = selectedFile;
                imagePathField = 'memories';
                break;
            default:
                break;
        }

        if (!selectedFileForUpload) {
            toast.error('Please select a valid image or video file');
            return;
        }

        // Check the file size
        let maxSizeKB = 100; // 100KB limit
        let fileSizeKB = selectedFileForUpload.size / 1024; // Convert file size to KB
        const imageRegex = /^image/;
        let compressedFile;
        if (fileSizeKB > maxSizeKB && imageRegex.test(selectedFileForUpload.type) ) {
            // Compressing image
            const options = {
                maxSizeMB: 0.1,
                maxWidthOrHeight: 1024,
                useWebWorker: true,
            };

            compressedFile = await imageCompression(selectedFileForUpload, options);          
        }
        else{
            compressedFile = selectedFileForUpload
        }

        // Check the file size again
        maxSizeKB = 100; // 100KB limit
        fileSizeKB = compressedFile.size / 1024; // Convert file size to KB
        if (fileSizeKB > maxSizeKB) {
            toast.error('File size exceeds the limit (100KB). Please choose a smaller file.');
            return;
        }

        const formData = new FormData();
        formData.append('image', compressedFile);

        try {
            const response = await axios.post('https://hom-backend.vercel.app/api/upload', formData, {
                onUploadProgress: (progressEvent) => {
                    const progress = Math.round((progressEvent.loaded / progressEvent.total) * 100);
                    if (type === 'profile') {
                        setProfileUploadProgress(progress);
                    } else if (type === 'cover') {
                        setCoverUploadProgress(progress);
                    } else {
                        setUploadProgress(progress);
                    }
                },
            });
            // Update the corresponding image path in the state
            if (imagePathField !== 'memories') {
                setEditedProfile((prevProfile) => ({
                    ...prevProfile,
                    [imagePathField]: response.data.filePath,
                }));
            } else {
                setEditedProfile((prevProfile) => ({
                    ...prevProfile,
                    memories: [
                        ...prevProfile.memories,
                        { path: response.data.filePath, caption: caption },
                    ],
                }));
            }
        } catch (error) {
            console.error('Error uploading file', error);
        }
    };

    const handleDeleteMemory = (index) => {
        // Create a copy of the memories array
        const updatedMemories = [...editedProfile.memories];

        // Remove the memory at the specified index
        updatedMemories.splice(index, 1);

        // Update the editedProfile state with the new memories array
        setEditedProfile((prevProfile) => ({
            ...prevProfile,
            memories: updatedMemories,
        }));
    };


    const handleCaptionChange = (e) => {
        setCaption(e.target.value);
    };

    const handleUpdateProfile = () => {
        console.log({
            profileId: id,
            profileData: editedProfile
        })
        dispatch(updateProfile({
            profileId: id,
            profileData: editedProfile
        }));
        navigate('/profile/' + id)
    }
    return profile ? (
        <div className='container my-5 pt-5'>
            <section className='form d-flex flex-column justify-content-evenly login-container'>
                <h1 className='text-center'>
                    <FaUserEdit /> Edit Profile
                </h1>
               {/* Upload Profile Image */}
               <div className="form-group my-4">
                    <label htmlFor="profileImage">Upload Profile Image</label>
                    {profileUploadProgress > 0 && (
                        <div className="progress my-3">
                            <div
                                className={`progress-bar ${
                                    profileUploadProgress === 100 ? 'bg-success' : 'bg-info'
                                }`}
                                role="progressbar"
                                style={{ width: `${profileUploadProgress}%` }}
                                aria-valuenow={profileUploadProgress}
                                aria-valuemin="0"
                                aria-valuemax="100"
                            >
                                {`${profileUploadProgress}%`}
                            </div>
                        </div>
                    )}
                    <input
                        type="file"
                        className="form-control-file"
                        id="profileImage"
                        onChange={(e) => handleFileChange(e, 'profile')}
                    />
                    <button
                        type="button"
                        className="btn btn-warning mb-3"
                        onClick={() => handleUpload('profile')}
                    >
                        Upload Profile Image
                    </button>
                </div>

                {/* Upload Cover Image */}
                <div className="form-group my-4">
                    <label htmlFor="coverImage">Upload Cover Image</label>
                    {coverUploadProgress > 0 && (
                        <div className="progress my-3">
                            <div
                                className={`progress-bar ${
                                    coverUploadProgress === 100 ? 'bg-success' : 'bg-info'
                                }`}
                                role="progressbar"
                                style={{ width: `${coverUploadProgress}%` }}
                                aria-valuenow={coverUploadProgress}
                                aria-valuemin="0"
                                aria-valuemax="100"
                            >
                                {`${coverUploadProgress}%`}
                            </div>
                        </div>
                    )}
                    <input
                        type="file"
                        className="form-control-file"
                        id="coverImage"
                        onChange={(e) => handleFileChange(e, 'cover')}
                    />
                    <button
                        type="button"
                        className="btn btn-warning mb-3"
                        onClick={() => handleUpload('cover')}
                    >
                        Upload Cover Image
                    </button>
                    </div>
                <form>
                    <div className='row mt-5'>
                        <div className='form-group col-md-4'>
                            <label htmlFor="first_name" className="form-label">First Name</label>
                            <input type='text' className='form-control' id='first_name' name='first_name' value={editedProfile.first_name} placeholder='First Name' onChange={handleInputChange} />
                        </div>
                        <div className='form-group col-md-4'>
                            <label htmlFor="middle_name" className="form-label">Middle Name</label>
                            <input type='text' className='form-control' id='middle_name' name='middle_name' value={editedProfile.middle_name} placeholder='Middle Name' onChange={handleInputChange} />
                        </div>
                        <div className='form-group col-md-4'>
                            <label htmlFor="last_name" className="form-label">Last Name</label>
                            <input type='text' className='form-control' id='last_name' name='last_name' value={editedProfile.last_name} placeholder='Last Name' onChange={handleInputChange} />
                        </div>
                    </div>
                    <div className='row'>
                        <div className='form-group col-md-6'>
                            <label htmlFor="title" className="form-label">Title</label>
                            <input type='text' className='form-control' id='title' name='title' value={editedProfile.title} placeholder='Title' onChange={handleInputChange} />
                        </div>
                        <div className='form-group col-md-6'>
                            <label htmlFor="relationship" className="form-label">Relationship</label>
                            <input type='text' className='form-control' id='relationship' name='relationship' value={editedProfile.relationship} placeholder='Relationship' onChange={handleInputChange} />
                        </div>
                    </div>
                    <div className='form-group'>
                        <label htmlFor="headline" className="form-label">Headline</label>
                        <input type='text' className='form-control' id='headline' name='headline' value={editedProfile.headline} placeholder='In loving memory of...' onChange={handleInputChange} />
                        <div id="headlineinfo" className="form-text">This headline is the one that shows above the name of the person. If this field is null, this won’t be added.</div>
                    </div>
                    <div className='form-group'>
                        <label htmlFor="bio" className="form-label">Bio</label>
                        <input type='text' className='form-control' id='bio' name='bio' value={editedProfile.bio} placeholder='Bio' onChange={handleInputChange} />
                        <div className='form-text'>About the deceased</div>
                    </div>
                    <div className='row'>
                        <div className='form-group col-md-6'>
                            <label htmlFor="birth_date" className="form-label">Birth Date</label>
                            <input type='text' className='form-control' id='birth_date' name='birth_date' value={editedProfile.birth_date} placeholder='dd-mm-yyyy' onChange={handleInputChange} />
                        </div>
                        <div className='form-group col-md-6'>
                            <label htmlFor="death_date" className="form-label">Death date</label>
                            <input type='text' className='form-control' id='death_date' name='death_date' value={editedProfile.death_date} placeholder='dd-mm-yyyy' onChange={handleInputChange} />
                        </div>
                    </div>
                    <div className='row'>
                        <div className='form-group col-md-6'>
                            <label htmlFor="city" className="form-label">City</label>
                            <input type='text' className='form-control' id='city' name='city' value={editedProfile.city} placeholder='City' onChange={handleInputChange} />
                        </div>
                        <div className='form-group col-md-6'>
                            <label htmlFor="state" className="form-label">State</label>
                            <input type='text' className='form-control' id='state' name='state' value={editedProfile.state} placeholder='State' onChange={handleInputChange} />
                        </div>
                    </div>
                    <div className='form-group'>
                        <label htmlFor="quote" className="form-label">Quote</label>
                        <input type='text' className='form-control' id='quote' name='quote' value={editedProfile.quote} placeholder="&quot; Don't cry because it's over, Smile because it happened. &quot; - Ayan Khan" onChange={handleInputChange} />
                        <div className='form-text'>This quote is the one that shows below the name of the person. If this field is null, this won’t be added.</div>
                    </div>
                    <div className='form-group text-center'>
                        <button type='button' className='btn btn-warning mt-3' onClick={handleUpdateProfile}>
                            Update Profile
                        </button>
                    </div>
                </form>
            </section>
            <div className="form-group my-4">
                <label htmlFor="image">Choose a memory</label>
                {uploadProgress > 0 && (
                    <div className="progress my-3">
                        <div
                            className={`progress-bar ${uploadProgress === 100 ? 'bg-success' : 'bg-info'}`}
                            role="progressbar"
                            style={{ width: `${uploadProgress}%` }}
                            aria-valuenow={uploadProgress}
                            aria-valuemin="0"
                            aria-valuemax="100"
                        >
                            {`${uploadProgress}%`}
                        </div>
                    </div>
                )}
                <input type="file" className="form-control-file" id="image" onChange={(e) => handleFileChange(e, 'memory')} />
            </div>
            <div className="form-group my-4">
                <label htmlFor="caption">Caption</label>
                <input type="text" className="form-control" id="caption" value={caption} onChange={handleCaptionChange} />
            </div>
            <button type="button" className="btn btn-warning mb-3" onClick={() => handleUpload('memory')}>
                Upload
            </button>
            {editedProfile.memories.length > 0 && (
                <div className="mt-4">
                    <h5>Memories:</h5>
                    <div className="row">
                        {editedProfile.memories.map((memory, index) => (
                            <div className="col-md-3" key={index}>
                                {memory.path.endsWith('.mp4') || memory.path.endsWith('.webm') ? (
                                    // Render video tag for video files
                                    <video width="100%" height="auto" controls>
                                        <source src={`https://houseofmemories.blob.core.windows.net/${memory.path}`} type="video/mp4" />
                                        Your browser does not support the video tag.
                                    </video>
                                ) : (
                                    // Render image tag for image files
                                    <img src={`https://houseofmemories.blob.core.windows.net/${memory.path}`} alt={`Uploaded File ${index + 1}`} className="img-fluid" />
                                )}
                                <p>{memory.caption}</p>
                                <button className='btn btn-warning my-3' onClick={() => handleDeleteMemory(index)}>Delete</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            <br />
        </div>
    ) : (
        <Spinner />
    );
}

export default EditProfile
