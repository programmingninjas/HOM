import {useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'
import {getProfiles} from '../features/profiles/profileSlice'
import Spinner from '../components/Spinner';
import ProfileItem from '../components/ProfileItem';
import { toast } from 'react-toastify';

function Profiles() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {user} = useSelector((state)=>state.auth)
  const {profiles,isLoading,isError,message} = useSelector((state)=>state.profiles)
  useEffect(() => {
    if (isError){
      console.log(message)
    }
    if (!user){
      navigate('/login')
    }
    dispatch(getProfiles())
  }, [user,isError,message,dispatch,navigate])

  if (isLoading){
    return<Spinner/>
  }
  const onClick = ()=>{
    if (user){
      navigate('/createprofile')  
    }
    else{
      navigate('/login')
      toast.info("First you have to login then you can create a profile.")
    }
  }
  return (
    <div className='container my-5 pt-5'>
      <h1>Profiles</h1>
      {profiles.length>0 ? (<div className='list-group'>
        {profiles.map((profile)=>(
          <ProfileItem key={profile._id} profile={profile} />
        )
        )}</div>
      ):(    <div class="text-center my-5">
        <h3 className='my-5'>You don't have any Profiles</h3>
      <button class="btn btn-warning btn-lg" onClick={onClick}>Create Profile</button>
    </div>)}
    </div>
  )
}

export default Profiles