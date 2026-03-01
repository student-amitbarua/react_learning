
// import React from 'react'


// const App = () => {

// const name='ron';
// const names = ['abir', 'rafsan', 'ashik', 'sami'];

// const x = 15;
// const y = 10;
// const loggedIn = true;

// const styles = {
//   color: 'red',
//   fontSize: '55px'
// };



//   return (
//     <>
//     <div className='text-5xl'>App</div>
//     <p style={styles}>hello {name}</p>
//     <p>the sum of {x} and {y} is {x+y}</p>
//     <ul>
//       {names.map((name, index) => 
//       <li key={index}>{name}</li>)}
//     </ul>

      {/* {loggedIn ? <h1>hello Member</h1> : <h1>hello guest</h1>} */}
//       {loggedIn && <h1>hello Member</h1> }

//     </>
//   )
// }

// export default App;


import React from 'react'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'

import HomePage from './pages/HomePage';
import MainLayout from './layouts/MainLayout';
import JobsPage from './pages/JobsPage';
import NotFoundPages from './pages/NotFoundPages';
import JobPage , {jobLoader} from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage from './pages/EditJobPage';



const App = () => {

  // add new job
const addJob = async (newJob) =>{
  await fetch('/api/jobs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newJob)
  });
  return;
}

// delete job

const deleteJob = async (id) =>
{
   const res = await fetch(`/api/jobs/${id}`, {
    method: 'DELETE',
  });
  return;
}

//update job

const updateJob = async (job) =>{
   await fetch(`/api/jobs/${job.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(job),
  });

}


const router = createBrowserRouter(
  createRoutesFromElements(

    <Route path='/' element={<MainLayout />}>

      <Route index element={<HomePage/>} />
      <Route path='/jobs' element={<JobsPage/>} />
      <Route path='/add-job' element={<AddJobPage addJobSubmit={addJob}/>} />
       <Route
          path='/edit-job/:id'
          element={<EditJobPage updateJobSubmit={updateJob} />}
          loader={jobLoader}
        />

      <Route path='/jobs/:id' element={<JobPage deleteJob={deleteJob}/>} loader={jobLoader} />

      <Route path='*' element={<NotFoundPages/>} />

    </Route>
  )
);


  return <RouterProvider router={router} />
};

export default App;