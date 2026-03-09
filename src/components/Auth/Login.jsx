import { useState } from "react";

const Login = ({handleLogin}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (e) => {
   e.preventDefault()
   handleLogin(email,password)
   setEmail("")
   setPassword("")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl bg-white dark:bg-gray-800">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
          Login
        </h2>

        <form onSubmit={(e)=>
          submitHandler(e)
        } className="space-y-5 p-5">
          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 
              dark:border-gray-600 
              bg-white dark:bg-gray-700 
              text-gray-800 dark:text-white 
              focus:outline-none focus:ring-2 focus:ring-green-500 
              transition-all duration-300"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 
              dark:border-gray-600 
              bg-white dark:bg-gray-700 
              text-gray-800 dark:text-white 
              focus:outline-none focus:ring-2 focus:ring-green-500 
              transition-all duration-300"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-1/2 ml-22 mt-4 py-2 rounded-lg bg-green-600 
            hover:bg-green-700 
            text-white font-semibold 
            transition-all duration-300
            cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
