import { useEffect,useRef } from "react";
import ChatMessage from "./ChatMessage";

function ChatMessages({chatMessages}) {
        const chatMessagesRef = useRef(null);
        useEffect(()=>{
            const currElement = chatMessagesRef.current;
            if(currElement){
                currElement.scrollTop = currElement.scrollHeight;
            }
        },[chatMessages])
    // accessing every array of objects using map function and storing in ChatMessage component.
        return (
            <div ref={chatMessagesRef} className="chat-messages-container">
            { chatMessages.map(ele =>{  // ele stores every object : message and sender
                return (
                    <ChatMessage 
                        message = {ele.message} 
                        sender = {ele.sender}
                        key = {ele.id}
                    />
                );
            })}
            </div>
        );
    }
    export default ChatMessages;