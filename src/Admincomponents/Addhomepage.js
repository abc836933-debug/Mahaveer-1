import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Addhomepage()
 {
  const [pic,setPic] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPic(reader.result);
    };
  };

  function addhomepage() {
    const obj = {pic };

    axios
      .post("http://localhost:8080/addhomepage", obj)
      .then((res) =>
        {
           toast.success(res.data)
          clearAll();
  })
      .catch((err) => toast.error(err.response?.data));
  }


  function clearAll()
  {
      setPic("");
  }


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full  rounded-xl shadow-lg p-7 bg-[#D6F4ED]">
        <h2 className="text-2xl font-bold text-[#473472] mb-6 text-center">Add Home Page</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="w-full px-4  bg-white py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 m-3"
            />
          </div>

          {pic && (
            <img
              src={pic}
              alt="Preview"
              className="w-full h-40 object-cover rounded-lg shadow-md"
            />
          )}

          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors m-3"
            onClick={addhomepage}
          >
            Add Home Page
          </button>
        </div>
      </div>
  );
}
