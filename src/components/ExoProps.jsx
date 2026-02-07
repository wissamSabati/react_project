import React from "react";
function ExoProps({module1 ,module2}) {
    return(
    <>
    <h1>la moyenne de {module1} et {module2} est : {(module1 + module2) / 2}</h1>
    </>
    )
}
export default ExoProps;