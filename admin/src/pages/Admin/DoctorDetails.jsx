import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AdminContext } from "../../context/AdminContext";

const DoctorDetails = () => {
  const { id } = useParams();
  const { getDoctorById, selectedDoctor } = useContext(AdminContext);

  useEffect(() => {
    getDoctorById(id);
  }, [id]);

  if (!selectedDoctor) return <p>Loading...</p>;

  return (
    <div className="m-6 max-w-4xl bg-white p-6 rounded-xl shadow">
      <div className="flex gap-6">
        <img
          src={selectedDoctor.image}
          alt=""
          className="w-40 h-40 rounded-xl object-cover"
        />

        <div>
          <h1 className="text-2xl font-semibold">{selectedDoctor.name}</h1>
          <p className="text-gray-600">{selectedDoctor.speciality}</p>
          <p className="mt-2">{selectedDoctor.degree}</p>
          <p className="mt-2 text-sm">{selectedDoctor.about}</p>

          <p className="mt-3 font-medium">
            Fees: ${selectedDoctor.fees}
          </p>

          <p className="mt-1 text-sm">
            Experience: {selectedDoctor.experience}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
