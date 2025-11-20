import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Admin()
 {
    const[emailid,setEmailid]=useState('');
    const[password,setPassword]=useState('');
    const navigate=useNavigate();
  
  function adminlogincheck()
  {
      axios
        .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
        .then((res)=>{
          toast.success(res.data);
          navigate("/Admindashboard");
        })
        .catch((err)=>{
          toast.error(err.response.data);
        });
  }

  return (
    <>
<div className="min-h-screen flex items-center justify-center p-4">
  <div className="max-w-md w-full  bg-[#D6F4ED] rounded-xl shadow-lg p-8">
    <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Sign In</h2>
    
    <form className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input 
          type="email" value={emailid}
          onChange={(e)=>setEmailid(e.target.value)}
          className="w-full text-gray-500 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          placeholder="example@gmail.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
        <input 
          type="password" value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="w-full text-gray-500 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          placeholder="••••••••"
        />
      </div>

 <button
  type="button"
  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
  onClick={adminlogincheck}
>
  Sign In
</button>

    </form>
  </div>
</div>
    </>
  )
}
