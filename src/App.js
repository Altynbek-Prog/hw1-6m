import { useState } from "react";
import Num from "./Num";
import Btn from "./Btn";


function App() {
  const [num, setNum] = useState(0);


  return (
    <div className="App">
      
      
      <Num num={num} />
      <Btn setNum={setNum} num={num} />
    </div>
  );
}

  

export default App;