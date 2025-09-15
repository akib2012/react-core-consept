import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0); /// here setRuns is a functions that is the callable in any placess !!!

    const handleSingles = () => {
        const addSingles = runs + 1;
        setRuns(addSingles);

    }

    const handleFour = () => {
        const addFour = runs + 4;
        setRuns(addFour);
    }

    const handleSix = () => {
        const addSix = runs + 6;
        setRuns(addSix);

    }

    return (

        <div>
            <h3>player: bd batsman</h3>
            <h1>Score: {runs}</h1>

            {/* // runs > 50 ? <p> your run is 50 </p> : null */}
            {/* <>
                {runs > 50 &&  <p> your run is 50 </p>}
               { runs > 100 && <p> you  got cencuri </p>}
               </> */}
            {/* {
                runs > 100 ? (
                    <p>your run is 50</p>
                ) : runs > 500 ? (
                    <p>your run is 50</p>
                ) : (
                    <p>your run is 50</p>
                )
            } */}



            <button onClick={handleSingles}>singles</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>

        </div>
    )
}