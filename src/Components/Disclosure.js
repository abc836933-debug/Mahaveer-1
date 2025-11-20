import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Disclosure() {
  const [disclosurelist, setDisclosurelist] = useState([]);

  // Fetch disclosure list (only on click)
  function displaydisclosure() {
    axios
      .get("http://localhost:8080/displaydisclosure")
      .then((res) => {
        setDisclosurelist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }



  return (
    <div className="grid grid-cols-12 min-h-screen px-4 py-10 bg-gradient-to-br from-[#E8F0FF] to-[#F9FBFF] gap-6">

      {/* LEFT SIDE: TITLE (col-span-2) */}
      <div className="col-span-12 md:col-span-2 flex justify-center md:justify-start">
        <h1 className="text-3xl md:text-4xl font-bold text-[#304674] text-center md:text-left drop-shadow-md">
          Mandatory <br />
          <span className="text-orange-400">Disclosure</span>
        </h1>
      </div>

      {/* RIGHT SIDE ACCORDIONS (col-span-10) */}
      <div className="col-span-12 md:col-span-10 space-y-6">

        {/* ACCORDION 1 */}
        <div
          tabIndex="1"
          className="group rounded-xl bg-white p-5 shadow-lg border border-gray-200 cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-[#304674]">General Information</h3>

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/96/Chevron-icon-drop-down-menu-WHITE.png"
              className="h-3 w-4 transition-all duration-500 invert group-focus:-rotate-180" alt="pic1"
            />
          </div>

          <div className="w-full invisible max-h-0 opacity-0 group-focus:visible group-focus:max-h-screen group-focus:opacity-100 overflow-hidden mt-3 text-gray-700 bg-[#F1F5FF] p-4 rounded-lg">
            <table className="w-full border-collapse font-semibold">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Sl.No</th>
                  <th className="p-2 border">Information</th>
                  <th className="p-2 border">Details</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="border p-2">1.</td>
                  <td className="border p-2">NAME OF THE SCHOOL</td>
                  <td className="border p-2">Mahaveer Vidya Mandir</td>
                </tr>

                <tr>
                  <td className="border p-2">2.</td>
                  <td className="border p-2">AFFILIATION NO.(IF APPLICABLE)</td>
                  <td className="border p-2">546575</td>
                </tr>

                <tr>
                  <td className="border p-2">3.</td>
                  <td className="border p-2">SCHOOL CODE (IF APPLICABLE)</td>
                  <td className="border p-2">565465</td>
                </tr>

                <tr>
                  <td className="border p-2">4.</td>
                  <td className="border p-2">COMPLETE ADDRESS</td>
                  <td className="border p-2">1st Main, Sriramapura 2nd Stage, Mysuru</td>
                </tr>

                <tr>
                  <td className="border p-2">5.</td>
                  <td className="border p-2">PRINCIPAL NAME</td>
                  <td className="border p-2">Mrs. Anitha D</td>
                </tr>

                <tr>
                  <td className="border p-2">6.</td>
                  <td className="border p-2">PRINCIPAL QUALIFICATION</td>
                  <td className="border p-2">MA, B.Ed, MS(Counseling)</td>
                </tr>

                <tr>
                  <td className="border p-2">7.</td>
                  <td className="border p-2">SCHOOL EMAIL</td>
                  <td className="border p-2">mhv@mahaveervidyamandhirschool.com</td>
                </tr>

                <tr>
                  <td className="border p-2">8.</td>
                  <td className="border p-2">CONTACT</td>
                  <td className="border p-2">0821-46456546 / 9345346456</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ACCORDION 2 - WITH API LIST */}
        <div
          tabIndex="2"
          className="group rounded-xl bg-white p-5 shadow-lg border border-gray-200 cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-[#304674]">CSS</h3>

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/96/Chevron-icon-drop-down-menu-WHITE.png"
              className="h-3 w-4 transition-all duration-500 invert group-focus:-rotate-180" alt="pic2"
              onClick={displaydisclosure}
            />
          </div>

          <div className="w-full invisible max-h-0 opacity-0 group-focus:visible group-focus:max-h-screen group-focus:opacity-100 overflow-hidden mt-3 text-gray-700 bg-[#F1F5FF] p-4 rounded-lg">

            {/* <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-300 font-semibold">
                  <th className="border p-2">Sl.No</th>
                  <th className="border p-2">Document / Information</th>
                  <th className="border p-2">View</th>
                </tr>
              </thead>

              <tbody>
                {disclosurelist.map((item, index) => (
                  <tr key={index}>
                    <td className="border p-2">{item.disclosureid}</td>
                    <td className="border p-2">{item.description}</td>

                    <td className="border p-2 text-blue-600 underline">
                      <a
                        href={item.files}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Click Here
                      </a>
                    </td>






                  </tr>
                ))}
              </tbody>
            </table> */}

            <table className="w-full border-collapse">
  <thead>
    <tr className="bg-gray-300 font-semibold">
      <th className="border p-2">Sl.No</th>
      <th className="border p-2">Document / Information</th>
      <th className="border p-2">View</th>
    </tr>
  </thead>

  <tbody>
    {disclosurelist.map((item, index) => (
      <tr key={index}>
        <td className="border p-2">{index + 1}</td>
        <td className="border p-2">{item.description}</td>

        <td className="border p-2 text-blue-600 underline">
       <a
  href={item.doc}
  target="_blank"
  rel="noopener noreferrer"
>
  Click Here
</a>

        </td>
      </tr>
    ))} 
  </tbody>
</table>


          </div>
        </div>

        {/* ACCORDION 3 */}
        <div
          tabIndex="3"
          className="group rounded-xl bg-white p-5 shadow-lg border border-gray-200 cursor-pointer transition-all"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-[#304674]">JavaScript</h3>

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/96/Chevron-icon-drop-down-menu-WHITE.png"
              className="h-3 w-4 transition-all duration-500 invert group-focus:-rotate-180" alt="pic3"
            />
          </div>

          <div className="w-full invisible max-h-0 opacity-0 group-focus:visible group-focus:max-h-screen group-focus:opacity-100 overflow-hidden mt-3 text-gray-700 bg-[#F1F5FF] p-4 rounded-lg">
            JavaScript adds interactivity and logic to web applications.
          </div>
        </div>

      </div>
    </div>
  );
}
