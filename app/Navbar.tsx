'use client';
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  const {status, data:session} = useSession();
  return (
    <div className='flex bg-red-300 p-5'>
        <Link href='/' className='mr-2 ml-2'>Home</Link>
        <Link href='users' className='mr-2 ml-2'>Users</Link>
        {status === 'authenticated' && <Link href='/changePassword' className='mr-2 ml-2'>Change Password </Link>}
        {status === 'loading' && <span className="loading loading-spinner loading-xs"></span>}
        {status === 'unauthenticated' && <Link href='/api/auth/signin' className='mr-2 ml-2'>Login</Link>}
        {status === 'authenticated' && <div className='mr-2 ml-2'>{session.user?.name}
          <Link href='/api/auth/signout' className='ml-3'>SignOut</Link>
        </div>
        
        }

    </div>
  )
}

export default Navbar