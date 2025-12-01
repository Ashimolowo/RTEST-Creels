import { useEffect, useState } from "react";
import { skills3Props } from "./skills3.types";

export const Skills3 = (props: skills3Props) => {
    const {skills3} = props;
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
            {skills3.map((skill) => {
                return <li key={skill}>{skill}</li>
            })}
        </ul>
        {isLoggedIn ? (<button>Start learning</button>) : (<button onClick={() => setIsLoggedIn(true)}>Login</button>)}
    </>
    )
}