import { CiUser } from "react-icons/ci";
import { IoIosMenu, IoMdNotificationsOutline } from "react-icons/io";
import { IoArrowBack, IoSearch } from "react-icons/io5";
import { MdOutlineFileUpload } from "react-icons/md";
import Button from "./Button";
import { useState } from "react";
import InputBox from "./InputBox";
import { BsMic } from "react-icons/bs";
import { useSideBarContext } from "../Context/Context";

const Header = () => {
  const [isSearchOpen, setSearchOpen] = useState(false);
  const {toggleSideBar} = useSideBarContext()
  // console.log(isSideBarOpen);
  return (
   <div>
     <div className={`border px-2 flex items-center justify-between py-3 ${isSearchOpen ? "hidden" : "flex"} `}>
     <div className="flex items-center gap-2">
       <div>
        <Button size={"icon"} onClick={toggleSideBar} ><IoIosMenu size={22} /></Button>
      </div>
      <div className="">Webtube</div>
     </div>
      <div
        className={`hidden md:flex items-center border border-secondary-border shadow justify-between w-[40%] rounded-4xl overflow-hidden`}
      >
        <InputBox/>
      </div>
      <div className={`grow justify-end ${isSearchOpen ? "hidden" : " flex md:hidden "}`}>
        <Button size={"icon"} onClick={() => setSearchOpen((prev) => !prev)}>
          <IoSearch size={28} />
        </Button>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <Button variant={"ghost"} size={"icon"}>
          <MdOutlineFileUpload size={22} />
        </Button>
        <Button variant={"ghost"} size={"icon"}>
          <IoMdNotificationsOutline size={22} />
        </Button>
        <Button variant={"ghost"} size={"icon"}>
          <CiUser size={22} />
        </Button>
        {/* <button><MdOutlineFileUpload /></button> */}
      </div>

    </div>
      
    <div className={`border px-1 md:px-4 flex items-center justify-between py-2 ${isSearchOpen ? "flex" : "hidden"}`}>
           <div>
              <Button size={"icon"} onClick={()=>setSearchOpen(false)} ><IoArrowBack /></Button>
           </div>
           <div className="flex border border-secondary-border rounded-4xl ">
            <InputBox/>
           </div>
           <div><Button className="bg-secondary-default" size={"icon"}><BsMic size={22}/></Button></div>
    </div>
   </div>
  );
};

export default Header;
