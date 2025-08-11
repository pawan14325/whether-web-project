import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css' 
import Whether from './Whether'
function App() {
  const [count, setCount] = useState(0)
 
  return (
    <>
    <Whether/>
    </>
  )
}

export default App
