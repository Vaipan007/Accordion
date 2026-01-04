
import { Accordion } from './Accordion'
import './App.css'
import data from './data.json'
function App() {
  

  return (
    <>
      <h1>Accordion</h1>
      {
        data.faqs.map((obj,index) => <Accordion key={index} qna={obj}/>)
      }
      
    </>
  )
}

export default App
