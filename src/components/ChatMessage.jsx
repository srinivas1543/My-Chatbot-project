
  function ChatMessage({message , sender}){  // props 
        return (  // using ternary operator
            <div className={sender==='user'? 'message-user' : 'message-robot'}>  
                {sender === 'user'? (
                    <>
                    <div id="msg1">
                        {message}
                    </div>
                    <i className="fa-solid fa-user icon"></i>
                    </>) : (
                    <>
                    <i className="fa-solid fa-robot icon"></i> 
                    <div id="msg2">
                        {message}
                    </div>
                    </>)}
            </div> 
        );
    }
    export default ChatMessage;