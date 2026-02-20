"use client"
import React, { useState } from 'react'
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Form } from 'radix-ui';

function AddNewEmployee() {
    const [open, setopen]=useState(false);
  return (
    <div className='mx-1.5 '>
        <Button onClick={()=>setopen(true)}
         className='hover:text-purple-500 mx-4 my-2' >+ Add New Employee</Button>
        <Dialog open={open} onOpenChange={setopen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Add New Employee</DialogTitle>
      <DialogDescription>
        {/* //<form onsubmit={handleSubmit(onSubmit)}> */}
        <div className='flex flex-col py-3'>
            <label>Full Name</label>
            <input placeholder='  Ex.Rishi Kumar'/>
        </div>
                <div className='flex flex-col py-3'>
            <label>Email</label>
            <input placeholder='  Ex. abc@mail.com'/>
        </div>
                <div className='flex flex-col py-3'>
            <label>Contect Number</label>
            <input placeholder='  Ex.+91 9876543210'/>
        </div >
            <div className='flex flex-col py-3'>
            <label>Address</label>
            <input placeholder='  Ex.123 Main Street, City, Country'/>

        </div>
        
            <div className='flex flex-row py-3  justify-end'>
            <Button onClick={()=>setopen(false)} variant='ghost'>Cancel</Button>
            <Button type="submit"
            onClick={()=>console.log("Save clicked")}>Save</Button>
            </div>
        
        
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
    </div>
  )
}

export default AddNewEmployee