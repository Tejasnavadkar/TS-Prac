import './App.css'
import CategoryPill from './Components/CategoryPill'
import Header from './Components/Header'
import SideBar from './Components/SideBar'
import VidegridItem from './Components/VidegridItem'
import { SideBarContextProvider } from './Context/Context'
import {categories,videos} from './Data'

function App() {
  return (
    <>
      <SideBarContextProvider>
        {/* Root: give the app a viewport-sized container so children can be flexed and scrolled internally */}
        <div className='h-screen w-full flex flex-col overflow-hidden '>
          {/* NavBar */}
          <div>
            <Header/>
          </div>

          {/* hero section: horizontal layout (sidebar + main) */}
          {/* - `min-h-0` here prevents children from growing beyond available flex height (important!) */}
          <div className='flex border border-red-600 grow min-h-0'>
            {/* sidebar */}
            <div>
              <SideBar/>
            </div>

            {/* 
              Main column:
              - `flex-1 flex flex-col` makes it a column that fills remaining space.
              - `min-h-0` allows children to shrink (so `overflow-y-auto` works on the grid).
              - `overflow-hidden` prevents the parent from expanding to fit the grid content.
            */}
            <div className='border border-yellow-600 flex-1  flex flex-col min-h-0 overflow-hidden'>
              {/* categories section (sticky so it stays at top while the grid scrolls) */}
              <div className='sticky top-0 z-10 bg-white'>
                <CategoryPill categories={categories}/>
              </div>

              {/* video grid
                  - `flex-1 min-h-0` gives the grid a constrained box inside the column.
                  - `overflow-y-auto` makes only this grid scroll vertically.
                  - `pb-8` adds bottom padding so last rows are not cut off on scroll-to-end.
              */}
              <div className='border border-green-400 grid gap-4 grid-cols-[repeat(auto-fill,minmax(300px,1fr))] flex-1 min-h-0 overflow-y-auto p-4 pb-8  '>
                {
                  videos.map((item,idx)=>(
                    <VidegridItem key={idx} {...item} />
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      </SideBarContextProvider>
    </>
  )
}

export default App
