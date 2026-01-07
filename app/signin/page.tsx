'use client';
import React from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation';
const SigninPage = () => {
    const router = useRouter();
    const handleSubmit = async (event:React.FormEvent<HTMLFormElement>) =>{
        event.preventDefault();
        // console.log(event)
        const formData = new FormData(event.currentTarget)
        const email = formData.get('email');
        const password = formData.get('password');

        await signIn('credentials',{
            redirect: true,
            email,
            password,
            redirectTo: '/users'

        })

    }
    
    
  return (
<div className="flex justify-center h-screen bg-gray-100">
  <form className="flex flex-col bg-blue-100 p-5 w-[17%] h-[30%] mt-16" onSubmit={handleSubmit}>
    <input type="email" placeholder="Enter Email" name='email' className="m-2 p-2 rounded"   />
    <input type="password" placeholder="Enter Password" name="password" className="m-2 p-2 rounded"  />
  
    <button className="m-2 p-2 bg-blue-600 text-white rounded hover:bg-blue-700" type='submit'>
      Sign in
    </button>
    <div className='flex flex-row'>
    <button type='button' className="m-2 p-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-[48%]" onClick={() => signIn('google',{redirect:true,redirectTo:'/users'})}>Google</button>
    <button type='button' className="m-2 p-2 bg-blue-600 text-white rounded hover:bg-blue-700  w-[48%]" onClick={() => signIn("github",{redirect:true,redirectTo:'/users'})}>GitHub</button>
   
    </div>
     <button type='button' className="m-2 p-2 bg-blue-600 text-white rounded hover:bg-blue-700 " onClick={() => router.push('/register')}>Register</button>
  </form>
</div>
  )
}

export default SigninPage