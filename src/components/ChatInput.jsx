import { useState } from "react";
import { Chatbot } from "supersimpledev";


function ChatInput({chatMessages,setChatMessages}){
        let [textInput, setInputText] = useState('');
        function saveInputData(e) {
               setInputText(e.target.value); 
        }
         async function sendMessage(){
            let newChatMessages = [...chatMessages,
                {
                    message : textInput,
                    sender : 'user',
                    id : crypto.randomUUID()
                }
            ];
            setChatMessages(newChatMessages);
            let loadingMessage = {
                message : 'typing..',
                sender:'robot',
                id :crypto.randomUUID()
            }
            setChatMessages([...newChatMessages,loadingMessage]);

            let response = await Chatbot.getResponse(textInput);
            setTimeout(()=>{
                setChatMessages([
                ...newChatMessages,
                {
                    message : response,
                    sender : 'robot',
                    id : crypto.randomUUID()
                }
            ]);
            },1000)
        setInputText(''); 
        }
        function escapeKey(){
            setInputText('')
        }
        function KeyDownFun(e){
            if(e.key === 'Enter'){
                sendMessage();
            } else if(e.key === 'Escape'){
                escapeKey();
            }
        }
        return (
             <div id="container">
                <input
                   id="input1"
                   placeholder="Type a messege" autoFocus
                   size="30"
                   onChange={saveInputData}
                   onKeyDown = {KeyDownFun}  
                   value={textInput}
                />
                <button className="button1" onClick = {sendMessage}>Send</button>
            </div>
        );
    }
    export default ChatInput;