import { useState } from 'react';
import './App.css'
import Counter from './components/Counter'
import Timer from './components/Timer'
import Form from './components/Form';
import CounterReducer from './components/CounterReducer';

function App() {

  const [showTimer, setShowTimer] = useState(true);
  
  return (
    <>
      <Counter />

      {/* <Timer /> */} 

      <div>
        <button type="button" onClick={() => setShowTimer((prev) => !prev)}>
          {showTimer ? "Masquer le timer" : "Afficher le timer"}
        </button>

        {showTimer && <Timer />}
      </div>

      <Form />

      <CounterReducer />
    </>
  )
}

export default App
