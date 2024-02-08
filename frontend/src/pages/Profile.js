import { useEffect,useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../features/profile/profileSlice';
import QrCode from '../components/QrCode';
import { toast } from 'react-toastify';

function Profile() {
  // Getting profile by id
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profile, isLoading, isError, message } = useSelector((state) => state.profile.profile);
  const userId = useSelector((state) => (state.auth.user ? state.auth.user._id : null));
  const profileUserId = useSelector((state) => state.profile.profile.user);
  //Screen Size Effect
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const isSmall = window.matchMedia('(max-width: 600px)').matches;
      setIsSmallScreen(isSmall);
    };

    // Initial check
    handleResize();

    // Listen for window resize events
    window.addEventListener('resize', handleResize);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  // Getting profile by id
  useEffect(() => {
    if (isError) {
      toast.error(message);
    }
    dispatch(getProfile(id));
  }, [id, isError, message, dispatch]);
  if (isLoading) {
    return <Spinner />;
  }
  const redirectToEdit = () => {
    navigate('/editprofile/' + id)
  }

  return profile ? (
    <div className="container my-5 pt-5">
      <div className="card">
        <div className="d-flex p-3">
          <div className="flex-grow-1 col-md-8">
            <img
              className="card-img-top w-100 mb-3 img-fluid"
              alt="Cover"
              style={{ height: '200px',objectFit:'cover' }}
              src={`https://houseofmemories.blob.core.windows.net/${profile.cover_image}`}
            />
            <div className="d-flex flex-row justify-content-around align-items-center">
              <div className="rounded-circle overflow-hidden mb-3" style={{ width: `${isSmallScreen?'150px':'200px'}`, aspectRatio:'1/1' }}>
                <img
                  className="img-fluid"
                  src={`https://houseofmemories.blob.core.windows.net/${profile.profile_image}`}
                  alt="Profile"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', }}
                />
              </div>
              <div className='mt-5'>
                <QrCode id={`https://hom-frontend.vercel.app/profile/${id}`} isSmallScreen={isSmallScreen} />
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className='text-center mt-2'>
            <p>{profile.headline}</p>
            <h2>{profile.title}</h2>
            <h1 className="card-title">
              {`${profile.first_name} ${profile.middle_name ? profile.middle_name + ' ' : ''}${profile.last_name}`}
            </h1>
            <p>{`Quote: ${profile.quote}`}</p>
          </div>
          <p><b>Relationship:&nbsp;&nbsp;</b>{profile.relationship}</p>
          <p><b>Bio:&nbsp;&nbsp;</b>{profile.bio}</p>
          <p><b>Birth Date:&nbsp;&nbsp;</b>{profile.birth_date}</p>
          <p><b>Death Date:&nbsp;&nbsp;</b>{profile.death_date}</p>
          <p><b>Location:&nbsp;&nbsp;</b>{profile.city} ,&nbsp;{profile.state}</p>
        </div>
      </div>
      {profile.memories.length > 0 && (
        <div className="mt-4">
          <h5>Memories:</h5>
          <div className="row">
            {profile.memories.map((memory, index) => (
              <div className="col-md-3 mb-4" key={index}>
                <div className="card">
                  <div className="card-body">
                    {memory.path.endsWith('.mp4') || memory.path.endsWith('.webm') ? (
                      // Render video tag for video files
                      <video width="100%" height="auto" controls>
                        <source src={`https://houseofmemories.blob.core.windows.net/${memory.path}`} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    ) : (
                      // Render image tag for image files
                      <img src={`https://houseofmemories.blob.core.windows.net/${memory.path}`} alt={`Uploaded File ${index + 1}`} className="card-img-top" />
                    )}
                    {/* Add any additional information or caption below the media */}
                    <p className="card-text mt-2">{memory.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {userId === profileUserId ? (<button className='btn btn-warning my-3' onClick={redirectToEdit}>Edit Profile</button>) : null}
    </div>
  ) : (
    <Spinner />
  );
}

export default Profile;
