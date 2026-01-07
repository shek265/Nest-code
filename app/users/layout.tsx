import React, { ReactNode } from 'react'
interface props{
    children: ReactNode;
}
const Userlayout = ({children}: props) => {
  return (
    <div className='flex flex-row'>
        <aside className='mr-9'>Sidebar</aside>
        {children}
        </div>
  )
}

export default Userlayout