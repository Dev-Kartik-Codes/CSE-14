import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Props from './components/Props'
import UseState from './components/UseState'

function App() {
  const [counter, setCounter] = useState(0)

  return (
    <>
      <h1>Hello React</h1>
      {/* <Props name="Kartik" rollno="2503201000615" course="B.Tech" /> */}
      <UseState/>
    </>
  )
}

export default App
