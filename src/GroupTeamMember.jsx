import React, { useContext, useState } from 'react'
import { DataContext } from './Context/DataContext'

export const GroupTeamMember = () => {
    const {
        employees,
        selectedTeam,
        handleEmployeesCardClick,
        setTeam,
    } = useContext(DataContext)

    const [groupEmployees, setGroupTeam] = useState(groupedData())

    function groupedData(){
        let teams = [];

        const teamAMembers = employees.filter((e) => e.teamName === 'TeamA')
        const teamA = {team: 'TeamA', members:teamAMembers, collapsed: selectedTeam === 'TeamA'?true:false}
        teams.push(teamA)

        const teamBMembers = employees.filter((e) => e.teamName === 'TeamB')
        const teamB = {team: 'TeamB', members:teamBMembers, collapsed: selectedTeam === 'TeamB'?true:false}
        teams.push(teamB)

        const teamCMembers = employees.filter((e) => e.teamName === 'TeamC')
        const teamC = {team: 'TeamC', members:teamCMembers, collapsed: selectedTeam === 'TeamC'?true:false}
        teams.push(teamC)

        const teamDMembers = employees.filter((e) => e.teamName === 'TeamD')
        const teamD = {team: 'TeamD', members:teamDMembers, collapsed: selectedTeam === 'TeamD'?true:false}
        teams.push(teamD)
    
        return teams;
    }

    const handleTeamShow = (e) => {
        const newTeamData = groupEmployees.map((data) => data.team === e.currentTarget.id ? {...data, collapsed: !data.collapsed} : data)
        setGroupTeam(newTeamData)
        setTeam(e.currentTarget.id)
    }

  return (
    <div className='w-full mt-10'>
        {groupEmployees.map(item => {
            return(
                <div key={item.team} className='border-1 w-120 p-3 ml-125 mt-3 text-center'>
                    <h1 id={item.team} onClick={handleTeamShow} className='cursor-pointer text-lg font-semibold'>Team Name: {item.team}</h1>

                    <div id={'collapsed_' + item.team} className={item.collapsed === true ? 'collpsed' : 'hidden'}>
                        <hr className='my-2'/>
                        {
                            item.members.map((member) => {
                                return(
                                    <div key={member.id} className='py-3'>
                                        <h1 className='font-semibold text-lg'>Full Name: {member.fullName}</h1>
                                        <p>Designation: {member.designation}</p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            )
        })}
    </div>
  )
}
