import { Navigate, useNavigate } from "react-router-dom"

function Home ({tableData,handleDelete}){
    const navigator = useNavigate()
    const handleSubmit = ()=>{
       navigator("/Createpage")
    }

    


    
    return(
        <>
        <div>
            
        <h1 className="text-3xl font-bold">Task Management Table</h1>
        <button className=" mt-7 border px-3 py-2 bg-blue-700 text-white text-xl rounded-lg " onClick={handleSubmit}> Add Task</button>
        </div>
        <div>
     <table className="mt-6 ">
        
        
               <thead className="bg-green-400 text-2xl">
                <tr className="border ">
                    <th className="border border-black w-56 py-3">Name</th>
                    <th className="border border-black w-56">ID</th>
                    <th className="border border-black w-56">Taskname</th>
                    <th className="border border-black w-56">Taskstatus</th>
                    <th className="border border-black w-56">Action </th>
                </tr>
            </thead>
        
          <tbody>
                {tableData.map((data,idx)=>{
                    return(
                        <tr key={idx} className="text-xl">
                    <td className="border border-black py-2">{data.name}</td>
                    <td  className="border border-black py-2">{data.id}</td>
                    <td  className="border border-black py-2">{data.taskName}</td>
                    <td  className="border border-black py-2">{data.taskStatus}</td>
                    <td  className="border border-black py-2">
                       <button  className="border  px-3 py-1 bg-blue-700 text-white rounded-md" onClick={()=>{
                        handleDelete(idx)
                       }}>Delete</button>
                    </td>
                </tr>
                    )
                })}
               
            </tbody>
          
          
          

        </table>
        
        
        
</div>
        
        </>
            
    )
}
export default Home