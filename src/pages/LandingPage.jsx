import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import doctors from "../data/doctors";
import DoctorCard from "../components/DoctorCard";

const LandingPage = () => {
  const [search, setSearch] = useState("");
  const data = doctors.filter((item) => {
    const lower = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(lower) ||
      item.specialize.toLowerCase().includes(lower)
    );
  });

  return (
    <>
      <div className="bg-blue-400 h-11 p-2 flex justify-center">
        <div className="bg-white rounded-lg border-2 border-blue-200">
          <SearchIcon className="bg-transparent overflow-hidden" />
          <input
            className="rounded-lg w-62 md:w-70 bg-white outline-none ml-1"
            type="search"
            value={search}
            placeholder="search by name or specialization"
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>
      <div className="bg-blue-100 p-5 lg:pl-20 lg:pr-20">
        {!data[0] ? (
          <div className="h-screen pt-20 flex h-screen flex-col text-center items-center">
            <SearchIcon class="h-50" />
            <h1 className="text-lg md:text-xl max-sm:w-sm">
              Sorry, we didn't find any results matching this search.
            </h1>
          </div>
        ) : (
          <ul className="grid sm:grid-cols-3 lg:gap-5 gap-3 justify-items-center h-full lg:text-2xl">
            {data.map((item) => (
              <DoctorCard key={item.id} doctor={item} />
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default LandingPage;
