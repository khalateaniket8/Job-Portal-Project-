
import React from 'react'
import LatestJobCards from './LatestJobCards';

const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8];

const LatestJobs = () => {
  return (
    <div className='max-w-7xl mx-auto my-20 px-5'>

      <h1 className='text-3xl md:text-4xl font-bold text-gray-900'>
        Latest & Top <span className='text-blue-600'>Job Openings</span>
      </h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto my-8'>
        {
          randomJobs.map((items, index) => (
            <LatestJobCards key={index} />
          ))
        }
      </div>

    </div>
  )
}

export default LatestJobs
