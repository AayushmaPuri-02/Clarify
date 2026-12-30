import "./ChatWindow.css"
import Chat from "./Chat";
import { MyContext } from "./MyContext";
import { useContext } from "react";
import { ScaleLoader } from "react-spinners";
import { useState , useEffect } from "react";

function ChatWindow(){
    const {prompt, setPrompt, reply, setReply, currThreadId , setCurrThreadId, prevChats , setPrevChats, setNewChat} = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen,setIsOpen] = useState(false);
   
    const getReply = async()=>{
        if (loading || !prompt.trim()) return;
            setLoading(true);
            setNewChat(false);
      
        const options = {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body :JSON.stringify( {
                message : prompt,
                threadId : currThreadId
            })
        }
        try{
            const response = await fetch("http://localhost:8080/api/chat", options);
            const res = await response.json(); 
            console.log(prompt);
            console.log(res);
            setReply(res.reply)
        }catch(e){
            console.log(e);
        }
        setLoading(false);
    } 
    //Append new chat to previous chats
    useEffect(()=>{
        if(prompt && reply){
            console.log("the ccurrent prompt is", prompt);
            console.log("the current reply is reply", reply);
            setPrevChats((prevChats)=>(
                [...prevChats, {role : "user", content : prompt}, {role:"assistant", content : reply}]
            ))
        }
        setPrompt("")
    }, [reply])

    let handleProfileClick =()=>{
        setIsOpen(!isOpen)
    }
    return(
        <>
        <div className="chatWindow">
            {/* Navigation bar */}
            <div className="navbar">
                <span>Clarify <i className="fa-solid fa-angle-down"></i></span>
                <div className="userIconDiv" onClick={handleProfileClick}>
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>
            {
                isOpen && <div className="dropDown">
                    <div className="dropDownItem">Item1</div>
                      <div className="dropDownItem">Item2</div>
                        <div className="dropDownItem">Item3</div>
                          <div className="dropDownItem">Item4</div>
                </div>
            }

            <Chat></Chat>
            <ScaleLoader color="white" loading={loading}></ScaleLoader>
            {/* Bottom section of the chat window */}
            <div className="chatInput">
                {/* this is where the user types in the message */}
                <div className="inputBox">
                    <textarea 
                            type="text" name="" id=""  placeholder="Ask anything" value={prompt}  disabled={loading}
                             onChange={(e)=>setPrompt(e.target.value)} 
                             onKeyDown={ (e)=>{if(e.key == "Enter" && !e.shiftKey){e.preventDefault(); getReply()}}}
                    />
                        {/* send prompt button */}
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>  
                </div>
                {/* showing the last line info */}
                <p className="info">
                    Clarify can make mistakes. Check important info. See cookie prefrences
                </p>
            </div>
        </div>
        </>
    )
}

export default ChatWindow;