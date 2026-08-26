import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './index.css'
import Card from './components/Card'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <div className='parent'>
        <Card user='Alisa' img='https://images.unsplash.com/photo-1777927515662-a460bce161eb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' bio='System Engineer'/>
        <Card user='Maria' bio='UI/UX Developer' img='https://images.unsplash.com/photo-1762810548877-63512759805e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNnx8fGVufDB8fHx8fA%3D%3D'/>
        <Card user='John' bio='Full stack' img='https://images.unsplash.com/photo-1787528911729-08052e908abf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3OXx8fGVufDB8fHx8fA%3D%3D'/>
      </div>
    </>
  )
}

export default App
