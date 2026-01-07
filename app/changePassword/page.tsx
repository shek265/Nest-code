'use client';
import { useSession } from 'next-auth/react';
import React, { useState } from 'react'

const ChangePassword = () => {
    const [data1,setData1] = useState({"password":"","rePassword":""});
    const [error,setError] = useState('');
    const [isMatch,setIsMatch] = useState(false)
    const { data: session}= useSession();

    const handleSubmit = async(event: React.FormEvent) => {
        event.preventDefault();
        const password = data1.password;
        const email = session?.user?.email;
        
        const result = await fetch("http://localhost:3000/api/changePassword",{
            method: 'PATCH',
            body:JSON.stringify({email,password})

        })
        console.log(result.statusText)
        if(result) setError(result.statusText)
    }
   const handleCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;

    // Update rePassword first
    setData1((prev) => {
      const updated = { ...prev, rePassword: value };

      // Validation logic inside the updater function
      if (!updated.password || !updated.rePassword) {
        setError("Enter Password");
        setIsMatch(false);
      } else if (updated.password === updated.rePassword) {
        setError("Password Match ✅");
        setIsMatch(true);
      } else {
        setError("Password does not match ❌");
        setIsMatch(false);
      }

      return updated;
    });
  };
  return (
    <div className="flex justify-center h-screen bg-gray-100">
      <form className="flex flex-col bg-blue-100 p-5 w-[17%] h-[30%] mt-16" onSubmit={handleSubmit}>
        <input type="password" placeholder="Enter password" name='password' className="m-2 p-2 rounded" required onChange={(e)=> setData1({...data1,password: e.target.value})}  />
        <input type="password" placeholder="Retype Password" name="re-password" className="m-2 p-2 rounded" required onChange={(e) => handleCheck(e)}/>
        {error && <p>{error}</p>}
        <button className="m-2 p-2 bg-blue-600 text-white rounded hover:bg-blue-700" type='submit' disabled={!isMatch}>
          Change Password
        </button>
        
      </form>
    </div>
    
  )
}

export default ChangePassword