
import { Bookmark } from 'lucide-react'
import React from 'react'
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarImage
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"


const Job = () => {
    return (
        <div className='bg-white shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 gap-5 my-5 p-5 rounded-xl'>

            <div className='flex justify-between items-center'>
                <p className='text-gray-500 text-sm font-medium'>2 days ago</p>
                <Button variant='ghost' className='rounded-full hover:bg-blue-50'>
                    <Bookmark className='text-gray-500 hover:text-blue-600' />
                </Button>
            </div>

            <div className='flex gap-4 items-center mt-3'>
                <Avatar className='h-12 w-12 rounded-lg border'>
                    <AvatarImage src='https://img.freepik.com/premium-vector/company-logo-design_697972-460.jpg?w=996' />
                </Avatar>
                <div>
                    <h2 className='font-bold text-lg text-gray-800'>Company Name</h2>
                    <span className='text-gray-500 text-sm'>India</span>
                </div>
            </div>

            <div className='text-sm text-gray-500 leading-6 mt-4 mb-4'>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum possimus nemo harum deleniti quod maxime cupiditate ratione aspernatur magnam vel!</p>
            </div>

            <div className='flex flex-wrap gap-2 mb-5'>
                <Badge variant='ghost' className='bg-blue-50 text-blue-700 border border-blue-100'>Positions</Badge>
                <Badge variant='ghost' className='bg-orange-50 text-orange-700 border border-orange-100'>Part Time</Badge>
                <Badge variant='ghost' className='bg-green-50 text-green-700 border border-green-100'>24LPA</Badge>
            </div>

            <div className='flex gap-3'>
                <Button variant='outline' className='flex-1 border-blue-600 text-blue-600 hover:bg-blue-50'>Details</Button>
                <Button className='flex-1 bg-blue-600 hover:bg-blue-700'>Save For Later</Button>
            </div>

        </div>
    )
}

export default Job
