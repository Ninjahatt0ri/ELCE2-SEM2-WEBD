import { useState } from 'react'

import './App.css'
import Student from './student';
function App() {
  const [count, setCount] = useState(0)

  return (
    
    <div>
    <h1>student information</h1>
    <Student/>
    <Student name="ansh pratap shahi"
    course="electrical and computer engineering"
    marks="405" />
    <Student
    name="adarsh srivastava"
    course="electrical and computer engineering"
    marks="89" />
    </div>
    
  )
}

export default App;
