import { useState,useEffect } from 'react'
import api from './services/api.js'

function App() {
  const [message, setMessage] = useState('connecting...');
  useEffect(() => {
    api.get('/health')
    .then((res)=>{
      setMessage(res.data.message)
    })
    .catch((err)=>{
      setMessage("Backend connection failed");
    })
  }, [])
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 ">
      <h1 className="text-5xl font-bold text-orange-600">
        CV Pilot
      </h1>
      <p>{message}</p>
    </div>
  )
}

export default App