
import { Badge } from '@/components/ui/badge'
import React from 'react'

const LatestJobCards = () => {
  return (
    <div className='mx-auto my-10 bg-white shadow-md hover:shadow-xl border border-gray-200 hover:border-blue-200 p-6 rounded-xl cursor-pointer transition-all duration-300'>

      <div className='flex flex-col mb-5'>
        <h2 className='text-xl font-semibold text-gray-900'>Company Name</h2>
        <p className='text-sm text-blue-600 mt-1'>India</p>
      </div>

      <div className='mb-5'>
        <h2 className='text-xl font-bold text-gray-900 mb-2'>Job Title</h2>
        <p className='text-sm text-gray-500 leading-6'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, quasi?
        </p>
      </div>

      <div className='flex flex-wrap gap-2'>
        <Badge variant='ghost' className='bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1'>
          12 Positions
        </Badge>

        <Badge variant='ghost' className='bg-red-50 text-red-600 border border-red-100 px-3 py-1'>
          Part Time
        </Badge>

        <Badge variant='ghost' className='bg-green-50 text-green-700 border border-green-100 px-3 py-1'>
          24 LPA
        </Badge>
      </div>

    </div>
  )
}

export default LatestJobCards
