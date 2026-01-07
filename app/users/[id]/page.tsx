import { notFound } from 'next/navigation'
import React from 'react'

interface props{
    params: {id: number}
}
const UserDetails = ({params} : props) => {
    if(params.id > 10) notFound();
  return (
    <div>UserDetails {params.id}</div>
  )
}

export default UserDetails