import React from 'react'
import {useForm} from 'react-hook-form'
function AddUser() {
  const {register, handleSubmit,formState:{errors}} = useForm()


  return (
    <div>
        <h1 className='text-5xl text-center text-red-500'>Add User</h1>
        <div className='flex justify-center mt-10'>
            <form className='flex flex-col'> 
       <input className='border-2 p-2 m-2' type="text" {...register("username", {required: true})} placeholder="Username"></input>
        <input className='border-2 p-2 m-2' type="email" {...register("email", {required: true})} placeholder="email"></input>
         <input className='border-2 p-2 m-2' type="date" {...register("dob", {required: true})} placeholder="dob"></input>
          <input className='border-2 p-2 m-2' type="number" {...register("phone", {required: true})} placeholder="Phone"></input>
           <button className='bg-green-200 p-2 mt-5 border-2' type="submit">Submit</button>
            </form>
        </div>
    </div>
  )}

export default AddUser