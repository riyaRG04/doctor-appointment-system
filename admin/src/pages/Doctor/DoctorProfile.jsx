import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const DoctorProfile = () => {

  const { dToken, profileData, getProfileData, setProfileData, backendURL } = useContext(DoctorContext)
  const { currency } = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)

  const updateProfile = async (params) => {
    try {

      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available
      }

      const { data } = await axios.post(
        backendURL + '/api/doctor/update-profile',
        updateData,
        { headers: { Authorization: `Bearer ${dToken}` } }
      )

      if (data.success) {
        toast.success(data.message)
        setIsEdit(false)
        getProfileData()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
      console.log(error)
    }
  }

  const handleAddressChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value
      }
    }))
  }

  useEffect(() => {
    if (dToken) {
      getProfileData()
    }
  }, [dToken])

  return profileData && (
    <div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:flex md:gap-8">
          <div>
            <img className="w-full md:w-64 h-64 object-cover rounded-xl bg-primary/10" src={profileData.image} alt='' />
          </div>

          <div className="flex-1 mt-6 md:mt-0">
            {/* Doctor info Name Degree and Experience */}
            <p className="text-3xl font-semibold text-gray-800">{profileData.name}</p>
            <div className='flex items-center gap-2 mt-1 text-gray-600'>
              <p>{profileData.degree} - {profileData.speciality}</p>
              <span className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full">
                {profileData.experience}
              </span>
            </div>


            {/* Doctor About */}
            <div>
              <p className='flex items-center gap-1 text-sm font-medium text-neutral-800 mt-3'>About:</p>
              <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{profileData.about}</p>
            </div>
            <div className="border-t border-gray-100 my-4"></div>
            <p className='text-gray-600 font-medium mt-4'>
              Appointment Fee: <span className='text-gray-800'>
                {currency} {isEdit
                  ? <input
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    type='number' onChange={(e) => setProfileData(prev => ({ ...prev, fees: e.target.value }))} value={profileData.fees ?? ''}   ></input>
                  : profileData.fees}</span>
            </p>
            <div className="border-t border-gray-100 my-4"></div>
            <div className='flex gap-2 py-2'>
              <p>Address:</p>
              <p className='text-sm'>
                {isEdit ? (
                  <input
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    type="text"
                    value={profileData.address?.line1 || ''}
                    onChange={(e) => handleAddressChange('line1', e.target.value)}
                  />
                ) : profileData.address?.line1}
                <br />

                {isEdit ? (
                  <input
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    type="text"
                    value={profileData.address?.line2 || ''}
                    onChange={(e) => handleAddressChange('line2', e.target.value)}
                  />
                ) : profileData.address?.line2}
                <br />

                {isEdit ? (
                  <input
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    type="text"
                    value={profileData.address?.line3 || ''}
                    onChange={(e) => handleAddressChange('line3', e.target.value)}
                  />
                ) : profileData.address?.line3}
              </p>
            </div>

            <div className='flex gap-1 pt-2'>
              <input
                onChange={() => isEdit && setProfileData(prev => ({ ...prev, available: !prev.available }))}
                checked={profileData.available} type='checkbox' name='' id='' />
              <label htmlFor=''>Available </label>
            </div>

            {
              isEdit
                ? <button
                  onClick={updateProfile}
                  className="mt-6 px-5 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition">Save</button>
                : <button
                  onClick={() => setIsEdit(true)}
                  className="mt-6 px-5 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition">Edit</button>
            }

          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorProfile