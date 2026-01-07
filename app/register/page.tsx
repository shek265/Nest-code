'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const Register = () => {
    const [error,setError] = useState('');
    const router = useRouter();
    const handleSubmit = async (event:React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');

        const result  = await fetch("http://localhost:3000/api/register",{
          method:'POST',
          headers:{
             "Content-Type": "application/json",
          },
         
          body: JSON.stringify({name,email,password})
        })
        const resultData = await result.json();
        if(!result.ok) setError(resultData.error || "Something went wrong");
        
    }
  return (
    <div className="flex justify-center h-screen bg-gray-100">
      <form className="flex flex-col bg-blue-100 p-5 w-[17%] h-[30%] mt-16" onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter Name" name='name' className="m-2 p-2 rounded" required  />
        <input type="email" placeholder="Enter Email" name='email' className="m-2 p-2 rounded" required  />
        <input type="password" placeholder="Enter Password" name="password" className="m-2 p-2 rounded" required />
        {error && <p>{error}</p>}
        <button className="m-2 p-2 bg-blue-600 text-white rounded hover:bg-blue-700" type='submit'>
          Register
        </button>
        
         <button type='button' className="m-2 p-2 bg-blue-600 text-white rounded hover:bg-blue-700 " onClick={() => router.push('/signin')}>Sign In</button>
      </form>
    </div>
  )
}

export default Register