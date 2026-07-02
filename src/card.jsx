import React from "react";

function Card({ title, description }) {

    return (
        <>
            <div className="card">

                {/* <image scr={image} alt={title} width="200" /> */}

                <h5>{title}</h5>

                <p>{description}</p>

            </div>

        </>
    )
}
export default Card;