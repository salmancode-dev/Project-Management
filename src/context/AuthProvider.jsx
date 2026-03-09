import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocatStorage } from '../utils/LocalStorage'
export const Authcontext = createContext()

const AuthProvider = ({children}) => {

  const [userData, setUserData] = useState(null)

  useEffect(() => {
    setLocatStorage()
    const {employees} = getLocalStorage()
    setUserData(employees)
  },[])

  return (
    <div>
      <Authcontext.Provider value={[userData, setUserData]}>
        {children}
      </Authcontext.Provider>
    </div>
  )
}

export default AuthProvider
