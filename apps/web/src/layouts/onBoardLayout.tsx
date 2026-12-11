import NavBar from '@/components/NavBar'
import { Outlet } from 'react-router'

export default function onBoardLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-background bg-radial-[55%_50%_at_50%_0%] from-white/8 to-transparent to-70% text-white">
        <NavBar/>
        <main>
            <Outlet/>
        </main>
    </div>
  )
}
