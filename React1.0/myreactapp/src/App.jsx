
import './App.css'
import Title from "./Title.jsx"
import Button  from './Button.jsx';
import ProductTab from './ProductTab.jsx';
function handleClick(){
  console.log("hellow");
}
function App() {
  return (
  <>
  <button onClick={handleClick}>click me</button>
  <ProductTab></ProductTab>
  </>
 
  );
}

export default App
