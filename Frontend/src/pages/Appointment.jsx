import axios from "axios";
import React, { useEffect, useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";

const Appointment = () => {
  const { docid } = useParams();
  const { doctors, currencySymbol, backendUrl, token, getDoctorData } =
    useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const navigate = useNavigate();

  const [doctInfo, setDoctInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDocInfo = async () => {
    const doctInfo = doctors.find((doc) => doc._id === docid);
    setDoctInfo(doctInfo);
    console.log(doctInfo);
  };

  // to get available slots for appointment
  const getAvailableSlots = async () => {
    if (!doctInfo || !doctInfo.slots_booked) return;
    // Fetch available slots logic here
    setDocSlots([]);

    // getting current date
    let todayDate = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(todayDate);
      currentDate.setDate(todayDate.getDate() + i);

      // settng end time of the date with index
      let endTime = new Date(currentDate);
      endTime.setDate(todayDate.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      //setting hours
      if (todayDate.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10,
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeslots = [];
      // while (currentDate < endTime) {
      //   let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      //   let day = currentDate.getDate()
      //   let month = currentDate.getMonth()+1
      //   let year = currentDate.getFullYear()

      //   const slotDate = day +"_"+ month +"_"+ year
      //   const slotTime = formattedTime

      //   const isSlotAvailable = doctInfo.slots_booked[slotDate] && doctInfo.slots_booked[slotDate].includes(slotTime) ? false:true

      //   // add slot to array
      //   if (isSlotAvailable) {
      //     timeslots.push({
      //     datetime: new Date(currentDate),
      //     time: formattedTime
      //   });
      //   }

      //   // increment by 30 minutes
      //   currentDate.setMinutes(currentDate.getMinutes() + 30);
      // }

      // let timeslots = [];

      const sessions = [
        { startHour: 10, endHour: 13 }, // 10 AM – 1 PM
        { startHour: 16, endHour: 21 }, // 4 PM – 9 PM
      ];

      for (let session of sessions) {
        let sessionStart = new Date(currentDate);
        sessionStart.setHours(session.startHour, 0, 0, 0);

        let sessionEnd = new Date(currentDate);
        sessionEnd.setHours(session.endHour, 0, 0, 0);

        // If today, adjust start time to avoid past slots
        if (i === 0) {
          const now = new Date();

          if (now > sessionStart) {
            sessionStart = new Date(now);

            // Round UP to next 30-min slot
            const minutes = sessionStart.getMinutes();
            const remainder = minutes % 30;

            if (remainder !== 0) {
              sessionStart.setMinutes(minutes + (30 - remainder));
            }

            sessionStart.setSeconds(0);
            sessionStart.setMilliseconds(0);
          }
        }

        // If after rounding we crossed session end → skip this session
        if (sessionStart >= sessionEnd) continue;

        while (sessionStart < sessionEnd) {
          let formattedTime = sessionStart.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          let day = sessionStart.getDate();
          let month = sessionStart.getMonth() + 1;
          let year = sessionStart.getFullYear();

          const slotDate = day + "_" + month + "_" + year;

          const isSlotAvailable =
            doctInfo.slots_booked[slotDate] &&
            doctInfo.slots_booked[slotDate].includes(formattedTime)
              ? false
              : true;

          if (isSlotAvailable) {
            timeslots.push({
              datetime: new Date(sessionStart),
              time: formattedTime,
            });
          }

          sessionStart.setMinutes(sessionStart.getMinutes() + 30);
        }
      }

      if (timeslots.length > 0) {
        setDocSlots((prev) => [...prev, timeslots]);
      }
    }
  };

  const bookAppointment = async (req, res) => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }

    if (!docSlots[slotIndex] || docSlots[slotIndex].length === 0) {
      toast.error("No slots available");
      return;
    }

    try {
      const date = docSlots[slotIndex][0].datetime;

      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docid, slotDate, slotTime },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docid]);

  useEffect(() => {
    if (doctInfo) {
      getAvailableSlots();
    }
  }, [doctInfo]);

  useEffect(() => {
    console.log(docSlots);
  }, [docSlots]);

  return (
    doctInfo && (
      <div className="mt-6">
        {/* Doctor Details */}
        <div className="flex flex-col sm:flex-row gap-6 bg-white rounded-xl shadow-sm p-6">
          {/* Doctor Image */}
          <div className="flex-shrink-0">
            <img
              className="bg-primary w-full sm:w-72 rounded-xl object-cover"
              src={doctInfo?.image}
              alt={doctInfo?.name}
            />
          </div>

          {/* Doctor Info */}
          <div className="flex-1">
            {/* Name + Verified */}
            <p className="flex items-center gap-2 text-2xl font-semibold text-gray-900">
              {doctInfo?.name}
              <img
                className="w-5 h-5"
                src={assets.verified_icon}
                alt="Verified"
              />
            </p>

            {/* Degree + Speciality + Experience */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 mt-2">
              <p>{doctInfo?.degree}</p>
              <span className="hidden sm:block">•</span>
              <p>{doctInfo?.speciality}</p>
              <span className="hidden sm:block">•</span>
              <p>{doctInfo?.experience} experience</p>
            </div>

            {/* About */}
            <div className="mt-4">
              <p className="flex items-center gap-2 text-sm font-medium text-gray-900">
                About
                <img src={assets.info_icon} alt="Info" className="w-4 h-4" />
              </p>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed max-w-2xl">
                {doctInfo?.about}
              </p>
            </div>

            {/* Fees */}
            <p className="text-gray-700 font-medium mt-6">
              Appointment Fees:{" "}
              <span className="text-gray-900">
                {currencySymbol}
                {doctInfo?.fees}
              </span>
            </p>
          </div>
        </div>
        {/* --------Booking Slots Section--------
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-900'>
        <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
          {
            docSlots.length  && docSlots.map((slots,index) => (
              <div key={index} className={`text-center py-6 min-w-16 rounded-full cursor-pointer border ${slotIndex === index ? 'border-primary bg-primary/25': 'border-gray-300 bg-white'} px-4 cursor-pointer`} onClick={() => {setSlotIndex(index); setSlotTime('')}}>
                <p> {slots[0] && daysOfWeek[slots[0].datetime.getDay()]}</p>
                  <p>  {slots[0] && slots[0].datetime.getDate()}</p> 
              </div>
            ))
          }
        </div>
        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {
            docSlots.length && docSlots[slotIndex].map((slot, index) =>(
              <p
                onClick={()=> setSlotTime(slot.time)} 
                className={`text-sm font-medium rounded-full cursor-pointer border ${slot.time === slotTime ? 'border-primary bg-primary/25': 'border-gray-300 bg-white'} `} key={index}>{slot.time.toLowerCase()}</p>
            ))
          }
        </div>
        <button className="mt-6 bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/80 transition-colors">Book an Appointment</button>
      </div> */}

        {/* --------Booking Slots Section-------- */}
        <div className="mt-10 sm:ml-72 sm:pl-6">
          <p className="text-lg font-semibold text-gray-900 mb-4">
            Booking Slots
          </p>

          {/* Date selector */}
          <div className="flex gap-3 w-full overflow-x-auto pb-2">
            {docSlots.length > 0 &&
              docSlots.map((slots, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setSlotIndex(index);
                    setSlotTime("");
                  }}
                  className={`
                  min-w-[72px] px-4 py-3 rounded-xl text-center cursor-pointer
                  border transition-all
                  ${
                    slotIndex === index
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-white border-gray-300 text-gray-700 hover:border-primary"
                  }
                `}
                >
                  <p className="text-xs font-medium">
                    {slots[0] && daysOfWeek[slots[0].datetime.getDay()]}
                  </p>
                  <p className="text-lg font-semibold">
                    {slots[0] && slots[0].datetime.getDate()}
                  </p>
                </div>
              ))}
          </div>

          {/* Time selector */}
          <div className="flex flex-wrap gap-3 mt-6">
            {docSlots.length > 0 &&
              docSlots[slotIndex]?.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => setSlotTime(slot.time)}
                  className={`
                  px-4 py-2 rounded-full text-sm font-medium
                  border transition-all
                  cursor-pointer
                  ${
                    slotTime === slot.time
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-gray-700 border-gray-300 hover:border-primary"
                  }
                `}
                >
                  {slot.time.toLowerCase()}
                </button>
              ))}
          </div>

          {/* Book button */}
          <button
            onClick={bookAppointment}
            disabled={!slotTime}
            className={`
            mt-8 px-8 py-3 rounded-full font-medium transition-all
            ${
              slotTime
                ? "bg-primary text-white hover:bg-primary/90 cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }
          `}
          >
            Book Appointment
          </button>
        </div>

        {/* --------Listting related doctors */}
        <RelatedDoctors docId={docid} speciality={doctInfo?.speciality} />
      </div>
    )
  );
};

export default Appointment;

// original sttyling
// return doctInfo && (
//   <div>
//     {/* ----------Doctor details------------ */}
//     <div className='flex flex-col sm:flex-row gap-4'>
//       <div>
//         <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={doctInfo?.image} alt={doctInfo?.name} />
//       </div>
//       <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-[-80px] sm:mt-0'>
//         {/* -------Doctor info like name,speciality,experience,fees,contact details etc------ */}
//         <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
//           {doctInfo?.name}
//           <img className='w-5' src={assets.verified_icon} alt="Verified" />
//         </p>
//         <div className='flex items-center gap-2 text-sm mt-1 text-gray-700'>
//           <p>{doctInfo?.degree} - {doctInfo?.speciality}</p>
//           <p>Experience: {doctInfo?.experience}</p>
//         </div>
//         <div>
//           <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>
//             About <img src={assets.info_icon} alt="Info" />
//           </p>
//           <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{doctInfo?.about}</p>
//         </div>
//         <p className='text-gray-500 font-medium mt-4'>
//           Appointment Fees: <span className='text-gray-600'>{currencySymbol}{doctInfo?.fees}</span>
//         </p>
//       </div>
//     </div>

//   </div>
// )
