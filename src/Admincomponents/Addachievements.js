import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Addachievements()
 {
  const [name, setName] = useState("");
  const[description,setDescription]=useState('');
  const [photo,setPhoto] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPhoto(reader.result);
    };
  };

  function addachievements() {
    const obj = { name,description,photo };

    axios
      .post("http://localhost:8080/addachievements", obj)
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
      setDescription("");
      setPhoto("");
  }


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-[#D6F4ED] rounded-xl shadow-lg p-7">
        <h2 className="text-2xl font-bold text-[#473472] mb-6 text-center">Add Achievements</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              row={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {photo && (
            <img
              src={photo}
              alt="Preview"
              className="w-full h-40 object-cover rounded-lg shadow-md"
            />
          )}

          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            onClick={addachievements}
          >
            Add Achievements
          </button>
        </div>
      </div>
    </div>
  );
}
