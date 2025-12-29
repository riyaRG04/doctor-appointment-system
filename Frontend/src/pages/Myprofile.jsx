import React, { useState } from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Myprofile = () => {
  const [userData, setUserData] = useState({
    name: "Edward Vincent",
    image: assets.profile_pic,
    email: "richardjameswap@gmail.com",
    phone: "+1 234 567 890",
    address: {
      line1: "123 Main St",
      line2: "Apt 4B",
      city: "New York",
    },
    gender: 'Male',
    dob: '1990-01-01',
  })

  const [isEdit, setIsEdit] = useState(false)

  const updateAddress = (field, value) => {
    setUserData(prev => ({
      ...prev,
      address: { ...prev.address, [field]: value }
    }))
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-sm text-sm">

      {/* Profile Image */}
      <div className="flex flex-col items-center">
        <img
          src={userData.image}
          alt="Profile"
          className="w-32 h-32 rounded-full object-cover"
        />

        {isEdit ? (
          <input
            className="mt-4 text-2xl font-medium bg-gray-50 text-center rounded"
            value={userData.name}
            onChange={(e) =>
              setUserData(prev => ({ ...prev, name: e.target.value }))
            }
          />
        ) : (
          <p className="mt-4 text-2xl font-semibold text-neutral-800">
            {userData.name}
          </p>
        )}
      </div>

      <hr className="my-6" />

      {/* Contact Information */}
      <section>
        <p className="text-neutral-500 font-medium underline mb-3">
          Contact Information
        </p>

        <div className="grid grid-cols-[1fr_3fr] gap-y-3 text-neutral-700">
          <p className="font-medium">Email ID:</p>
          <p className="text-blue-500">{userData.email}</p>

          <p className="font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="bg-gray-100 rounded px-2"
              value={userData.phone}
              onChange={(e) =>
                setUserData(prev => ({ ...prev, phone: e.target.value }))
              }
            />
          ) : (
            <p className="text-blue-500">{userData.phone}</p>
          )}

          <p className="font-medium">Address:</p>
          {isEdit ? (
            <div className="flex flex-col gap-1">
              <input
                className="bg-gray-100 rounded px-2"
                value={userData.address.line1}
                onChange={(e) => updateAddress('line1', e.target.value)}
              />
              <input
                className="bg-gray-100 rounded px-2"
                value={userData.address.line2}
                onChange={(e) => updateAddress('line2', e.target.value)}
              />
              <input
                className="bg-gray-100 rounded px-2"
                value={userData.address.city}
                onChange={(e) => updateAddress('city', e.target.value)}
              />
            </div>
          ) : (
            <p className="text-gray-500 leading-relaxed">
              {userData.address.line1}<br />
              {userData.address.line2}<br />
              {userData.address.city}
            </p>
          )}
        </div>
      </section>

      {/* Basic Information */}
      <section className="mt-6">
        <p className="text-neutral-500 font-medium underline mb-3">
          Basic Information
        </p>

        <div className="grid grid-cols-[1fr_3fr] gap-y-3 text-neutral-700">
          <p className="font-medium">Gender:</p>
          {isEdit ? (
            <select
              className="bg-gray-100 rounded px-2 w-fit"
              value={userData.gender}
              onChange={(e) =>
                setUserData(prev => ({ ...prev, gender: e.target.value }))
              }
            >
              <option>Male</option>
              <option>Female</option>
            </select>
          ) : (
            <p className="text-gray-500">{userData.gender}</p>
          )}

          <p className="font-medium">Date of Birth:</p>
          {isEdit ? (
            <input
              type="date"
              className="bg-gray-100 rounded px-2 w-fit"
              value={userData.dob}
              onChange={(e) =>
                setUserData(prev => ({ ...prev, dob: e.target.value }))
              }
            />
          ) : (
            <p className="text-gray-500">{userData.dob}</p>
          )}
        </div>
      </section>

      {/* Action Button */}
      <div className="mt-8 text-center">
        <button
          className="
            px-8 py-2 rounded-full border border-primary
            hover:bg-primary hover:text-white transition-all
          "
          onClick={() => setIsEdit(!isEdit)}
        >
          {isEdit ? 'Save Profile' : 'Edit Profile'}
        </button>
      </div>
    </div>
  )
}

