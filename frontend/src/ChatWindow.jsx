import "./ChatWindow.css"
import Chat from "./Chat";
function ChatWindow(){
    return(
        <>
        <div className="chatWindow">
            {/* Navigation bar */}
            <div className="navbar">
                <span>Clarify <i class="fa-solid fa-angle-down"></i></span>
                <div className="userIconDiv">
                    <span className="userIcon"><i class="fa-solid fa-user"></i></span>
                </div>
            </div>

            <Chat></Chat>

            {/* Bottom section of the chat window */}
            <div className="chatInput">
                {/* this is where the user types in the message */}
                <div className="inputBox">
                    <textarea type="text" name="" id=""  placeholder="Ask anything"/>
                    <div id="submit"><i class="fa-solid fa-paper-plane"></i></div>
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