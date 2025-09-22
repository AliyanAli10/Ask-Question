import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar'; 
import Login from './pages/Loginki';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Contact from './pages/Contact';
import AskQuestion from './pages/AskQuestion';
import HomePage from './components/HomePage'; 
import Post from './components/Post';
import About from './pages/About'; 
import AllSubjects from "./components/allsubject"; 
import PrivacyPolicy from './components/PrivacyPolicy';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <div className="main-content">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home message="Welcome to the Home Page!" />} />
            <Route path="/search" element={<HomePage />} /> 
            <Route path="/about" element={<About message="We are a company providing excellent services." />} />
            <Route path="/contact" element={<Contact message="Contact us at: AskQuery.com" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/sidebar" element={<Sidebar />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/ask" element={<AskQuestion />} />
            <Route path="/post" element={<Post />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/allsubject" element={<AllSubjects subjects={[  "English","Science","Math","Urdu","Physics","Chemistry","Biology","History","Geography","Economics","Political Science","Sociology","Psychology","Philosophy","Computer Science","Environmental Studies","Islamic Studies","Civics","HTML","CSS","JavaScript","React","Node.js","C","C++","C#","Java","Python","PHP","Ruby","Go","Kotlin","Swift","TypeScript","SQL","R","MATLAB","Dart","Rust","Perl","Scala","Angular","Vue.js","Next.js","Express.js","MongoDB","MySQL","PostgreSQL","Firebase"]} />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
