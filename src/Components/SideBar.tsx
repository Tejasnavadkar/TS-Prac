import React, { useState, type ReactNode } from 'react'
import { FiHome } from 'react-icons/fi'
import SideBarItem from './SideBarItem'
import Button from './Button'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'
import { MdOutlineSubscriptions } from 'react-icons/md'
import { useSideBarContext } from '../Context/Context'
import { IoIosMenu } from 'react-icons/io'

const SideBar = () => {
     const {isSideBarOpen,isLargeOpen,isSmallOpen,toggleSideBar,close} = useSideBarContext() // comming from context

     console.log("isLargeOpen:",isLargeOpen)
     console.log("isSmallOpen:",isSmallOpen)
  return (
      <div className='border border-red-600 h-screen px-1'>            
                    {/* // sidebar-1 */}
                    {isSmallOpen && (
                        <div onClick={close} className='bg-black opacity-70 absolute left-0 right-0 top-0 bottom-0 z-50 h-full'>

                        </div>
                    )}
                <div className={`space-y-2 py-1 w-52 overflow-hidden transition-all h-full ease-in-out ${isLargeOpen ? "lg:block" : "lg:hidden"} ${isSmallOpen ? "absolute left-0 top-0 bottom-0 z-999 bg-white" : "hidden lg:block"} `}>
                    {
                        isSmallOpen && (
                            <div className="flex items-center gap-2">
                  <div>
                    <Button size={"icon"} onClick={toggleSideBar} ><IoIosMenu size={22} /></Button>
                  </div>
                  <div className="">Webtube</div>
                 </div>
                        )
                    }
                   <LargeSideBarSection visibleItems={1} >
                     <SideBarItem icon={<FiHome size={22}/>} name='Home'/>
                     <SideBarItem icon={<MdOutlineSubscriptions  size={22}/>} name='Subscription'/>
                   </LargeSideBarSection>
                   <hr/>
                    <LargeSideBarSection visibleItems={2} >
                     <SideBarItem icon={<FiHome size={22}/>} name='Home'/>
                     <SideBarItem icon={<MdOutlineSubscriptions  size={22}/>} name='Subscription'/>
                     <SideBarItem icon={<FiHome size={22}/>} name='Home'/>
                     <SideBarItem icon={<MdOutlineSubscriptions  size={22}/>} name='Subscription'/>
                   </LargeSideBarSection>
                </div>
                    {/* // sidebar-2 */}
                    <div className={`space-y-2 py-1 w-20 transition-all ease-in-out ${isLargeOpen ? "lg:hidden" : "block"} ${isSmallOpen ? "sm:block" : ""} `}>
                   <SmallSideBarSection icon={<FiHome size={22}/>} title='Home' />
                   <SmallSideBarSection icon={<FiHome size={22}/>} title='Home' />
                   <SmallSideBarSection icon={<FiHome size={22}/>} title='Home' />
                   <SmallSideBarSection icon={<FiHome size={22}/>} title='Home' />
                 </div>
               
        </div>
  )
}

export default SideBar

interface LargSideBarProps {
    children:ReactNode,
    visibleItems?:number,
    title?:string
}


const LargeSideBarSection = ({children,title,visibleItems = Number.MAX_SAFE_INTEGER}:LargSideBarProps) =>{

    const [isExpanded,setIsExpanded] = useState(false)
    // console.log(children)
    // console.log(React.Children.toArray(children))
    const totalChilds = React.Children.toArray(children).length
    const renderedChild = isExpanded ? children : visibleItems ? React.Children.toArray(children)?.slice(0,visibleItems) : visibleItems
    const showExpandButton = visibleItems < totalChilds
    const icon = isExpanded ? <FaChevronUp /> : <FaChevronDown />
    // console.log({
    //     visibleItems,
    //     totalChilds
    // })
       
    return (
        <> 
      <div>
        <div className='ml-0.5'>
            {title && title}
        </div> 
        {renderedChild}
        {showExpandButton && (<div className=''>
             <Button onClick={()=>setIsExpanded((prev)=>!prev)} className='w-full flex items-cente gap-3'>  
                <span className='flex items-center'>{icon}</span> 
                <span>{isExpanded ? "show less" : "show more"}</span>
                </Button>
            </div>)}
      </div>
        </>
    )
}


interface smallSideBarProps {
    icon:ReactNode,
    title:string
}
const SmallSideBarSection = ({icon,title}:smallSideBarProps) =>{

    return (
        <> 
          <div className='flex flex-col items-center hover:bg-secondary-hover rounded-md px-4 py-2'>
             <div>{icon}</div>
             <div>{title}</div>
          </div>
        </>
    )
}
