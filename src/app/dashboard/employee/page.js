import React from 'react'
import AddNewEmployee from './_component/AddNewEmployee'


function page() {
  return (
    <div>
        <h2 className='font-bold text-2xl mx-4 flex justify-between items-center'>Employee Management
           <AddNewEmployee/>
        </h2>
    </div>
  )
}

export default page