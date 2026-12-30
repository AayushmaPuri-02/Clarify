import "./Chat.css"
import { MyContext } from "./MyContext";
import { useContext, useState, useEffect } from "react";
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import "highlight.js/styles/github-dark.css";
//react-markdown
//rehype-highlight

function Chat(){
    const {newChat , prevChats, reply} = useContext(MyContext);
    const [latestReply , setLatestReply] = useState(null);

    useEffect(()=>{
        if(reply == null){
            setLatestReply(null);
            return;
        }
        if(!prevChats?.length)return;
        const content = reply.split(" "); //individual word
        let idx =0 ;
        const interval = setInterval(()=>{
            setLatestReply(content.slice(0,idx+1).join(" "));
            idx++;
            if(idx >=content.length) clearInterval(interval);
        },100)
        return ()=>clearInterval(interval)
    }, [prevChats, reply])
    return(
        <>
        {newChat && <h1>Start a new chat...</h1>}
        <div className="chats">
            {
                prevChats?.slice(0,-1).map((chat,idx)=>
                    <div className={chat.role === "user" ? "userDiv" : "clarifyDiv"} key={idx}>
                        {
                                 chat.role ==="user" ?
                             <p className="userMessage">{chat.content}</p> :
                            //   <p className="clarifyMessage">{chat.content}</p>
                            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{chat.content}</ReactMarkdown>
                        }
                    </div>
                )
            }
            {
                prevChats.length > 0 && latestReply != null &&
                <div className="clarifyDiv" key={"typing"}>
                      <ReactMarkdown rehypePlugins={rehypeHighlight}>{latestReply}</ReactMarkdown>
                </div>
            }
            {
                prevChats.length > 0 && latestReply == null &&
                <div className="clarifyDiv" key={"non-typing"}>
                      <ReactMarkdown rehypePlugins={rehypeHighlight}>{prevChats[prevChats.length-1].content}</ReactMarkdown>
                </div>
            }
        </div>
        </>
    )
}
export default Chat;