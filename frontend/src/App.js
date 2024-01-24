import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css'
import About from "./pages/About";
import CreateProfile from "./pages/CreateProfile";
import Profiles from './pages/Profiles';
import Profile from './pages/Profile';
import EditProfile from "./pages/EditProfile";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (<>
    <Router>
    <Header/>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/createprofile" element={<PrivateRoute Component={CreateProfile}/>} />
        <Route path="/profiles" element={<PrivateRoute Component={Profiles}/>} />
        <Route path="/profile/:id" element={<Profile/>} />
        <Route path="/editprofile/:id" element={<PrivateRoute Component={EditProfile}/>} />
      </Routes>
    </Router>
    <ToastContainer/>
    </>
  );
}

export default App;
