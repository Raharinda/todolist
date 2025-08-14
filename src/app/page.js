"use client"
import {useState} from "react";
import Image from "next/image";


export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [edit, setEdit] = useState(null);

const handleAddTask = () => {
  const trimmed = input.trim();
  if (!trimmed) return;

  if (edit !== null) {
    const updatedTasks = [...tasks];
    updatedTasks[edit] = trimmed;
    setTasks(updatedTasks);
    setEdit(null);
  } else {
    setTasks([...tasks, { text: trimmed, completed: false }]);
  }
  setInput("");
};


  const toggleTaskCompletion = (index) => {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        return {...task, completed: !task.completed};
      }
      return task;
    });
    setTasks(updatedTasks);
  }
  



  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div>
      <h1 className="text-xl ">To Do List</h1>
      <input 
        type="text"
        placeholder="Add A Task"
        className="border p-2 rounded w-full mb-4 center"
        value={input}
        onChange={(e) => setInput(e.target.value)}/>
      <button className="bg-blue-500 text-white p-2 rounded w-full mb-4" onClick={handleAddTask}>Add New Task</button>
      </div>


      <div className="grid flex-col content-between">
        <ul className="w-120 max-w-md bg-white shadow-md rounded-lg p-4">
          <div className="flex flex-col gap-3">
          {tasks.map((task, index) => (
            <li key={index} className="flex justify-between">
              <div>
                <input 
                className="p-2 rounded mr-2"
                type="checkbox"
                onClick={ () => toggleTaskCompletion(index)}/>
                <span style={{textDecoration: task.completed ? "line-through" : "none" }}>{task.text}</span>
              </div>
              <div className="flex">
                <button 
                  className="bg-red-500 text-white p-1 rounded ml-2"
                  onClick={() => setTasks(tasks.filter((_, i) => i !== index))}>
                  Delete
                </button>
                <button 
                  className="bg-green-500 text-white p-1 rounded ml-2"
                  onClick={() => {
                    setInput(task.text);
                    setEdit(index);
                  }}>
                  Edit
                </button>
              </div>
            </li>
          )
          )}
          </div>
          
        </ul>
      </div>
      
    </div>
  );
  }