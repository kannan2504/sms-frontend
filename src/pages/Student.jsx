import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";
import Navbar from "../components/Navbar";
function Student() {
  return (
    <>  
    <Navbar/>
    <div className='container mt-4'>

        <h2>Students</h2>
        <div className="row">
            <div className='col-md-8'><StudentList/></div>
            <div className='col-md-4'><StudentForm/></div>
        </div>
    </div>
    </>
  )
}

export default Student