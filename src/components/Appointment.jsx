import { useState } from "react";
import { replace, useNavigate } from "react-router-dom";

const Appointment = () => {
  const [form, setForm] = useState({ name: "", email: "", datetime: "" });
  const [submit, setSubmit] = useState(false);
  const [load, setLoad] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmit(true);
    setLoad(true);

    setTimeout(() => {
      setLoad(false);
    }, 1000);
  };

  return (
    <div className=" flex flex-col p-5 pt-30 items-center">
      {submit ? (
        load ? (
          <>
            <div className="flex flex-col h-80 justify-center">
              <div className="loader animate-spin border-4 border-blue-500 border-t-transparent rounded-full w-6 h-6 mx-auto" />
            </div>
          </>
        ) : (
          <>
            <div className="border-2 border-blue-300 rounded-lg h-80 w-sm md:w-md flex flex-col items-center justify-center  p-10 shadow-2xl ">
              <div class="relative w-11 h-11 rounded-full bg-green-500 flex items-center justify-center mb-13">
                <svg
                  class="w-7 h-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h1 className="mb-5 text-xl md:text-2xl text-center">
                Application Submitted Successfully!
              </h1>
              <button
                className="bg-blue-500 text-white rounded-lg w-40 cursor-pointer"
                type="button"
                onClick={(e) => navigate("/", { replace: true })}
              >
                Back to Home
              </button>
            </div>
          </>
        )
      ) : (
        <>
          <h1 className="md:text-2xl ">
            Select your time and date for Appointment
          </h1>
          <form
            onSubmit={handleSubmit}
            className="bg-white flex flex-col p-13 w-100 md:w-150"
          >
            <input
              className="mb-6 h-8 outline-none border-2 rounded-sm border-blue-400"
              type="text"
              placeholder="Name"
              required
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
            />
            <input
              className="mb-6 h-8 outline-none border-2 rounded-sm border-blue-400"
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
            />

            <input
              className="mb-6 h-8 outline-none border-2 rounded-sm border-blue-400 "
              type="datetime-local"
              required
              value={form.datetime}
              onChange={(event) =>
                setForm({ ...form, datetime: event.target.value })
              }
            />
            <button
              type="submit"
              className="bg-blue-500 text-white rounded-lg w-full cursor-pointer"
            >
              Confirm
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default Appointment;
