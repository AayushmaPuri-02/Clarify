import './Sidebar.css'
import { useContext, useEffect } from 'react';
import { MyContext } from './MyContext';
import {v1 as uuidv1} from 'uuid'

function Sidebar(){
    const {allThreads , setallThreads, currThreadId, setNewChat, setPrompt, setReply,setCurrThreadId, setPrevChats} = useContext(MyContext);
    const getAllThreads = async()=>{
        try{
            let response = await fetch("http://localhost:8080/api/thread");
            let res = await response.json();
            let filteredData = res.map((thread)=>({threadId : thread.threadId , title : thread.title}));
            //console.log(filteredData);
            setallThreads(filteredData)
            //console.log(res);
        }catch(e){
            console.log(e);
        }
    }
    useEffect(()=>{
        console.log("fetching");
        getAllThreads();
    }, [currThreadId])

    let createNewChat = ()=>{
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
    }
    const changeThread = async(threadId)=>{
        setCurrThreadId(threadId);
        try{
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}`);
            const res = await response.json();
            console.log("oky is the change thread working");
            console.log(res);
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
        }catch(e){
            console.log(e);
        }
    }

    const deleteThread = async(threadId) =>{
        try{
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}`, {method : 'DELETE'});
            const res = await response.json();
            console.log(res);
            setallThreads((prevThreads)=>prevThreads.filter(thread => thread.threadId !==threadId));
            if(threadId == currThreadId){
                createNewChat();
            }
        }catch(e){
            console.log(e);
        }
    }
    return (
        <>
        <section className="sidebar">
                {/* new chat button */}
                <button onClick={createNewChat}>
                    <img src="src/assets/blacklogo.png" alt="app logo"  className='logo'/>
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>
                {/* history */}
                <ul className="history">
                   {allThreads?.map((thread) => (
                    <li onClick={(e)=>changeThread(thread.threadId)}
                            className={thread.threadId == currThreadId ? "highlighted" : ""}
                             key={thread.threadId}>{thread.title} 
                            <i onClick={(e)=>{
                                e.stopPropagation();//to stop event bubbling
                                deleteThread(thread.threadId);
                                }} className="fa-solid fa-trash"></i>
                     </li>
                ))}
                </ul>
                {/*sign */}

                <div className="sign">
                    <p>By openAI &hearts;</p>
                </div>
        </section>
     
        </>
    )
}

export default Sidebar;