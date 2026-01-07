'use client';
import React from 'react'

interface props{
    error: Error;
    reset: () => void;

}
const ErrorPage = ({error,reset}:props) => {
    console.log("Error",error)
  return (
    <>
    <div> Error</div>
    <button className='btn' onClick={()=> reset()}>Retry</button>
    </>
  )
}

export default ErrorPage