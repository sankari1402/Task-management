import {BrowserRouter,Routes,Route, Navigate, redirect} from 'react-router-dom'
import { useState } from "react";
import Home from './pages/Home'
import Createpage from './pages/Createpage'

import './App.css'

function App() {
  
const [formData,setFormData] = useState({
        name:"",
        id:"",
        taskName:"",
        taskStatus:"",

    })
    const [tableData,setTableData] = useState([])
    
    const handleFormDataChange  = (key,value)=>{
    console.log({key,value})
    setFormData({
      ...formData,
      [key]:value,
          

    })

    }
 const handleSubmit =(event)=>{
setTableData([...tableData,formData])
 }
 
const handleDelete = (index) => {
  tableData.splice(index,1)
  setTableData([...tableData])
}
    


console.log("form data changed",{tableData,formData})
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/home' element={<Home tableData={tableData} handleDelete ={handleDelete}  />}/>
      <Route path='createpage' element={<Createpage formData={formData} handleFormDataChange={handleFormDataChange} handleSubmit={handleSubmit}/>}/>
      <Route path='*' element={<Navigate to="/home"/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
