
import React, { useState } from 'react'

const FilterCard = () => {

    const [location, setLocation] = useState('')
    const [industry, setIndustry] = useState('')
    const [salary, setSalary] = useState('')

    const locations = ['Pune', 'Mumbai', 'Bangalore', 'Delhi', 'Remote']

    const industries = [
        'IT & Software',
        'Finance',
        'Marketing',
        'Healthcare',
        'Education'
    ]

    const salaries = [
        '0-3 LPA',
        '3-6 LPA',
        '6-10 LPA',
        '10+ LPA'
    ]

    const clearFilters = () => {
        setLocation('')
        setIndustry('')
        setSalary('')
    }

    return (
        <div className='bg-white border border-gray-200 shadow-sm rounded-xl p-3 w-full'>

            {/* Header */}
            <div className='flex justify-between items-center mb-3'>
                <h1 className='font-bold text-base text-gray-800'>
                    Filter Jobs
                </h1>

                <button
                    onClick={clearFilters}
                    className='text-xs text-blue-600 hover:text-blue-800 font-medium'
                >
                    Clear All
                </button>
            </div>

            {/* Location Filter */}
            <div className='mb-3'>
                <h2 className='font-semibold text-sm text-gray-800 mb-2'>
                    Location
                </h2>

                <div className='flex flex-col gap-2'>
                    {locations.map((loc) => (
                        <label key={loc} className='flex items-center gap-2 text-xs text-gray-600 cursor-pointer'>
                            <input
                                type='radio'
                                name='location'
                                value={loc}
                                checked={location === loc}
                                onChange={(e) => setLocation(e.target.value)}
                                className='accent-blue-600 h-3.5 w-3.5'
                            />
                            {loc}
                        </label>
                    ))}
                </div>
            </div>

            <hr className='border-gray-200 mb-3' />

            {/* Industry Filter */}
            <div className='mb-3'>
                <h2 className='font-semibold text-sm text-gray-800 mb-2'>
                    Industry
                </h2>

                <div className='flex flex-col gap-2'>
                    {industries.map((item) => (
                        <label key={item} className='flex items-center gap-2 text-xs text-gray-600 cursor-pointer'>
                            <input
                                type='radio'
                                name='industry'
                                value={item}
                                checked={industry === item}
                                onChange={(e) => setIndustry(e.target.value)}
                                className='accent-blue-600 h-3.5 w-3.5'
                            />
                            {item}
                        </label>
                    ))}
                </div>
            </div>

            <hr className='border-gray-200 mb-3' />

            {/* Salary Filter */}
            <div>
                <h2 className='font-semibold text-sm text-gray-800 mb-2'>
                    Salary Range
                </h2>

                <div className='flex flex-col gap-2'>
                    {salaries.map((item) => (
                        <label key={item} className='flex items-center gap-2 text-xs text-gray-600 cursor-pointer'>
                            <input
                                type='radio'
                                name='salary'
                                value={item}
                                checked={salary === item}
                                onChange={(e) => setSalary(e.target.value)}
                                className='accent-blue-600 h-3.5 w-3.5'
                            />
                            {item}
                        </label>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default FilterCard
