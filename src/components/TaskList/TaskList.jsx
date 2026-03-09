
import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({data}) => {
  return (
    <div
      id="taskList"
      className="h-100 overflow-x-auto px-4 flex items-center justify-center gap-12 flex-nowrap w-full py-5 mt-10"
    >
     {data.tasks.map((elem, index) => {
      if(elem.active) {
        return <AcceptTask key={index} data={elem}/>
      }
      if(elem.newTask){
        return <NewTask key={index} data={elem}/>
      }
      if(elem.completed) {
        return <CompleteTask key={index} data={elem}/>
      }
      if(elem.failed) {
        return <FailedTask key={index} data={elem}/>
      }
     })}

    </div>
  );
};

export default TaskList;