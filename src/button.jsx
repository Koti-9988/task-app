import React from "react";

function Button({children,color,onClick }){

    return(
        <>

        <button style={{color:"white",padding:"5px 20px", backgroundColor:"green", borderRadius: "5px",  border: "none",}} onClick={onClick}>

            {children}

        </button>
        
        </>
    )
}
export default Button;