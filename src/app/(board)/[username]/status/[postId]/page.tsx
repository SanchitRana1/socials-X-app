import Comments from '@/components/Comments'
import ImageComp from '@/components/Image'
import Post from '@/components/Post'
import Link from 'next/link'
import React from 'react'

const StatusPage = () => {
  return (
    <div>
     <div className='flex items-center gap-8 sticky top-0 backdrop-blur-md p-4 z-10 bg-[#00000048] '>
				<Link href='/' className=''>
					<ImageComp src='icons/back.svg' alt='back' w={24} h={24} />
				</Link>
				<h1 className='font-bold text-lg'>Lama</h1>
			</div>
    <Post type='status'/>
    <Comments/>
    </div>
  )
}

export default StatusPage