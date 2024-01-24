import { useState, useEffect } from 'react';
import { FaSignInAlt } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { login, reset } from '../features/auth/authSlice'
import Spinner from '../components/Spinner'


function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const { email, password } = formData
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }))
  }
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth)
  useEffect(() => {

    if (isError) {
      toast.error(message)
    }
    if (isSuccess || user) {
      toast.success("Now you can create a profile of your loved ones.")
      navigate('/')
    }

  }, [user, isError, isSuccess, message, navigate, dispatch])
  const onSubmit = (e) => {
    e.preventDefault()
    const userData = {
      email,
      password
    }
    dispatch(login(userData))
    dispatch(reset())
  }
  if (isLoading) {
    return (<Spinner />)
  }

  return (
    <>
      <div className='container my-5 pt-5'>
        <section className='form d-flex flex-column justify-content-center login-container'>
        <h1 className='text-center'>
          <FaSignInAlt /> Login
        </h1>
          <form onSubmit={onSubmit}>
            <div className='form-group mt-4'>
              <input type='email' className='form-control' id='email' name='email' value={email} placeholder='Enter Your Email' onChange={onChange} />
            </div>
            <div className='form-group my-4'>
              <input type='password' className='form-control' id='password' name='password' value={password} placeholder='Enter Your Password' onChange={onChange} />
            </div>
            <div className='form-group text-center'>
              <button type='submit' className='btn btn-warning'>Submit</button>
            </div>
          </form>
          <div class="create-account">
            <p>Don't have an account yet? <Link to={'/register'}>Create an account</Link> or sign up with Google.</p>
          </div>
        </section>
      </div>
    </>
  )
}

export default Login