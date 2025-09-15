
import './App.css'
import Counter from './Counter';
import Batsman from './batsman';
import batsman from './batsman';
function App() {

function handleClick(){
  alert("clicked me");
}


const addmore = (num) => {
      const result = num + 5;
      alert(`the tottal number is : ${result}`); // here inner alert ,  use kora jai na sodo +  and `` use kora lage

}



// const handleClick3 = () => alert("click no3 button");

  return (
    <>
      
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <button onClick={handleClick}>click me</button>
      <button onClick={function handleClick2(){
        alert("clicke 2222");
      }}>click me 2</button>
      <button onClick={() => alert("clilllll")}>click me 3</button>
      {/* for perme pert pass through any functions then use extra arrow functions inner html */}

      <button onClick={() => addmore(10)}>click me add more</button>

      

      
    </>
  )
}

export default App
