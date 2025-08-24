import TeacherList from "../components/TeacherList";
import TeacherForm from "../components/TeacherForm";
import Navbar from '../components/Navbar'

function Teachers() {
  return (
    <>  
    <Navbar/>
     <div className='container mt-4'>
        <h2>Teachers</h2>
        <div className='row'>
            <div className="col-md-8"><TeacherList/></div>
             <div className="col-md-4"><TeacherForm/></div>
        </div>

    </div>
    </>
  )
}

export default Teachers