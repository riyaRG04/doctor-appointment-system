import React, { useState, useEffect, useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { Link } from 'react-router-dom'

const RelatedDoctors = ({ docId, speciality }) => {

  const { doctors } = useContext(AppContext)
  const [relDocs, setRelDocs] = useState([])

  useEffect(() => {
    if (!speciality || doctors.length === 0) return
    setRelDocs(
      doctors.filter(
        doc => doc.speciality === speciality && doc._id !== docId
      )
    )
  }, [speciality, doctors, docId])

  return (
    <div className="flex flex-col items-center gap-4 my-14 text-gray-800 px-4">

      <h2 className="text-3xl font-semibold text-center">
        Related Doctors
      </h2>

      <p className="text-gray-500 text-center max-w-xl">
        You may also consider consulting these trusted professionals in the same speciality.
      </p>

      <div className="
        w-full max-w-6xl
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
        gap-6 mt-6
      ">
        {relDocs.slice(0, 5).map((doctor) => (
          <Link
            key={doctor._id}
            to={`/appointment/${doctor._id}`}
            className="group"
          >
            <div className="
              bg-white rounded-xl p-6
              border border-gray-100
              shadow-sm
              transition-all duration-300 ease-out
              hover:shadow-lg hover:-translate-y-1
            ">

              {/* Doctor Image */}
              <img
                src={doctor.image}
                alt={doctor.name}
                className="
                  w-28 h-28 rounded-full mx-auto object-cover
                  transition-transform duration-300
                  group-hover:scale-105
                "
              />

              {/* Doctor Info */}
              <div className="mt-4 text-center">
                <p className="text-lg font-semibold text-gray-800">
                  {doctor.name}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {doctor.speciality}
                </p>
              </div>

            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default RelatedDoctors

// original version 
// import React, { useState, useEffect } from 'react'
// import { useContext } from 'react';
// import { AppContext } from '../context/AppContext';
// import { Link } from 'react-router-dom';



// const RelatedDoctors = ({docId, speciality}) => {
  
//     const {doctors} = useContext(AppContext);
//     const [relDocs, setRelDocs] = useState([]);

//     useEffect(() => {
//         if (doctors.length === 0 || !speciality) return;
//         const relatedDoctors = doctors.filter(doc => doc.speciality === speciality && doc._id !== docId);
//         setRelDocs(relatedDoctors);
//     }, [speciality, doctors, docId]);

//   return (
//         <div className="flex flex-col items-center gap-6 my-10 text-gray-800 md:mx-10">
        
//         <h1 className="text-3xl font-semibold text-center">
//             Related Doctors
//         </h1>

//         <p className="text-gray-500 text-medium text-center max-w-xl">
//             You may also consider consulting these trusted professionals in the same speciality.
//         </p>

//         <div className="w-full grid [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))] gap-6 pt-6 px-3 sm:px-0" scroll>
//             {relDocs.slice(0, 5).map((doctor) => (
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
//             ))}
//         </div>
//     </div>
//   )
// }

// export default RelatedDoctors