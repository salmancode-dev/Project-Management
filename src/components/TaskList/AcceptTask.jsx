import React from 'react'

const AcceptTask = ({data}) => {
  console.log()
  return (
     <div className="h-full shrink-0 w-[300px] py-5 px-4 
      bg-white dark:bg-gray-800 
      shadow-lg rounded-xl 
      hover:scale-[1.03] transition-all duration-300">

        <div className="flex justify-between items-center">
          <h3 className="bg-red-500 dark:bg-red-600 
          text-white text-sm px-3 py-1 rounded-xl">
            {data.category}
          </h3>
          <h4 className="text-base text-gray-600 dark:text-gray-400">
            {data.taskDate}
          </h4>
        </div>

        <h2 className="mt-5 text-2xl font-semibold 
        text-gray-800 dark:text-white">
          {data.taskTitle}
        </h2>

        <p className="text-sm mt-2 
        text-gray-600 dark:text-gray-300">
          {data.taskDescription}
        </p>
       

        <div className="flex justify-between mt-16 gap-3">

  <button className="
  w-1/2 py-2 rounded-lg text-sm font-medium
  bg-green-500 text-white
  hover:bg-green-600
  dark:bg-green-600 dark:hover:bg-green-700
  transition-all cursor-pointer">
    Mark as Completed
  </button>

  <button className="
  w-1/2 py-2 rounded-lg text-sm font-medium
  bg-red-500 text-white
  hover:bg-red-600
  dark:bg-red-600 dark:hover:bg-red-700
  transition-all cursor-pointer">
    Mark as Failed
  </button>

</div>
      </div>
    
     
  )
}

export default AcceptTask
