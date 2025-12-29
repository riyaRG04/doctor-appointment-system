import React, { use } from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const TopDoctors = () => {

    const navigate=useNavigate();
    const { doctors } = useContext(AppContext);

    if (!doctors) {
        return null;
    }

    return (
        <div className="flex flex-col items-center gap-6 my-10 text-gray-800 md:mx-10">
        
        <h1 className="text-3xl font-semibold text-center">
            Our Top Ranked Doctors
        </h1>

        <p className="text-gray-500 text-sm text-center max-w-xl">
            Browse through our highly experienced and trusted medical professionals.
        </p>

        <div className="w-full grid [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))] gap-6 pt-6 px-3 sm:px-0">
            {doctors.slice(0, 8).map((doctor) => (
            <Link key={doctor._id} to={`/appointment/${doctor._id}`}>
                
                <div className="
                bg-white rounded-xl p-5
                shadow-sm hover:shadow-xl
                transition-all duration-300 ease-out
                hover:-translate-y-2
                border border-transparent hover:border-blue-100
                ">
                
                <img
                    className="
                    w-24 h-24 rounded-full object-cover mx-auto
                    transition-transform duration-300
                    group-hover:scale-110
                    "
                    src={doctor.image}
                    alt={doctor.name}
                />

                <div className="mt-4 text-center">
                    <p className="text-gray-800 font-semibold">
                    {doctor.name}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                    {doctor.speciality}
                    </p>
                </div>

                </div>
            </Link>
            ))}
        </div>
        <button onClick={()=>{navigate('/doctors'); scrollTo(0,0)}} className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-colors duration-300">
            View All Doctors
        </button>
        </div>
    )
}

export default TopDoctors

//gpt version

// vedio+ copilot version

// import React from 'react'
// import { Link } from 'react-router-dom'
// import { doctors } from '../assets/assets_frontend/assets'

// const TopDoctors = () => {
// return (
//     <div className='flex flex-col items-center gap-4 my-5 text-gray-800 md:mx-10' >
//             <h1 className='text-3xl font-medium'>Our Top ranked Doctors</h1>
//             <div className="w-full grid [grid-template-columns:repeat(auto-fill,minmax(200px,1fr))] gap-6 pt-5 px-3 sm:px-0">
//                     {
//                         doctors.slice(0,10).map((doctor, index) => (
//                             <Link key={index} to={`/doctor/${doctor.id}`}>
//                                 <div className='bg-white rounded-lg shadow-md p-4 hover:shadow-lg hover:bg-blue-50 transition-all duration-300 cursor-pointer animate-fadeIn' style={{animationDelay: `${index * 0.1}s`}}>
//                                     <img className='w-24 h-24 rounded-full object-cover mx-auto hover:scale-110 transition-transform duration-300' src={doctor.image} alt={doctor.name} />
//                                     <p className='text-gray-800 font-medium mt-3 text-center'>{doctor.name}</p>
//                                     <p className='text-gray-500 text-sm text-center'>{doctor.speciality}</p>
//                                 </div>
//                             </Link>
//                         ))
//                     }            
//             </div>
//     </div>
// )
// }

// export default TopDoctors