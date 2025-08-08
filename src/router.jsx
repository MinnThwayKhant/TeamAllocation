import React from 'react'
import { createBrowserRouter } from 'react-router'
import { GroupTeamMember } from './GroupTeamMember'
import App from './App'
import { Employees } from './Employees'
import { NotFound } from './NotFound'

export const router = createBrowserRouter([
    {
        'path': '',
        'element': <App/>,
        children: [
            {
                'path': '/',
                'element': <Employees />
            },
            {
                'path': '/GroupTeamMember',
                'element': <GroupTeamMember />
            }  
        ]
    }, 
    {
        'path': '*',
        'element': <NotFound />
    }
])
