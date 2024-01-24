import React from 'react'
import { FaTrashAlt } from 'react-icons/fa';
import { deleteProfile } from '../features/profiles/profileSlice';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Spinner from './Spinner';

function ProfileItem({ profile }) {
  const dispatch = useDispatch();
  return profile ? (
    <div className='d-flex justify-content-between'>
      <Link to={`/profile/${profile._id}`} className='list-group-item my-3 list-group-item-action list-group-item-warning'>
        <h4>{`${profile?.profile?.first_name} ${profile?.profile?.last_name}`}</h4>
      </Link>
      <button className='list-group-item my-3 list-group-item-action list-group-item-warning' style={{ border: 'None', background: 'transparent',width:'10%' }} onClick={() => dispatch(deleteProfile(profile._id))}>
        <FaTrashAlt />
      </button>
    </div>
  ) : <Spinner />;

}

export default ProfileItem