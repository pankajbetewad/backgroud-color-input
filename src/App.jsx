import { useState } from 'react'
import './App.css'

const App = () => {
  const [colorName, setColorName] = useState('#123aaa')
  return (
    <div className='main'>
      <div className="bgColor" style={{'--primary-color': colorName}}></div>
      <input type="text" maxLength={6} minLength={3} value={colorName} onChange={(e) => setColorName(e.target.value)}/>
    </div>
  )
}

export default App