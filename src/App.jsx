import Navbar from "./components/Navbar.jsx";
import Dashboard from './pages/Dashboard.jsx';
import CourseList from "./components/CourseList.jsx";
import TeacherList from "./components/TeacherList.jsx";
function App() {
  return (
    <>
    <Navbar />
     <Dashboard/>
    
      <TeacherList/>
       <CourseList/>
    
      </>
  );
}

export default App;