import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Addaboutschool()
 {
  const [aboutschools,setAboutschools] = useState("");
  const[ourpatron,setOurpatron]=useState('');
  const[vissionmission,setVissionmission]=useState('');
  const[corevalues,setCoreValues]=useState('');


  function addaboutschool() {
      debugger;
    const obj = {aboutschools, ourpatron,vissionmission,corevalues};
  
    axios
      .post("http://localhost:8080/addaboutschool", obj)
      .then((res) =>
        {
           toast.success(res.data)
          clearAll();
  })
      .catch((err) => toast.error(err.response?.data));
  }


  function clearAll()
  {
      setAboutschools("");
      setCoreValues("");
      setOurpatron("");
      setVissionmission("");
  }


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full  rounded-xl shadow-lg p-7 bg-[#D6F4ED]">
        <h2 className="text-2xl font-bold text-[#473472] mb-6 text-center">Add About School</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">About School</label>
            <textarea
            rows={6}
                value={aboutschools}
              onChange={(e)=>setAboutschools(e.target.value)}
              className="w-full px-4  bg-white py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 m-3"
            />
          </div>

           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Our Patron</label>
            <textarea
            rows={6}
                value={ourpatron}
              onChange={(e)=>setOurpatron(e.target.value)}
              className="w-full px-4  bg-white py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 m-3"
            />
          </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vission & Mission</label>
            <textarea
            rows={6}
                value={vissionmission}
              onChange={(e)=>setVissionmission(e.target.value)}
              className="w-full px-4  bg-white py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 m-3"
            />
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Core Values</label>
            <textarea
            rows={6}
                value={corevalues}
              onChange={(e)=>setCoreValues(e.target.value)}
              className="w-full px-4  bg-white py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 m-3"
            />
          </div>

          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors m-3"
            onClick={addaboutschool}
          >
            Add About School
          </button>
        </div>
      </div>
  );
}
