
import { useContext } from 'react'
import femaleProfile from './images/femaleProfile.jpg'
import maleProfile from './images/maleProfile.jpg'
import { DataContext } from './Context/DataContext'
import { Team } from './Team'

export const Employees = () => {

    const {
        employees, 
        handleEmployeesCardClick, 
        selectedTeam, 
        setTeam
    } = useContext(DataContext)
    

  return (
    <>
        <Team setTeam={setTeam} selectedTeam={selectedTeam} />

    <div className='flex justify-center'>
    <div className='grid grid-cols-3 gap-5'>
        {
            employees.map(e => (
                <div key={e.id} id={e.id} className={e.teamName === selectedTeam ? 'border-1 border-gray-300 w-80 cursor-pointer standout' : 'border-1 border-gray-300 w-80 cursor-pointer'} onClick={handleEmployeesCardClick}>
                    {e.gender === 'male' ? (<img src={maleProfile} alt="Profile" className='w-80'/>) : (<img src={femaleProfile} alt="Profile" className='w-80'/>)}
                    
                    <div className='m-2 p-2'>
                        <p className='text-lg font-semibold'>Full Name: {e.fullName}</p>
                        <p className='text-sm'><span className='font-semibold'>Designation</span>: {e.designation}</p>
                    </div>
                </div>
            ))
        }
    </div>
    </div>
    </>
  )
}
