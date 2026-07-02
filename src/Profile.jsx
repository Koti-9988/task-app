import React from "react";
import { MessageContext } from "./MessageContext";
import { useContext } from "react";

function Profile(){


    const user = useContext(MessageContext)

    return(

        <>
        
        <div>
            <h1>{user.name}</h1>
        </div>
        
        </>

    )

}
 export default Profile;