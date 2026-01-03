import { cva, type VariantProps } from 'class-variance-authority';
import React, { type ComponentProps, type ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'



const buttonVariants = cva(["your", "base", "classes"], {
  variants: {
     variant:{
            default:["bg-secondary-Default","hover:bg-secondary-hover"],
            ghost:["hover:bg-gray-100"],
            dark:["bg-secondary-dark",
                "hover:bg-secondary-dark-hover",
                "text-secondary-Default"
            ]
        },
        size:{
            default:["rounded","p-2"],
            icon:[
                "rounded-full",
                "h-10",
                "w-10",
                "flex",
                "justify-center",
                "items-center",
                "p-2.5"
            ],
        }
  },
  defaultVariants:{     // if dont pass props it uses default
        variant:"default",
        size:"default"
    },
});

type ButtonVariantProps = VariantProps<typeof buttonVariants> & ComponentProps<"button">

// interface buttonProps {
//     icon:ReactNode,
//     className?:string,   
// }

const Button = ({className,variant,size,...props}:ButtonVariantProps) => {
  return (
    
      <button {...props} className={twMerge(buttonVariants({variant,size}),className)}/>
    
  )
}

export default Button
