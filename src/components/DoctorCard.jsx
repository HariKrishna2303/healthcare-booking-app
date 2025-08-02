import { Link } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="bg-white p-5 rounded-lg text-center shadow-lg transition hover:-translate-y-2">
      <img
        className="rounded-full mb-3 max-sm:w-50 max-sm:h-50 "
        src={doctor.img}
        alt={doctor.name}
      />
      <h2>{doctor.name}</h2>
      <p>
        Specialist in{" "}
        <span className="italic font-bold">{doctor.specialize}</span>
      </p>
      <p className={doctor.available ? "text-green-500" : "text-red-500"}>
        {doctor.available ? "Available" : "Not Available"}
      </p>
      <Link to={`/doctors/${doctor.id}`}>
        <button
          className="bg-blue-500 text-white rounded-lg w-40 cursor-pointer"
          type="button"
        >
          View Profile
        </button>
      </Link>
    </div>
  );
};
export default DoctorCard;
