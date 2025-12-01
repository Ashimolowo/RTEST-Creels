import { useEffect, useState } from "react";
import { skills4Props } from "./skills4.types";

export const Skills4 = (props: skills4Props) => {
    const {skills4} = props;
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    // useEffect(() => {
    //     setTimeout(() => {
    //         setIsLoggedIn(true)
    //     }, 500);
    // }, []);

     useEffect(() => {
       setTimeout(() => {
         setIsLoggedIn(true);
       }, 1002);
     }, []);
    
    return(
        <>
        <ul>
            {skills4.map((skill) => {
                return <li key={skill}>{skill}</li>
            })}
        </ul>
        {isLoggedIn ? (<button>Start learning</button>) : (<button onClick={() => setIsLoggedIn(true)}>Login</button>)}
    </>
    )
}