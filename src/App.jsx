
import './App.css'
import StudentInfo from './component/StudentInfo'
import Navbar from './component/Navbar'


function App() {
 

  return (
    <>
    <div>
      <Navbar/>
      <StudentInfo name="kashem" roll="420"/>
      <StudentInfo name="joshim" roll="50"/>
      <StudentInfo name="forid" roll="70"/>
    </div>
      
      </>

  )
}



export default App


