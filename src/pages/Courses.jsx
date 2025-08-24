import React from 'react'
import Navbar from '../components/Navbar'
import CourseForm from '../components/CourseForm';
import CourseList from '../components/CourseList';
function Courses() {
  return (

  <>  
    <Navbar/>
    <div className='container mt-4'>
        <h2>Courses</h2>
        <div className='row'>
            <div className="col-md-8"><CourseList/></div>
             <div className="col-md-4"><CourseForm/></div>
        </div>

    </div>
</>

  )
}

export default Courses