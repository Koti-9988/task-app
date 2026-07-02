import { useEffect, useState } from "react";
import socket from "./socket";

function Chat(){

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);


    // Receive message
    useEffect(()=>{

        socket.on("receiveMessage",(data)=>{

            setMessages((oldMessages)=>[
                ...oldMessages,
                {
                    text:data.text,
                    status:"received"
                }
            ]);

        });


        return ()=>{
            socket.off("receiveMessage");
        }

    },[]);



    // Send message
    const sendMessage = ()=>{

        const data = {
            text: message,
            sender:"Alice",
            id:Date.now()
        };


        // show own message
        setMessages((oldMessages)=>[
            ...oldMessages,
            {
                text:message,
                status:"sent"
            }
        ]);


        socket.emit(
            "sendMessage",
            data
        );


        setMessage("");

    };


    return (
        <div>

            <h2>Chat</h2>


            {
                messages.map((msg,index)=>(

                    <div key={index}>

                        <p>
                            {msg.text}
                            {
                              msg.status==="sent"
                              ? " ✓"
                              : " ✓✓"
                            }
                        </p>

                    </div>

                ))
            }


            <input
                value={message}
                onChange={(e)=>setMessage(e.target.value)}
                placeholder="Type message"
            />


            <button onClick={sendMessage}>
                Send
            </button>


        </div>
    );
}


export default Chat;