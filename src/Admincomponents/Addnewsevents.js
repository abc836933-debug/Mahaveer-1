import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Addnewsevents() {
  const [description, setDescription] = useState("");
  const [eventdate, setEventdate] = useState("");
  const [year, setYear] = useState("");

  function addnewsevents() {
    const obj = { description, eventdate, year };

    axios
      .post("http://localhost:8080/addnewsevents", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  }

  function clearAll() {
    setEventdate("");
    setDescription("");
    setYear("");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-[#D6F4ED] rounded-xl shadow-lg p-7">
        <h2 className="text-2xl font-bold text-[#473472] mb-6 text-center">
          Add News & Events
        </h2>

        <div className="space-y-4">
          {/* Description Textarea */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              rows={6}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-justify"
              placeholder="Enter detailed description..."
            ></textarea>
          </div>

          {/* Event Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Date
            </label>
            <input
              type="datetime-local"
              value={eventdate}
              onChange={(e) => setEventdate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year
            </label>
            <input
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="button"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            onClick={addnewsevents}
          >
            Add News & Events
          </button>
        </div>
      </div>
    </div>
  );
}
