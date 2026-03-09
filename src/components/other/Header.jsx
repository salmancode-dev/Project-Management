// import React, { useState } from 'react'
// import ThemeToggle from '../ThemeToggle/ThemeToggle'

// const Header = (props) => { 
//   // const [username, setUsername] = useState('');

//   // if(!data){
//   //   setUsername('Admin')
//   // } else{
//   //   setUsername(data.firstName)
//   // }

//   const logOut = () => {
//     localStorage.setItem("loggedInUser","")
//     // window.location.reload()
//     props.changeUser('')
//   }
//   return (
//     <div className='flex items-end justify-between'>
//       <h1 className='text-2xl font-medium  text-black dark:text-white'>Hello <br /> <span className='text-3xl font-semibold'>username 👋</span></h1>
      
//       <div className='flex gap-6'>
        
//         <button className='bg-red-600 px-3 py-2 rounded-lg 
//             hover:bg-red-700 
//             text-white
//             font-semibold 
//             transition-all duration-300
//         cursor-pointer' onClick={logOut}> Log Out</button>
//         <div>
//           <ThemeToggle/>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Header


import React from 'react'
import ThemeToggle from '../ThemeToggle/ThemeToggle'

const Header = ({data, changeUser}) => {

  const logOut = () => {
    localStorage.setItem("loggedInUser","")
    changeUser('')
  }

  const username = data ? data.firstName : "Admin"

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium text-black dark:text-white'>
        Hello <br />
        <span className='text-3xl font-semibold'>
          {username} 👋
        </span>
      </h1>

      <div className='flex gap-6'>
        <button
          className='bg-red-600 px-3 py-2 rounded-lg 
          hover:bg-red-700 
          text-white
          font-semibold 
          transition-all duration-300
          cursor-pointer'
          onClick={logOut}
        >
          Log Out
        </button>

        <ThemeToggle/>
      </div>
    </div>
  )
}

export default Header