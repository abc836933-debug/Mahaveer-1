import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Addteachingstaffs()
 {
  const [name, setName] = useState("");
  const[designation,setDesignation]=useState('');
  const[qualification,setQualification]=useState('');
  const [pic,setPic] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPic(reader.result);
    };
  };

  function addteachingstaffs() {
    const obj = { name,designation,pic,qualification };

    axios
      .post("http://localhost:8080/addteachingstaffs", obj)
      .then((res) =>
        {
           toast.success(res.data)
          clearAll();
  })
      .catch((err) => toast.error(err.response?.data));
  }


  function clearAll()
  {
      setName("");
      setDesignation("");
      setPic("");
      setQualification("");
  }


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-[#D6F4ED] rounded-xl shadow-lg p-7">
        <h2 className="text-2xl font-bold text-[#473472] mb-6 text-center">Add Management & Faculty</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Faculty Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
            <input
             type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
            <input
            type="text"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="bg-white w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {pic && (
            <img
              src={pic}
              alt="Preview"
              className="w-40 h-40 object-cover justify-center rounded-full shadow-md mx-auto"
            />
          )}

          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            onClick={addteachingstaffs}
          >
            Add Teaching Staffs
          </button>
        </div>
      </div>
    </div>
  );
} 
