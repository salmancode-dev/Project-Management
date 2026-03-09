
import React from "react";

const TaskListNumbers = ({data}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

      {/* New Tasks */}
      <div className="p-6 rounded-2xl shadow-lg 
      bg-white dark:bg-gray-800 
      transition-all duration-300">

        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{data.taskNumbers.newTask}</h2>
        <p className="text-gray/80 dark:text-white mt-2 font-medium">New Tasks</p>
      </div>

      <div className="p-6 rounded-2xl shadow-lg 
      bg-white dark:bg-gray-800 
      transition-all duration-300">

        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{data.taskNumbers.completed}</h2>
        <p className="text-gray/80 dark:text-white mt-2 font-medium">Completed Tasks</p>
      </div>

      <div className="p-6 rounded-2xl shadow-lg 
      bg-white dark:bg-gray-800 
      transition-all duration-300">

        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{data.taskNumbers.active}</h2>
        <p className="text-gray/80 dark:text-white mt-2 font-medium">Accepted Tasks</p>
      </div>

      <div className="p-6 rounded-2xl shadow-lg 
      bg-white dark:bg-gray-800 
      transition-all duration-300">

        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{data.taskNumbers.failed}</h2>
        <p className="text-gray/80 dark:text-white mt-2 font-medium">Failed Tasks</p>
      </div>

      
    </div>
  );
};

export default TaskListNumbers;
