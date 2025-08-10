
import { useNavigate } from "react-router-dom"

function Createpage({handleFormDataChange,handleSubmit}){
    const navicator = useNavigate()
    const redirectToHome = () => {
    navicator("/home");
  };

  const onSubmit = (event) => {
    event.preventDefault();
    handleSubmit(); // save data
    redirectToHome(); // navigate
  };
   

    return(
     <>
    
    <form className="mt-4 border w-96 ml-96 bg-slate-200 rounded-xl" onSubmit={onSubmit}>
         <h1 className=" text-3xl font-bold mt-3">Task</h1>
        <label className="mt-4 text-xl ">Name:</label> 
        <input type="type"  className="border border-black mt-4 ml-12 pl-2 outline-none"  onChange={(event)=>{
            const {value} = event.target
            handleFormDataChange ("name",value)
        }} required/><br/>
        <label className="mt-4 text-xl">ID:</label>
        <input type="" className="mt-4 ml-20 border pl-2 border-black outline-none" onChange={(event)=>{
            const {value} = event.target;
            handleFormDataChange ("id",value)
        }}required ></input><br/>
        <label className="mt-4 text-xl">Taskname:</label>
        <input type="text" className="mt-4 ml-2 border pl-2 border-black outline-none " onChange={(event)=>{
            const {value} = event.target
            handleFormDataChange ("taskName",value)
        }} required></input><br/>
        <label className="mt-4 text-xl">Taskstatus:</label>
        <input type="text" className="mt-4 ml-2 border pl-2 border-black outline-none" onChange={(event)=>{
            const {value} = event.target
            handleFormDataChange ("taskStatus",value)
        }} required></input><br/>
        <button type="submit"   className="mt-3 border px-4 py-1 mb-2 bg-blue-700 text-white rounded-md">Add</button>
    </form>
    </>
    )
}
export default Createpage