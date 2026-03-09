import React, { useContext, useState } from 'react'
import { Authcontext } from '../../context/AuthProvider';

const CreateTask = () => {

  const [userData,setUserData] = useContext(Authcontext)

  const [taskTitle,setTaskTitle] = useState("");
  const [taskDescription,setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const [newTask,setNewTask] = useState({})

const submitHandler = (e) => {
  e.preventDefault()

  const taskObj = {
    taskTitle,
    taskDescription,
    taskDate,
    category,
    active:false,
    newTask:true,
    failed:false,
    completed:false
  }

  const data = [...userData]

  data.forEach((elem)=>{
    if(assignTo === elem.firstName){
      elem.tasks.push(taskObj)
      elem.taskNumbers.newTask += 1
    }
  })

  setUserData(data)

  setTaskTitle("")
  setTaskDescription("")
  setTaskDate("")
  setCategory("")
  setAssignTo("")
}
  


  return (
    <div className="mt-8">

        <form onSubmit={(e)=>{submitHandler(e)}} className="w-full max-w-6xl mx-auto 
        bg-white dark:bg-gray-800 
        shadow-2xl rounded-2xl 
        p-8 
        flex flex-col md:flex-row gap-8 
        transition-all duration-300">

          {/* LEFT SIDE */}
          <div className="w-full md:w-1/2 space-y-6">

            {/* Task Title */}
            <div>
              <label
              className="block mb-2 text-sm font-semibold 
              text-gray-700 dark:text-gray-300">
                Task Title
              </label>
              <input
              value={taskTitle}
              onChange={(e)=>setTaskTitle(e.target.value)}
                type="text"
                placeholder="Make a UI design"
                className="w-full px-4 py-2 rounded-lg 
                border border-gray-300 dark:border-gray-600
                bg-gray-50 dark:bg-gray-700
                text-gray-800 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-green-500
                transition-all duration-300"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block mb-2 text-sm font-semibold 
              text-gray-700 dark:text-gray-300">
                Date
              </label>
              <input
              value={taskDate}
              onChange={(e)=>setTaskDate(e.target.value)}
                type="date"
                className="w-full px-4 py-2 rounded-lg 
                border border-gray-300 dark:border-gray-600
                bg-gray-50 dark:bg-gray-700
                text-gray-800 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-green-500
                transition-all duration-300"
              />
            </div>

            {/* Assign To */}
            <div>
              <label className="block mb-2 text-sm font-semibold 
              text-gray-700 dark:text-gray-300">
                Assign To
              </label>
              <input
              value={assignTo}
              onChange={(e)=>setAssignTo(e.target.value)}
                type="text"
                placeholder="Employee Name"
                className="w-full px-4 py-2 rounded-lg 
                border border-gray-300 dark:border-gray-600
                bg-gray-50 dark:bg-gray-700
                text-gray-800 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-green-500
                transition-all duration-300"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block mb-2 text-sm font-semibold 
              text-gray-700 dark:text-gray-300">
                Category
              </label>
              <input
              value={category}
              onChange={(e)=>setCategory(e.target.value)}
                type="text"
                placeholder="Design, Development, etc"
                className="w-full px-4 py-2 rounded-lg 
                border border-gray-300 dark:border-gray-600
                bg-gray-50 dark:bg-gray-700
                text-gray-800 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-green-500
                transition-all duration-300"
              />
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="w-full md:w-1/2 flex flex-col">

            <label className="block mb-2 text-sm font-semibold 
            text-gray-700 dark:text-gray-300">
              Description
            </label>

            <textarea
            value={taskDescription}
            onChange={(e)=>setTaskDescription(e.target.value)}
              rows="10"
              placeholder="Write task details here..."
              className="placeholder:text-black dark:placeholder:text-white w-full px-4 py-3 rounded-lg 
              border border-gray-300 dark:border-gray-600
              bg-gray-50 dark:bg-gray-700
              text-gray-800 dark:text-white
              resize-none
              focus:outline-none focus:ring-2 focus:ring-green-500
              transition-all duration-300"
            ></textarea>

            {/* Button */}
            <button
              type="submit"
              className="mt-6 py-3 w-1/3 ml-42 rounded-lg 
              bg-green-600 hover:bg-green-700
              text-white font-semibold
              transition-all duration-300"
            >
              Create Task
            </button>

          </div>

        </form>

      </div>
  )
}

export default CreateTask
