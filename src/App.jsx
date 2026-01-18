import { useRef, useState } from 'react'
import './App.css'

function App() {
  //  const btnRef = useRef(); 

  // function HandleChange(){
  //    btnRef.current.style.backgroundColor = "blue";
  // }
  // return (
  //   <>
  //     <button ref={btnRef}>change my color</button>
  //     <br />
  //     <br />
  //     <button onClick={HandleChange} >click to cange color</button>
  //   </>
  // )
  const [time,setTime] = useState(0);
  let timeRef = useRef(null);

  function handleStart(){
   timeRef.current = setInterval(()=>{
      setTime(time=>time+1)}
      ,1000)
  }

  function handleStop(){
    clearInterval(timeRef.current);
    timeRef.current = null;
  }

  function handleReset(){
    handleStop();
    setTime(0);
  }
  
  return(
    <>
       <p>Timer : {time}</p>
       <br />
       <br />
       <button onClick={handleStart}>Start Timer</button>

       <br />
       <br />

       <button onClick={handleStop}>Stop Timer</button>
       <br />
       <br />
       <button onClick={handleReset}>Reset Timer</button>

    </>
  )
}

export default App
