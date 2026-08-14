import React, { Children } from 'react'

import { createContext } from 'react'
export const DataContext = createContext()

const UserContext = ({children}) => {
    const username = "Gaurav"
    console.log(children)
  return (
    <div className='w-full text-center text-3xl font-bold text-red-700  bg-gray-300 min-h-screen'>
        <DataContext.Provider value = {username}>
            {children}
        </DataContext.Provider>
    </div>
  )
}

export default UserContext