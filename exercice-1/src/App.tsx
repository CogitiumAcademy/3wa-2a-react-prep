import Wrapper from "./components/Wrapper";
import "./App.css";

function App() {
  const numbers: number[] = [4, 3, 7];

  return <Wrapper numbers={numbers} />;
}

export default App;