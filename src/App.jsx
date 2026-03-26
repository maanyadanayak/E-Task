import { useState , useEffect} from 'react'
import Navbar from './components/navbar'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';
import './App.css'

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let taskString = localStorage.getItem("tasks")
    if(taskString) {
      let tasks = JSON.parse(taskString)
      setTasks(tasks)
    }
  }, [])

  const saveToLS = (params) => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }

  const handleEdit = (e, id) => {
    let t = tasks.filter(i=>i.id === id)
    setTask(t[0].task)
    let newTasks = tasks.filter(item =>{
      return item.id != id;
    })
    setTasks(newTasks)
    saveToLS()
  }

  const handleDelete = (e, id) => {
    
    let index = tasks.findIndex(item =>{
      return item.id === id;
   })

    let newTasks = tasks.filter(item => {
      return item.id != id;
    });
    
    setTasks(newTasks)
    saveToLS()
  }

  const handleChange = (e) => {
    setTask(e.target.value)
  }

  const handleAdd = () => {
    setTasks([...tasks, {id: uuidv4(), task, isCompleted: false}])
    setTask("")
    saveToLS()
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = tasks.findIndex(item =>{
      return item.id === id;
   })

    let newTasks = [...tasks];
    newTasks[index].isCompleted = !newTasks[index].isCompleted;
    setTasks(newTasks)
    saveToLS()
  }

  return (
    <>
    <Navbar />
      <div className = "container mx-auto mt-10  bg-rose-100 p-5 rounded">
        <h3 className = "text-xl font-bold">Add Task</h3>
        <div className = "flex space-x-2 mt-5">
          <input onChange = {handleChange} value = {task} className = "w-1/2 bg-white border rounded-xl border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"  />
          <button onClick = {handleAdd} disabled = {task.length <= 3}className = "bg-teal-500 disabled:bg-teal-500 hover:bg-blue-400 text-white font-bold py-1 px-2 rounded-xl">Add</button>
        </div>
        <input type = "checkbox" onChange = {toggleFinished} checked = {showFinished}/> Show finished tasks
        <div className = "mt-5 flex flex-col space-y-2">
          
          <h3 className = "text-xl font-bold">My Tasks</h3>

          {tasks.length === 0 && <div className='m-5'>Oops!! No tasks to display... Create your Tasks now!</div>}

          {tasks.map (item =>{

          
          return (showFinished || !item.isCompleted) && <div key = {item.id} className = "task flex w-1/2 justify-between">
            <input onChange = {handleCheckbox} type='checkbox' checked = {item.isCompleted} name = {item.id} id = ""/>
          <div className={item.isCompleted ? "line-through" : ""}>{item.task}</div>
          <div className = "buttons gap-2 flex h-full"> 
           
            <button onClick = {(e) => {handleEdit(e, item.id)}} className = "bg-teal-500 hover:bg-blue-400 text-white  font-bold py-1 px-2 rounded-xl"><FaEdit /></button>
             <button onClick = {(e) => {handleDelete(e, item.id)}} className = "bg-teal-500 hover:bg-blue-400 text-white font-bold py-1 px-2  rounded-xl "><MdDelete /></button> 
            
          </div>
          </div>
          })}


        </div>
      </div>
    </>
  )
}

export default App
