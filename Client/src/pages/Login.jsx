import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from 'axios'
import {toast} from 'react-toastify';


const Login = () => {
  const navigate = useNavigate();

  const {backendURL, setIsLoggedIn, getUserData} = useContext(AppContext)

  const [state, setState] = useState('Sign Up');
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function onSubmitHandler (e) {
    try {
      e.preventDefault();

      if(state === "Sign Up") {
        axios.defaults.withCredentials = true;
        const {data} = await axios.post(backendURL + '/api.auth/register', {name, email, password})

        if(data.success) {
          setIsLoggedIn(true);
          getUserData()
          navigate('/')
        } else {
          toast.error(data.message)
        }
      } else {
        const {data} = await axios.post(backendURL + '/api.auth/login', { email, password})

        if(data.success) {
          setIsLoggedIn(true);
          getUserData()
          navigate('/')
        } else {
          toast.error = data.message
        }
      }
    } catch (error) {
      toast.error(error.message)

    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">

      <img src={assets.logo} alt="logo" className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"  onClick={()=> navigate('/')}/>

      <div className="bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm">

        <h2 className="text-3xl font-semibold text-white text-center mb-3">{state === 'Sign Up' ? 'Create  account' : "Login"}</h2>

        <p className="text-center text-sm mb-6">{state === 'Sign Up' ? 'Create your account' : "Login to your account"}</p>

        <form action="" onSubmit={onSubmitHandler}>

          {state === 'Sign Up' && <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]">
            <img src={assets.person_icon} alt="person icon" />
            <input type="text" placeholder="Full name" required className="bg-transparent outline-none" value={name} onChange={e=> setName(e.target.value)} />
          </div>
          }

          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]">
            <img src={assets.mail_icon} alt="mail icon" />
            <input type="email" placeholder="Email" required className="bg-transparent outline-none" value={email} onChange={e=> setEmail(e.target.value)} />
          </div>

          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333a5c]">
            <img src={assets.lock_icon} alt="person icon" />
            <input type="password" placeholder="Password" required className="bg-transparent outline-none" value={password} onChange={e=> setPassword(e.target.value)}/>
          </div>

          <p className="mb-4 text-indigo-500 cursor-pointer" onClick={()=> navigate('/reset-password')}>Forgot password</p>

          <button className="w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium">{state ? "Sign Up" : "Login"}</button>

        </form>

        {state ==='Sign Up' ?
        <p className="text-gray-400 text-center text-xs mt-4">Already have an account?{' '}
        <span onClick={()=> setState('Login')} className="text-blue-400 cursor-pointer underline">Login here</span></p>
        :
        <p className="text-gray-400 text-center text-xs mt-4">Dont have an account?{' '}
        <span onClick={()=> setState('Sign Up')} className="text-blue-400 cursor-pointer underline">Sign Up</span></p>}
      </div>
    </div>
  )
}

export default Login
