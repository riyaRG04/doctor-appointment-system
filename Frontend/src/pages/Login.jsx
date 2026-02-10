import React, { useContext } from 'react'
import { useState, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const {backendUrl, token, setToken} = useContext(AppContext)
  const navigate = useNavigate()
  const [state, setState] = useState('Sign up')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')  
  const [name, setName] = useState('')

  const onSubmitHandler = async(event) => {
    event.preventDefault() // Prevents page reload on form submission

    try {

        if(state === 'Sign up') {
          // Sign up logic here
          const {data} = await axios.post(backendUrl+'/api/user/register', {name,password,email})
          if (data.success) {
            localStorage.setItem('token',data.token)
            setToken(data.token)
          } else {
            toast.error(data.message)
          }
          
        } else {
          // Login logic here
          const {data} = await axios.post(backendUrl+'/api/user/login', {password,email})
          if (data.success) {
            localStorage.setItem('token',data.token)
            setToken(data.token)
          } else {
            toast.error(data.message)
          }
        }       
      } catch (error) {
        toast.error(error.message)
      
    }  
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  },[token])


  return (
    <form onSubmit={onSubmitHandler}
    className='min-h-[60vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === 'Sign up' ? 'Create Account' : 'Login'}</p>
        <p>Please {state === 'Sign up' ? "sign up" : "log in"} to book appointment</p>
        {
          state === 'Sign up' && 
          <div className='w-full'>
          <p>Full Name</p>
          <input 
            className='border border-zinc-300 rounded w-full p-2 mt-1'
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        }
  
        <div className='w-full'>
          <p>Email </p>
          <input 
            className='border border-zinc-300 rounded w-full p-2 mt-1'
            type="text" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className='w-full'>
          <p>Password</p>
          <input 
            className='border border-zinc-300 rounded w-full p-2 mt-1'
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type='submit'
        className='bg-primary text-white w-full py-2 rounded-md text-base cursor-pointer'>{state === 'Sign up' ? "Create Account" : "Login"}</button>
        {
          state === 'Sign up' ?
          <p>Already have an account? <span className='text-primary cursor-pointer' onClick={() => setState('Login')}>Login</span></p>
          :
          <p>Don't have an account? <span className='text-primary cursor-pointer' onClick={() => setState('Sign up')}>Sign up</span></p>
        }
      </div>
    </form>
  )
}

export default Login