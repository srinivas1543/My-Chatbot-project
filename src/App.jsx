import { useState , useRef, useEffect} from 'react'
import ChatInput from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'

function App() {
        let [chatMessages,setChatMessages] = useState([]);
    // calling commponents 
        return (
            <div id="app">
                <ChatMessages
                  chatMessages={chatMessages}
                />
                <ChatInput 
                  chatMessages = {chatMessages}
                  setChatMessages = {setChatMessages}
                />
            </div>
        );
    }

export default App
