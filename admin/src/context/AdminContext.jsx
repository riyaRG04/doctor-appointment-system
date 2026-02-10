import { createContext, useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AdminContext = createContext();

const AdminContextProvider = (props) => {

    const [aToken,setAToken]=useState(localStorage.getItem('aToken') || '');
    const[doctors,setDoctors]=useState([])

    const backendURL=import.meta.env.VITE_BACKEND_URL;

    const getAllDoctors=async()=>{
        try {
            const{data}=await axios.post(
                backendURL+'/api/admin/all-doctors',
                {},
                {headers:{Authorization:`Bearer ${aToken}`}}
            )
            if(data.success){
                setDoctors(data.doctors)
                console.log(data.doctors)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const changeAvailability = async (docId) => {
        try {
            const { data } = await axios.post(
                backendURL + '/api/admin/change-availability',
                {docId}, 
                {headers:{Authorization:`Bearer ${aToken}`}}
            )
            if (data.success) {
                toast.success(data.message)
                getAllDoctors() // it will update the data 
            } else {
                toast.message(data.message)
            }
        } catch (error) {
            
        }
    }

    const [selectedDoctor, setSelectedDoctor] = useState(null);

    const getDoctorById = async (id) => {
        try {
            const { data } = await axios.get(
                `${backendURL}/api/admin/doctors-list/${id}`,
                {
                    headers: { Authorization: `Bearer ${aToken}` },
                }
            );
            if (data.success) {
                setSelectedDoctor(data.doctor);
            }
        } catch (error) {
            toast.error("Failed to fetch doctor details");
        }
    };


    const value={
        aToken,
        setAToken,
        backendURL,
        doctors,
        getAllDoctors,
        changeAvailability,
        selectedDoctor,
        getDoctorById
    }

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider