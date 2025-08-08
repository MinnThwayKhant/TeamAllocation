import React from 'react'
import { Link } from 'react-router'


export const Nav = () => {
  return (
    <nav className='h-14 flex bg-gray-200 items-center px-10'>
        <ul className='flex justify-start space-x-6 cursor-pointer text-gray-500'>
            <Link to='/'><li>Home</li></Link>
            <Link to='/GroupTeamMember'><li>Teams</li></Link>
        </ul>
    </nav>
  )
}