export default Myprofile

// original version 
// import React from 'react'
// import { useState, useEffect } from 'react'
// import { assets } from '../assets/assets_frontend/assets';

// const Myprofile = () => {

//   const[userData,setUserData]=useState({
//     name:"Edward Vincent",
//     image:assets.profile_pic,
//     email:"richardjameswap@gmail.com",
//     phone:"+1 234 567 890",
//     address:{
//       line1:"123 Main St",
//       line2:"Apt 4B",
//       city:"New York",
//     },
//     gender:'Male',
//     dob:'1990-01-01',
//   });

//   const [isEdit, setIsEdit] = useState(false);

//   return (
//     <div className='max-w-lg flex flex-col gap-2 text-sm'>
//       <img className='w-36 rounded' src={userData.image} alt="Profile Picture"/>
//       {
//         isEdit ? (
//             <input
//               className='bg-gray-50 text-3xl font-medium max-w-60 mt-4' 
//               type="text" value={userData.name} onChange={(e) => setUserData(prev => ({...prev, name: e.target.value}))} />
//         ) : <p className='font-medium text-3xl text-neutral-800 mt-4'> {userData.name}</p>
//       } 
//       <hr className='bg-zinc-400 h-[1px] border-none'/>
//       <div>
//         <p className='text-neutral-500 underline mt-3'>Contact Information:</p>
//         <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
//           <p className='font-medium'>Emial id:</p>
//           <p className='text-blue-400'>{userData.email}</p>
//           <p className='font-medium'>Phone:</p>
//           {
//             isEdit ? (
//             <input
//               className='bg-gray-100 max-w-52'
//               type="text" value={userData.phone} onChange={(e) => setUserData(prev => ({...prev, phone: e.target.value}))} />
//         ) : <p className='text-blue-400'> {userData.phone}</p>
//           }
//           <p className='font-medium'>Address:</p>
//           {
//             isEdit ?
//             <p>
//               <input
//                 className='bg-gray-100 max-w-52'
//                 onChange={(e)=>setUserData(prev=>({...prev, address: {...prev.address, line1: e.target.value}}))} value={userData.address.line1} type="text"/>
//               <br/>
//               <input
//                 className='bg-gray-100 max-w-52' 
//                 onChange={(e)=>setUserData(prev=>({...prev, address: {...prev.address, line2: e.target.value}}))} value={userData.address.line2} type="text"/>
//               <br/>
//               <input
//                 className='bg-gray-100 max-w-52'
//                 onChange={(e)=>setUserData(prev=>({...prev, address: {...prev.address, city: e.target.value}}))} value={userData.address.city} type="text"/>
//             </p>
//             : <p className='text-gray-500'>
//               {userData.address.line1} <br/>
//               {userData.address.line2} <br/>
//               {userData.address.city}
//             </p>
//           }
//         </div>
//       </div>
//       <div>
//         <p className='text-neutral-500 underline mt-3'>Basic Information:</p>
//         <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
//           <p className='font-medium'>Gender:</p>
//           {
//             isEdit ? 
//             <select
//               className='bg-gray-100 max-w-20' 
//               onChange={(e)=>setUserData(prev=>({...prev,gender:e.target.value}))} value={userData.gender}> 
//               <option value='Male'>Male</option>
//               <option value='Female'>Female</option>
//             </select>
//             : <p className='text-gray-400'>{userData.gender}</p>
//           }
//           <p className='font-medium'>Date of Birth:</p>
//           {
//             isEdit ?
//             <input
//               className='max-w-20 bg-gray-100'
//               type="date" value={userData.dob} onChange={(e) => setUserData(prev => ({...prev, dob: e.target.value}))} />
//             : <p className='text-gray-400'>{userData.dob}</p>
//           }
//         </div>
//       </div>
//       <div className='mt-10'>
//         {
//           isEdit ?
//           <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all' onClick={() => setIsEdit(false)}>Save</button>
//           :
//           <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all' onClick={() => setIsEdit(true)}>Edit</button>
//         }
//       </div>
//     </div>
//   )
// }

// export default Myprofile