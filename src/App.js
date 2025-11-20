import { BrowserRouter as Router,Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Gallery from './Components/Gallery';
import Header from './Components/Header';
import Footer from "./Components/Footer";
import Admin from "./Admincomponents/Admin";
import Admindashboard from './Admincomponents/Admindashboard';
import Addhomepage from "./Admincomponents/Addhomepage";
import Aboutschool from "./Components/Aboutschool";
import Addaboutschool from "./Admincomponents/Addaboutschool";
import Addteachingstaffs from "./Admincomponents/Addteachingstaffs";
import Teachingstaffs from "./Components/Teachingstaffs";
import Addmanagement from './Admincomponents/Addmanagement';
import Management from './Components/Management';
import Adddisclosure from "./Admincomponents/Adddisclosure";
import Disclosure from "./Components/Disclosure";



function App() {
  return (
    <>
     <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
  
        <Route path="/Gallery" element={<Gallery/>} />
        <Route path="/Aboutschool" element={<Aboutschool/>} />
        <Route path="/Teachingstaffs" element={<Teachingstaffs/>} /> 
        <Route path="/Management" element={<Management/>} /> 
        <Route path="/Disclosure" element={<Disclosure/>} />
        {/* <Route path="/Newsevents" element={<Newsevents />} />
    
        <Route path="/Achievements" element={<Achievements/>} />
        <Route path="/Facilities" element={<Facilities />} />
        <Route path="/Academics" element={<Academics />} />
       */}
        
        <Route path="/Admin" element={<Admin/>} /> 
        <Route path="/Admindashboard" element={<Admindashboard/>}> 
       <Route path="Addhomepage" element={<Addhomepage/>} />
       <Route path="Addaboutschool" element={<Addaboutschool/>} />
        <Route path="Addteachingstaffs" element={<Addteachingstaffs/>} />
        <Route path="Addmanagement" element={<Addmanagement/>} />
        <Route path="Adddisclosure" element={<Adddisclosure/>} />
       {/* <Route path="Addgallery" element={<Addgallery/>} />
         <Route path="Addnewsevents" element={<Addnewsevents/>} />
          <Route path="AddAlumini" element={<AddAlumini/>} />
           <Route path="Addachievements" element={<Addachievements/>} />
            <Route path="Addfacilities" element={<Addfacilities/>} />
             <Route path="Adddownloads" element={<Adddownloads/>} />
               */}
    </Route>  
        
      </Routes>
      <Footer/>
      <ToastContainer />  
      </Router>
    </>
  );
}

export default App;
