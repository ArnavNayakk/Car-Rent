import React from 'react'
import TodaysStats from '../components/TodaysStats'
import RightDasboard from './RightDasboard'

function Dashboard() {
  return (
    <div className='flex'>
        <TodaysStats/>
        <RightDasboard/>
    </div>
  )
}

export default Dashboard