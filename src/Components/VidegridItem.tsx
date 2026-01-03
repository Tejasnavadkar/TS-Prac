import React, { useRef, useState } from 'react'

type channelType =  {
        name: string,
        id:string,
        profileUrl:string
      }

interface VideoItemProps {
     id:string,
    title:string,
    channel:channelType,
    views:number,
    postedAt:Date,
    duration:number,
    thumbnailUrl:string,
    videoUrl:string,
}

const VidegridItem = ({ id,
    title,
    channel,
    views,
    postedAt,
    duration,
    thumbnailUrl,
    videoUrl,}:VideoItemProps) => {

    console.log("props--",{
         id,
    title,
    channel,
    views,
    postedAt,
    duration,
    thumbnailUrl,
    videoUrl,
    })

    const [isVideoPlay,setIsVideoPlay] = useState(false)

        const videoContainer = useRef<HTMLVideoElement>(null)

        const onMouseOver = async () => {
            const vContainer = videoContainer.current
            if(vContainer == null)return
           vContainer.muted = true
           try {
            if(vContainer.paused) await vContainer.play()
                setIsVideoPlay(true)
           } catch (error) {
            console.warn("play() blocked--",error)
           }
        }

        const handleMouseLeave = () => {
          const vContainer = videoContainer.current
          if (!vContainer) return
          vContainer.pause()
          setIsVideoPlay(false)
          vContainer.currentTime = 0 //optionally reset time:
}


  return (
    
    <>

     <div  onMouseOver={onMouseOver} onMouseLeave={handleMouseLeave} className=' border'>
                   <div className='relative aspect-video'>
                      <img className=' ' src="https://i.ytimg.com/vi/B4Y9Ed4lLAI/maxresdefault.jpg" />
                        <video ref={videoContainer} className='absolute top-0 left-0 inset-0 opacity-0 hover:opacity-100' src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"></video>
                    </div>
                    <div className='flex gap-2 shrink-0 '>
                      <div><img  className='h-16 w-16 rounded-md' src="https://yt3.ggpht.com/ytc/APkrFKZWeMCsx4Q9e_Hm6nhOOUQ3fv96QGUXiMr1-pPP=s48-c-k-c0x00ffffff-no-rj" alt="" /></div>
                      <div>
                        <div className='font-bold '>CSS Anchor Is The Best New CSS Feature Since Flexbox</div>
                        <div>
                          <div>Web Dev Simplified</div>
                          <div>
                            <span>223k views</span>
                            <span>2 years ago</span>
                          </div>
                        </div>
                      </div>
                    </div>
                 </div>
    
    </>
  )
}

export default VidegridItem
