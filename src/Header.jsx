import React from 'react'



export const Header = ({selectedTeam, teamMemberCount}) => {
  return (
    <header>
    
    <div className='text-center mt-10'>
        <div className=''>
            <h1 className='text-4xl'>Team Member Allocation</h1>
            <h3 className='text-2xl mt-3'>{selectedTeam} has {teamMemberCount}
              {teamMemberCount > 1 ? ' Members' : ' Member'}</h3>
        </div>
    </div>
    </header>
  )
}
