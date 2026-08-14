import React, { useContext } from 'react'
import Navbar from './components/Navbar'
import { DataContext } from './UserContext'

const App = () => {
  const data = useContext(DataContext)
  console.log(data)
  return (
    <div className='min-h-screen w-screen'>
      <Navbar />
      <h1 className='text-red-500  text-3xl'>Name: {data}</h1>
    </div>
  )
}

export default App