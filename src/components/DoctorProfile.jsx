import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import doctors from "../data/doctors";

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find((item) => item.id == id);
  return (
    <>
      <div className="bg-blue-300 h-full max-sm:h-screen p-10 w-full  md:p-40">
        <div className="bg-white flex flex-col md:h-full w-full items-stretch md:flex-row p-6 md:p-0 max-w-4xl">
          <img
            className="max-sm:w-40 self-center max-sm:mb-5"
            src={doctor.img}
            alt={doctor.name}
          />
          <div className="md:p-8 md:text-lg ">
            <h2>
              <span className="text-blue-500">Name:</span> {doctor.name}
            </h2>
            <p>
              <span className="text-blue-500">Specialization:</span>{" "}
              {doctor.specialize}
            </p>
            <p className={doctor.available ? "text-green-800" : "text-red-500"}>
              <span className="text-blue-500">Availability status:</span>{" "}
              {doctor.available ? "Available" : "Not Available"}
            </p>
            <hr className="mt-3 mb-3" />
            <p>{doctor.bio}</p>
            <hr className="mb-3 mt-3" />
            {doctor.available ? (
              <Link to="/appointment">
                <button
                  type="button"
                  className="bg-blue-500 text-white rounded-lg w-40 cursor-pointer"
                >
                  Book Appointment
                </button>
              </Link>
            ) : (
              <button
                type="button"
                className="bg-gray-300 text-gray-600 rounded-lg w-40 "
              >
                Not Available
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default DoctorProfile;
