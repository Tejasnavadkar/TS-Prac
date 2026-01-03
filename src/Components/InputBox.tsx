// import React, { type ComponentProps } from 'react'
import Button from './Button'
import { IoSearch } from 'react-icons/io5'

interface inputTypes {
    onChange?:()=>void
}

// todo : reasearch about ComponentProps
// type inputTypes = ComponentProps<"input">

const InputBox = ({onChange}:inputTypes) => {
  return (
    <>
       <input
          type="text"
          onChange={onChange}
          className="outline-none w-full rounded-l-full border border-secondary-border shadow-inner shadow-secondary py-2 px-4 text-lg "
        />
        {/* <input type='text' className="w-full rounded-l-full border border-secondary-border shadow-inner shadow-secondary px-4 py-2 text-lg focus:border-blue-500 outline-none "/> */}
        <Button className="py-2 px-4 rounded-r-full border border-secondary-default bg-secondary-default border-l-0 ">
          <IoSearch size={28} />
        </Button>
    </>
  )
}

export default InputBox
