import React from 'react'
import Post from './Post'
import ImageComp from './Image'

const Comments = () => {
  return (
    <div>
     <div className="flex items-center justify-between gap-4 p-4">
      <div className="relative w-10 h-10 rounded-full overflow-hidden">
       <ImageComp src='general/avatar.png' alt='user' w={100} h={100} tr={true} />
      </div>
      <input type="text" className='flex-1 bg-transparent outline-none p-2 text-xl'placeholder='post your reply'/>
      <button className='py-2 px-4 font-bold bg-white text-black rounded-full'>Reply</button>
     </div>
     <Post/>
     <Post/>
     <Post/>
     <Post/>
     <Post/>
     <Post/>
     <Post/>
    </div>
  )
}

export default Comments