import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Component/Navbar';
import Footer from './Component/Footer';
// import Home from './Component/Home';
import Postpage from './Component/Postpage';
import Analytic from './Component/Analytic';
import SignUp from './Component/Sign-up';
import Login from './Component/Login';
import Settings from './Component/Setting';
import WelcomePage from './Component/Home';
import Dashboard from './Component/Dashboard';
import ForgetPassword from './Component/pages/forgetPassword';
import VerifyForgotPassword from './Component/pages/verifyForgetPassword';
// import FailedResponse from './Component/loading/Failure';
// import SuccessfulResponse from './Component/loading/success';
import ConnectSocialMedia from './Component/connect';
import AdminPage from './Component/admin/adminPage';
function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        {/* <AdminPage/> */}
        {/* <SuccessfulResponse/>
        <FailedResponse/> */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/Postpage" element={<Postpage />} />
            <Route path="/Analytic" element={<Analytic />} />
            <Route path='/Dashboard' element={<Dashboard/>}/>
            <Route path='/connectSocialMedia' element={<ConnectSocialMedia/>}/>
            <Route path='/SignUp' element={<SignUp/>}/>
            <Route path='/Login' element={<Login/>}/>
            <Route path="/settings" element={<Settings />} />
            <Route path='/ForgetPassword' element={<ForgetPassword/>}/>
            <Route path='/verifyForgetPassword' element={<VerifyForgotPassword/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;