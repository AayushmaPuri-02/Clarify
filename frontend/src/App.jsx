import './App.css'
import Sidebar from './Sidebar.jsx'
import ChatWindow from './ChatWindow.jsx'
import { MyContext } from './MyContext.jsx'
import { useState } from 'react'
import {v1 as uuidv1} from 'uuid'

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId , setCurrThreadId] = useState(() => uuidv1());
  const [prevChats, setPrevChats] = useState([]) ; //prevvhat stores all prevchats of current thread
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setallThreads] = useState([]);
  const providerValue = {
      prompt , setPrompt , 
      reply   , setReply,
      currThreadId , setCurrThreadId,
      prevChats, setPrevChats,
      newChat, setNewChat,
      allThreads , setallThreads
  };   //passing values
  return (
    <>
     <div className="app">
      <MyContext.Provider value= {providerValue}>
          <Sidebar></Sidebar>
          <ChatWindow></ChatWindow>
      </MyContext.Provider>
     </div>
    </>
  )
}

export default App