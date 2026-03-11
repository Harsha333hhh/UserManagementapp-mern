import React from 'react'
import { useEffect } from 'react'

function UserList() {
    let [users,setUsers]=React.useState([])
    useEffect=()=>{
        async function getUsers(){
            try{
                let res=await fetch("http://localhost:4000/user-api/users",{
                    method:"GET",
                    headers:{
                        "content-type":"application/json"
                    }
                })
            }
        }
    }
  return (
    <div>
        <h1 className='text-5xl text-center text-red-500'>User List Page</h1>
    </div>
  )
}

export default UserList