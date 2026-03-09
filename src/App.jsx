import React, { useContext, useEffect, useState } from 'react'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import Login from './components/Auth/Login'
import { getLocalStorage, setLocatStorage } from './utils/LocalStorage'
import { Authcontext } from './context/AuthProvider'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'

const App = () => {

  const [user, setUser] = useState(null); 
  const [loggedInUserData, setLoggedInUserData] = useState(null)



  const [userData, setUserData] = useContext(Authcontext)
  
  // useEffect(() => {
  //   const loggedInUser = localStorage.getItem("loggedInUser")
  //   if(loggedInUser){
  //   setUser(loggedInUser.role)
  //   }
  
  // },[authData])

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if(loggedInUser){
      const userData =  JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  },[])

  const handleLogin = (email, password) => {
    if(email == 'admin@me.com' && password == '123'){
      setUser('admin')
       localStorage.setItem('loggedInUser',JSON.stringify({role: 'admin'}))
    }else if(userData){
      const employee = userData.find((e)=>email == e.email && e.password == password)
      if(employee){
        setUser('employee')
        setLoggedInUserData(employee)
         localStorage.setItem('loggedInUser',JSON.stringify({role: 'employee', data: employee}))
      }
    }else{
      alert("Invalid")
    }
  }


  return (
    <>
    {/* <div className=" bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
  
<ThemeToggle/>
    {!user ? <Login handleLogin={handleLogin}/> : ""}
    {user == 'admin' ? <AdminDashboard /> : (user == 'employee' ? <EmployeeDashboard data={loggedInUserData}/> : null )}
    </div>  */}
    <div className="relative bg-gray-100 dark:bg-gray-900 transition-colors duration-300 min-h-screen">

      {/* ThemeToggle only above login form */}
      {!user && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-50 mt-16">
          <ThemeToggle />
        </div>
      )}

      {/* Main content */}
      {!user ? (
        <Login handleLogin={handleLogin}/>
      ) : user === 'admin' ? (
        <AdminDashboard changeUser={setUser}/>
      ) : user === 'employee' ? (
        <EmployeeDashboard changeUser={setUser} data={loggedInUserData}/>
      ) : null}

    </div>
    </>
  )
}

export default App


