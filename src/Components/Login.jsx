import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 ">
      <form className="bg-white p-10 rounded shadow w-full max-w-md">
        <h2 className="text-gray-900 text-3xl font-medium pb-5 text-center">Login</h2>
        
        <div className="pt-5">
          <label className="text-gray-900  ">Email</label>
            <input
              type="text"
              name="email"
              placeholder="Enter Email id"
              className="p-2 border border-gray-900 w-full"
            />
        </div>
          <div className="pt-5">
          <label className="text-gray-900">Password</label>
            <input
              type="text"
              name="password"
              placeholder="Enter Password"
              className="p-2 border border-gray-900 w-full"
            />
          </div>
          <div>
            <button className="bg-gray-900 text-white font-medium">Login</button>
          </div>
      </form>
    </div>
  );
};

export default Login;
