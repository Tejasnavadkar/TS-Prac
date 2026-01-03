import { type ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface itemProps {
    icon:ReactNode,
    name:string,
    className?:string
}

const SideBarItem = ({icon,name,className}:itemProps) => {
  return (
       <div className={`${twMerge("w-full py-2 px-1 flex gap-3 cursor-pointer hover:bg-secondary-default rounded-md",className)}`} >
          <span>{icon}</span>
          <span>{name}</span>
         </div>
  )
}

export default SideBarItem
