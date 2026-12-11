import NavBar from '@/components/NavBar'
import { Outlet } from 'react-router'

export default function onBoardLayout() {
  return (
    <div>
        <NavBar/>
        <main>
            <Outlet/>
        </main>
    </div>
  )
}
