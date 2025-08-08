import React from 'react'



export const Footer = () => {
    const today = new Date();
  return (
    <footer className='my-8 text-center'>
        <h5 className='text-2xl'>Team Member Allocation App - {today.getFullYear()}</h5>
    </footer>
  )
}
