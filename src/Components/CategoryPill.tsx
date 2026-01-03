import { useEffect, useRef, useState } from "react"

interface categoriesType {
   categories : string[]
}

const translateAmount:number = 100

const CategoryPill = ({categories}:categoriesType) => {

    const [translate,setTranslate] = useState<number>(0)
    const containerRef = useRef<HTMLDivElement>(null)
    const [showLeftArrow,setShowLeftArrow] = useState(true)
    const [showRightArrow,setShowRightArrow] = useState(true)

    useEffect(()=>{
        console.log({
            // debugging values
            scrollWidth:containerRef?.current?.scrollWidth, // total width of inner content (including overflow)
            width:containerRef?.current?.clientWidth  // visible width of the parent container
        })
    },[])

    useEffect(()=>{
        if(containerRef.current == null) return
        const observer = new ResizeObserver((entries)=>{
            const container = entries[0]?.target
           // show left arrow only if we've translated rightwards (translate > 0)
           setShowLeftArrow(translate > 0)
           // show right arrow when there's more hidden content on the right
           // translate + visibleWidth < totalScrollWidth => still overflow on right
           setShowRightArrow(translate + container.clientWidth < container.scrollWidth)
        })

        observer.observe(containerRef.current)

         return () => observer.disconnect()
    },[translate,categories])

  return (
      // Parent is constrained to visible width + hides overflow so child can overflow horizontally.
      // Important: if parent were unconstrained, it would expand to fit the child and no horizontal overflow would exist.
      <div ref={containerRef} className=" relative border border-blue-700 w-full overflow-hidden">
          {/* 
            Child row uses `w-max` so it grows to content width.
            We move this child with transform: translateX(-translate).
            The parent `w-full overflow-hidden` ensures `clientWidth` < `scrollWidth` when content overflows,
            allowing translate calculations to produce a positive max translate value.
          */}
          <div className='border flex transition-transform w-max whitespace-nowrap gap-2' style={{transform: `translateX(-${translate}px)`}} >
                     {
                       categories.map((item,idx)=>{
                         return <div key={idx} className='bg-secondary-default px-2 py-1 inline-block'>
                           {item}
                         </div>
                       })
                     }
        </div>

     { showLeftArrow && <button onClick={()=>{setTranslate((prev)=>{
           const newTranslate =  prev-translateAmount
           if(newTranslate <=0){
            return 0
           }
           return newTranslate
        })}} className="absolute left-0  -bottom-1/2 -top-1/2 cursor-pointer">◀</button>}

        {showRightArrow &&  <button onClick={()=>{setTranslate((prev)=>{
            if(!containerRef.current){
                return prev
            }
            const newTranslate = prev+translateAmount
           const entireScrollWidth = containerRef.current?.scrollWidth
           const screenWidth = containerRef.current?.clientWidth

           // clamp to maximum possible translate to avoid overscrolling
           if(newTranslate + screenWidth >= entireScrollWidth){
            return entireScrollWidth - screenWidth 
           }
           return newTranslate
        })}}  className="absolute right-0 -bottom-1/2 -top-1/2 cursor-pointer">▶</button>}
      </div>
  )
}

export default CategoryPill
