import {FaInfoCircle, FaSignInAlt,FaSignOutAlt,FaUser,FaAddressCard} from 'react-icons/fa';
import {Link, useNavigate} from 'react-router-dom';
import {useSelector,useDispatch} from 'react-redux';
import {logout,reset} from '../features/auth/authSlice';

function Header() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {user} = useSelector((state)=> state.auth)
    const onLogout = ()=>{
        dispatch(logout())
        dispatch(reset())
        navigate('/')
    }
  return (
    <nav className="navbar navbar-expand-lg fixed-top" style={{backgroundColor:"gold"}}>
  <div className="container-fluid">
  <Link className="navbar-brand" to="/"><img src="/logo.png" width={100} alt="brand"/></Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav me-auto">
        <li className="nav-item ms-2">
          <Link className="nav-link active" to="/about"><FaInfoCircle/> About</Link>
        </li>
        <li className="nav-item ms-2">
          <Link className="nav-link active" to="/profiles"><FaUser/> Profiles</Link>
        </li>
      {user?(<li className="nav-item ms-2">
                <Link className="nav-link active" onClick={onLogout}>
                    <FaSignOutAlt/> Logout
                </Link>
            </li>):(<>            
            <li className="nav-item ms-2">
                <Link className="nav-link active" to='/login'>
                    <FaSignInAlt/> Login
                </Link>
            </li>
            <li className="nav-item ms-2">
                <Link className="nav-link active" to='/register'>
                    <FaAddressCard/> Register
                </Link>
            </li>
            </>)}
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-dark" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
  )
}

export default Header