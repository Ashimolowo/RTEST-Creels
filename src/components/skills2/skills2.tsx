import { useState } from "react";
import { skills2Props } from "./skills2.types";

export const Skills2 = (props: skills2Props) => {
    const {skills2} = props;
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    return(
        <>
        <ul>
            {skills2.map((skill) => {
                return <li key={skill}>{skill}</li>
            })}
        </ul>
        {isLoggedIn ? (<button>Start learning</button>) : (<button onClick={() => setIsLoggedIn(true)}>Login</button>)}
    </>
    )
}