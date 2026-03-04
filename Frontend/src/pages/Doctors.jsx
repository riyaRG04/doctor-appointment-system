import React, { useContext, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext.jsx'

const Doctors = () => {
  const { doctors } = useContext(AppContext)
  const [searchParams, setSearchParams] = useSearchParams()
  const speciality = searchParams.get('speciality')

  const [filteredDoctors, setFilteredDoctors] = useState([])

  const specialities = [
    'General Physician',
    'Gynecologist',
    'Dermatalogist',  
    'Pediatricians',
    'Neurologist',
    'Gastroenterologist'
  ]

  useEffect(() => {
    if (!doctors) return
    
    if (speciality) {
      setFilteredDoctors(
        doctors.filter(
          doc => doc.speciality?.trim().toLowerCase() === speciality?.trim().toLowerCase()
        )
      )
    } else {
      setFilteredDoctors(doctors)
    }
  }, [speciality, doctors])

  return (
    <div>
      <p className="text-gray-600 text-lg font-medium">
        Doctors Specialist
      </p>

      <div className="flex flex-col sm:flex-row gap-6 mt-6">

        {/* ================= Filters ================= */}
        <div
          className="
            flex sm:flex-col gap-3
            sm:min-w-[220px]
            overflow-x-auto sm:overflow-visible
            pb-2 sm:pb-0
            text-sm
          "
        >
    {/* <div
          className="
            flex sm:flex-col gap-3
            sm:min-w-[220px]

            sticky top-0 sm:static
            z-20 bg-white

            overflow-x-auto sm:overflow-visible
            py-3 sm:py-0
            -mx-4 sm:mx-0 px-4 sm:px-0

            border-b sm:border-none
            text-sm
          "
        > */}

          {specialities.map(item => {
            const isActive = speciality === item

            return (
              <button
                key={item}
                onClick={() =>
                  isActive
                    ? setSearchParams({})
                    : setSearchParams({ speciality: item })
                }
                className={`
                  whitespace-nowrap
                  px-4 py-2 rounded-full sm:rounded
                  border transition-all
                  ${
                    isActive
                      ? 'bg-primary text-white border-primary'
                      : 'border-gray-300 hover:bg-gray-100'
                  }
                `}
              >
                {item}
              </button>
            )
          })}
        </div>

        {/* ================= Doctors Grid ================= */}
        <div
          className="
            w-full grid
            grid-cols-2
            sm:[grid-template-columns:repeat(auto-fill,minmax(220px,1fr))]
            gap-4 sm:gap-6
          "
        >
          {filteredDoctors.length === 0 ? (
            <p className="text-gray-500 col-span-full">
              No doctors found for this speciality.
            </p>
          ) : (
            filteredDoctors.map(doctor => (
              <Link key={doctor._id} to={`/appointment/${doctor._id}`}>
                <div
                  className="
                    bg-white rounded-xl p-4 sm:p-10
                    shadow-sm hover:shadow-xl
                    transition-all duration-300
                    hover:-translate-y-1 sm:hover:-translate-y-2
                    border border-transparent hover:border-blue-100
                  "
                >
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-30 h-30 sm:w-24 sm:h-24 rounded-full object-cover mx-auto"
                  />

                  <div className="mt-3 text-center">
                    <p className="text-gray-800 font-semibold text-sm sm:text-base">
                      {doctor.name}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">
                      {doctor.speciality}
                    </p>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default Doctors


// import React, { useContext, useEffect, useState } from 'react'
// import { Link, useSearchParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext.jsx'

// const Doctors = () => {

//   const { doctors } = useContext(AppContext)
//   const [searchParams, setSearchParams] = useSearchParams()
//   const speciality = searchParams.get('speciality')

//   const [filteredDoctors, setFilteredDoctors] = useState([])

//   const specialities = [
//     'General Physician',
//     'Gynaecologist',
//     'Dermatologist',
//     'Pediatrician',
//     'Neurologist',
//     'Gastroenterologist'
//   ]

//   useEffect(() => {
//     if (!doctors) return

//     if (speciality) {
//       setFilteredDoctors(
//         doctors.filter(
//           doc =>
//             doc.speciality.toLowerCase() === speciality.toLowerCase()
//         )
//       )
//     } else {
//       setFilteredDoctors(doctors)
//     }
//   }, [speciality, doctors])

//   return (
//     <div>
//       <p className="text-gray-600 text-lg font-medium">
//         Doctors Specialist
//       </p>

//       <div className="flex flex-col sm:flex-row gap-6 mt-6">

//         {/* Sidebar Filters */}
//         <div className="flex flex-col gap-3 min-w-[220px] text-sm">
//           {specialities.map(item => {
//             const isActive = speciality === item

//             return (
//               <p
//                 key={item}
//                 onClick={() =>
//                   isActive
//                     ? setSearchParams({})
//                     : setSearchParams({ speciality: item })
//                 }
//                 className={`
//                   px-4 py-2 rounded border cursor-pointer transition-all
//                   ${isActive
//                     ? 'bg-primary text-white border-primary'
//                     : 'border-gray-300 hover:bg-gray-100'}
//                 `}
//               >
//                 {item}
//               </p>
//             )
//           })}
//         </div>

//         {/* Doctors Grid */}
//         <div className="w-full grid [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))] gap-6">
//           {filteredDoctors.length === 0 ? (
//             <p className="text-gray-500 col-span-full">
//               No doctors found for this speciality.
//             </p>
//           ) : (
//             filteredDoctors.map(doctor => (
//               <Link key={doctor._id} to={`/appointment/${doctor._id}`}>
//                 <div className="
//                   bg-white rounded-xl p-5
//                   shadow-sm hover:shadow-xl
//                   transition-all duration-300
//                   hover:-translate-y-2
//                   border border-transparent hover:border-blue-100
//                 ">
//                   <img
//                     src={doctor.image}
//                     alt={doctor.name}
//                     className="w-24 h-24 rounded-full object-cover mx-auto"
//                   />
//                   <div className="mt-4 text-center">
//                     <p className="text-gray-800 font-semibold">
//                       {doctor.name}
//                     </p>
//                     <p className="text-gray-500 text-sm mt-1">
//                       {doctor.speciality}
//                     </p>
//                   </div>
//                 </div>
//               </Link>
//             ))
//           )}
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Doctors

//gpt-version 2

// import React, { useContext, useEffect, useState } from 'react'
// import { Link, useParams, useNavigate } from 'react-router-dom'
// import { AppContext } from '../context/AppContext.jsx'

// const Doctors = () => {

//   const { speciality } = useParams()
//   const navigate = useNavigate()
//   const { doctors } = useContext(AppContext)
//   const [filteredDoctors, setFilteredDoctors] = useState([])

//   useEffect(() => {
//     if (!doctors) return

//     if (speciality) {
//       setFilteredDoctors(
//         doctors.filter(
//           doctor =>
//             doctor.speciality.toLowerCase() === speciality.toLowerCase()
//         )
//       )
//     } else {
//       setFilteredDoctors(doctors)
//     }
//   }, [speciality, doctors])

//   return (
//     <div>
//       <p className="text-gray-600 text-lg font-medium">
//         Doctors Specialist
//       </p>

//       <div className="flex flex-col sm:flex-row items-start gap-6 mt-6">

//         {/* Sidebar */}
//         <div className="flex flex-col gap-3 text-sm text-gray-700 min-w-[220px]">
//           {[
//             'General Physician',
//             'Gynaecologist',
//             'Dermatologist',
//             'Pediatrician',
//             'Neurologist',
//             'Gastroenterologist'
//           ].map(item => (
//             <p
//               key={item}
//               onClick={() =>
//                 speciality === item
//                   ? navigate('/doctors')
//                   : navigate(`/doctors/${item}`)
//               }
//               className={`
//                 px-4 py-2 border rounded cursor-pointer transition-all
//                 ${speciality === item
//                   ? 'bg-primary text-white border-primary'
//                   : 'border-gray-300 hover:bg-gray-100'}
//               `}
//             >
//               {item}
//             </p>
//           ))}
//         </div>

//         {/* Doctors grid */}
//         <div className="w-full grid [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))] gap-6">
//           {filteredDoctors.map((doctor) => (
//             <Link key={doctor._id} to={`/appointment/${doctor._id}`}>
//               <div className="
//                 bg-white rounded-xl p-5
//                 shadow-sm hover:shadow-xl
//                 transition-all duration-300
//                 hover:-translate-y-2
//                 border border-transparent hover:border-blue-100
//               ">
//                 <img
//                   className="w-24 h-24 rounded-full object-cover mx-auto"
//                   src={doctor.image}
//                   alt={doctor.name}
//                 />

//                 <div className="mt-4 text-center">
//                   <p className="text-gray-800 font-semibold">
//                     {doctor.name}
//                   </p>
//                   <p className="text-gray-500 text-sm mt-1">
//                     {doctor.speciality}
//                   </p>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Doctors

//gpt-version-1


// import React, { useContext, useEffect, useState } from 'react'
// import { Link, Navigate, useParams } from 'react-router-dom'
// import { AppContext } from '../context/AppContext.jsx'

// const Doctors = () => {

//   const { speciality } = useParams();
//   const { doctors } = useContext(AppContext);
//   const [filteredDoctors, setFilteredDoctors] = useState([]);

//   const applyfilter = () => {
//     if (speciality) {
//       const filtered = doctors.filter(doctor => doctor.speciality.toLowerCase() === speciality.toLowerCase());
//       setFilteredDoctors(filtered);
//     } else {
//       setFilteredDoctors(doctors);
//     }
//   }

//   useEffect(() => {
//     applyfilter();
//   }, [speciality, doctors]);

//   return (
//     <div>
//       <p className='text-gray-600'>Doctors Specialist.</p>
//       <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
//         <div className='flex flex-col gap-4 text-sm text-gray-600'>
//           <p onClick={()=> speciality ==='General Physician' ? Navigate('/doctors') : Navigate('/doctors/General Physician')} className={`w-[94vw] sm:w--auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>General Physician</p>
//           <p onClick={()=> speciality ==='Gynaecologist' ? Navigate('/doctors') : Navigate('/doctors/Gynaecologist')} className={`w-[94vw] sm:w--auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Gynaecologist</p>
//           <p onClick={()=> speciality ==='Dermatologist' ? Navigate('/doctors') : Navigate('/doctors/Dermatologist')} className={`w-[94vw] sm:w--auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Dermatologist</p>
//           <p onClick={()=> speciality ==='Pediatrician' ? Navigate('/doctors') : Navigate('/doctors/Pediatrician')} className={`w-[94vw] sm:w--auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Pediatrician</p>
//           <p onClick={()=> speciality ==='Neurologist' ? Navigate('/doctors') : Navigate('/doctors/Neurologist')} className={`w-[94vw] sm:w--auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Neurologist</p>
//           <p onClick={()=> speciality ==='Gastroenterologist' ? Navigate('/doctors') : Navigate('/doctors/Gastroenterologist')} className={`w-[94vw] sm:w--auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer`}>Gastroenterologist</p>
//         </div>
//         <div className='w-full grid grid-cols-auto gap-4 gap-y-8 pt-6 px-3 sm:px-0'>
//           {
//             filteredDoctors.map((doctor) => (
//             <Link key={doctor._id} to={`/appointment/${doctor._id}`}>
                
//                 <div className="
//                 bg-white rounded-xl p-5
//                 shadow-sm hover:shadow-xl
//                 transition-all duration-300 ease-out
//                 hover:-translate-y-2
//                 border border-transparent hover:border-blue-100
//                 ">
                
//                 <img
//                     className="
//                     w-24 h-24 rounded-full object-cover mx-auto
//                     transition-transform duration-300
//                     group-hover:scale-110
//                     "
//                     src={doctor.image}
//                     alt={doctor.name}
//                 />

//                 <div className="mt-4 text-center">
//                     <p className="text-gray-800 font-semibold">
//                     {doctor.name}
//                     </p>
//                     <p className="text-gray-500 text-sm mt-1">
//                     {doctor.speciality}
//                     </p>
//                 </div>

//                 </div>
//             </Link>
//             ))
//           }
          
//         </div>
//       </div>

//     </div>
//   )
// }

// export default Doctors