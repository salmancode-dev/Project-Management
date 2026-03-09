
import React, { useContext } from 'react'
import { Authcontext } from '../../context/AuthProvider'

const AllTask = () => {

  const [userData,setUserData] = useContext(Authcontext)
  

  return (
    <div className="p-5 rounded mt-5   
    bg-gray-100 dark:bg-gray-900 transition-colors duration-300">

      <div  className="bg-white dark:bg-gray-800  
      mb-2 py-8 px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 text-center 
      rounded-lg shadow-md 
      ">
        {/* hover:scale-[1.02] hover:shadow-lg 
      transition-all duration-300 */}

        <h2  className="text-gray-800 dark:text-gray-200 font-bold">
          Employee
        </h2>
       <h2  className="text-gray-800  dark:text-gray-200 font-bold">
         
          New Task
        </h2>
        <h2  className="text-gray-800  dark:text-gray-200 font-bold">
          
          Active Task
        </h2>
        <h2  className="text-gray-800  dark:text-gray-200 font-bold">
          
          Completed
        </h2>
        <h2  className="text-gray-800  dark:text-gray-200 font-bold">
          
          Failed
        </h2>
      </div>

<div >
  {userData.map((e, index) => {
        return <div key={index} className="bg-white dark:bg-gray-800 
      mb-2 py-4 px-4 grid grid-cols-5 text-center 
      rounded-lg shadow-md 
      hover:scale-[1.02] hover:shadow-lg 
      transition-all duration-300">

        <h2  className="text-gray-800 dark:text-gray-200 font-medium">
          {e.firstName}
        </h2>
        <h2  className="text-gray-800 dark:text-gray-200 font-medium">
          {e.taskNumbers.newTask}
        </h2>
        <h2  className="text-gray-800 dark:text-gray-200 font-medium">
          {e.taskNumbers.active}
        </h2>
         <h2  className="text-gray-800 dark:text-gray-200 font-medium">
          {e.taskNumbers.completed}
        </h2>
         <h2  className="text-gray-800 dark:text-gray-200 font-medium">
          {e.taskNumbers.failed}
        </h2>
      </div>
      })}
</div>

    </div>
  )
}

export default AllTask