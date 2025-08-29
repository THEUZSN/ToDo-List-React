import { useState } from "react";
import AddTask from "./components/AddTasks";
import Tasks from "./components/tasks";
import "./index.css";
function App() {
  const [tasks, setTasks] = useState([
    {
      id:1,
      title: "Estudar Programação",
      description:"Entrar no mercado de trabalho",
      isCompleted: false
    },
    {
      id:2,
      title: "Estudar Historia",
      description:"Entrar no mercado de trabalho",
      isCompleted: false
    },
    {
      id:3,
      title: "Estudar Matematica",
      description:"Entrar no mercado de trabalho",
      isCompleted: false
    }

  ]);

  function onAddTaskSubmit(title,description){
    const newTask = {
      id:tasks.length+1,
      title: title,
      description:description,
      isCompleted: false
    };
    setTasks([...tasks, newTask])
  }

  function onDeleteTaskClick(taskId){
    const newTasks = tasks.filter((task)=>task.id != taskId)
    setTasks(newTasks)
  }

  function onTaskClick(taskId){
    const newTasks = tasks.map((task)=>{
      if(task.id==taskId){
        return {...task,isCompleted: !task.isCompleted}
      }
      return task;
    })
    setTasks(newTasks);
  }
  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">Gerenciador de Tasks</h1>
        <AddTask onAddTaskSubmit={onAddTaskSubmit}/>
        <Tasks tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick}/>
        
        
      </div>
    </div>
  );
}
export default App;
