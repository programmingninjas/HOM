import {useState,useEffect} from 'react';
import {FaUser} from 'react-icons/fa';
import {useDispatch,useSelector} from 'react-redux'
import {Link,useNavigate} from 'react-router-dom'
import {toast} from 'react-toastify'
import {register} from '../features/auth/authSlice'
import Spinner from '../components/Spinner'


function Register() {
  const [formData,setFormData] = useState({
    name:'',
    email: '',
    password:'',
    confirm_password:''
  })
  const {name,email,password,confirm_password} = formData
  
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {user,isLoading,isError,isSuccess,message} = useSelector((state)=>state.auth)

  const onChange = (e)=>{
    setFormData((prevState)=>({
      ...prevState,
      [e.target.name]: e.target.value,
    }))
  }

  useEffect(()=>{

    if (isError){
      toast.error(message)
    }
    if(isSuccess || user){
      navigate('/')
    }

  },[user,isError,isSuccess,message,navigate,dispatch])

  const onSubmit = (e)=>{
    e.preventDefault()
    if (password!==confirm_password){
      toast.error("Passwords do not match")
    }
    else{
      const userData = {
        name,
        email,
        password
      }
      dispatch(register(userData))
    }
  }
  if (isLoading){
    return (<Spinner/>)
  }
  return (
    <>
    <div className='container my-5 pt-5'>
      <section className='form d-flex flex-column justify-content-center login-container'>
      <h1 className='text-center'>
        <FaUser /> Register
      </h1>
        <form onSubmit={onSubmit}>
          <div className='form-group mt-4'>
          <input type='text' className='form-control' id='name' name='name' value={name} placeholder='Enter Your Name' onChange={onChange}/>
          </div>
          <div className='form-group my-4'>
          <input type='email' className='form-control' id='email' name='email' value={email} placeholder='Enter Your Email' onChange={onChange}/>
          </div>
          <div className='form-group my-4'>
          <input type='password' className='form-control' id='password' name='password' value={password} placeholder='Enter Your Password' onChange={onChange}/>
          </div>
          <div className='form-group my-4'>
          <input type='password' className='form-control' id='confirm_password' name='confirm_password' value={confirm_password} placeholder='Confirm Your Password' onChange={onChange}/>
          </div>
          <div className='form-group text-center'>
            <button type='submit' className='btn btn-warning'>Submit</button>
          </div>
        </form>
        <div class="create-account">
            <p>Have an account? <Link to={'/login'}>Log into your account</Link></p>
          </div>
      </section>
    </div>
    </>
  )
}

export default Register