import { useState } from "react";
import { clubs } from "../data/clubs";
import ClubCard from "../components/ClubCard";

function Clubs() {
  const [sortOrder, setSortOrder] = useState("asc");
  const [viewMode, setViewMode] = useState("grid");
  const sortedClubs = [...clubs].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    }

    return b.name.localeCompare(a.name);
  });
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Campus Clubs</h1>
      <div className="flex gap-4 mb-6">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="asc">Name A-Z</option>
          <option value="desc">Name Z-A</option>
        </select>
        <button
          onClick={() => setViewMode("grid")}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Grid
        </button>
        <button
          onClick={() => setViewMode("list")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          List
        </button>
      </div>

      <div
        className={
          viewMode === "grid"
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "flex flex-col gap-6"
        }
      >
        {sortedClubs.map((club) => (
          <ClubCard key={club.id} club={club} />
        ))}
      </div>
    </div>
  );
}

export default Clubs;
