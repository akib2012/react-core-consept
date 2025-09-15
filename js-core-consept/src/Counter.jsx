import { useState } from "react"

export default function Counter() {
    const [count, setCount]= useState(0); /// use starte here 

    const counterStyle = {
        border: '2px solid red'


    }

    const addHandle = () => {
        const newnum = count + 1;
        setCount(newnum);
    }

    return (
        <div style={counterStyle}>
            <h3>count: {count}</h3>
            <button onClick={addHandle}>add</button>
        </div>
    )
}