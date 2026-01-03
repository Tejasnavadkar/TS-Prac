import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type SideBarContextType = {
  isSideBarOpen?: boolean;
  toggleSideBar: () => void;
  setSideBarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  isLargeOpen:boolean;
  isSmallOpen:boolean;
  close:()=>void
};


 const sidebarContext = createContext<SideBarContextType | null>(null) // here we add types to store

 export const useSideBarContext = () =>{   // custome hook to access context values
    const value = useContext(sidebarContext)
    if(value == null) throw new Error("cant use outside of sidebarcontextprovider")
        return value
}


// provider

export const SideBarContextProvider = ({children}:{children:ReactNode}) =>{

    //  create states here
     const [isSideBarOpen,setSideBarOpen] = useState<boolean>(false)

     const [isLargeOpen,setLargeOpen] = useState(true)
     const [isSmallOpen,setSmallOpen] = useState(false)

     // function to check is screen small
     const isScreenSmall = () => {
        return window.innerWidth < 1024
     }

     useEffect(()=>{

        const helper = () =>{
            if(!isScreenSmall()){
                setSmallOpen(false)
            }
        }
        window.addEventListener("resize",helper)
     },[])

     const toggleSideBar = ():void => {
        // setSideBarOpen((prev)=>!prev)
        if(isScreenSmall()){
            setSmallOpen((prev)=>!prev)
        }else{
            setLargeOpen((prev)=>!prev)
        }
     }

     const close = () => {
        setSmallOpen(false)
     }

    return( 
        <sidebarContext.Provider value={{toggleSideBar,isSideBarOpen,isLargeOpen,isSmallOpen,close}}>
             {children}
        </sidebarContext.Provider>
    )
}
