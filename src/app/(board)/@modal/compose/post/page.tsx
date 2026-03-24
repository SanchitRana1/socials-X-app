'use client';

import ImageComp from '@/components/Image'
import { useRouter } from 'next/navigation';
import React from 'react'

const PostModal = () => {
  const router = useRouter();
  const closeModal = () => {
    router.back();
  }
  return (
    <div className='absolute w-screen h-screen top-0 left-0 z-20 bg-[#293139a6] flex justify-center'>
     <div className="py-4 px-8 rounded-xl bg-black w-[600px] h-max mt-12">
      {/* TOP */}
      <div className="flex items-center justify-between">
       <div className="cursor-pointer" onClick={closeModal}>X</div>
       <div className="text-iconBlue font-bold">Drafts</div>
      </div>
      {/* MIDDLE */}
      <div className="py-8 flex gap-4">
       <div className="relative flex w-10 h-10 rounded-full overflow-hidden">
        <ImageComp src='general/avatar.png' alt='user' w={100} h={100} tr={true} />
       </div>
       <input type="text" placeholder="What's happening?" className='flex-1 bg-transparent outline-none text-lg' />
      </div>
      {/* BOTTOM */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-t border-borderGray pt-4">
       <div className="flex gap-4 flex-wrap">
        	<ImageComp src='icons/image.svg' alt='gif icon' w={20} h={20} className='cursor-pointer mr-4' />
        	<ImageComp src='icons/gif.svg' alt='gif icon' w={20} h={20} className='cursor-pointer mr-4' />
						<ImageComp src='icons/poll.svg' alt='poll icon' w={20} h={20} className='cursor-pointer mr-4' />
						<ImageComp src='icons/schedule.svg' alt='schedule icon' w={20} h={20} className='cursor-pointer mr-4' />
						<ImageComp src='icons/location.svg' alt='location icon' w={20} h={20} className='cursor-pointer mr-4' />
       </div>
       <button className="bg-white text-black px-5 py-2 rounded-full font-bold">Post</button>
      </div>
     </div>
    </div>
  )
}

export default PostModal