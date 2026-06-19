import { useParams } from "react-router-dom";
import { useState } from "react";
import { clubs } from "../data/clubs";

function ClubDetail() {
  const { clubId } = useParams();
  const club = clubs.find((club) => club.id === clubId);
  const [joined, setJoined] = useState(() => {
    const joinedClubs = JSON.parse(localStorage.getItem("joinedClubs")) || [];
    return joinedClubs.includes(clubId);
  });

  function handleJoin() {
    const joinedClubs = JSON.parse(localStorage.getItem("joinedClubs")) || [];

    if (!joinedClubs.includes(clubId)) {
      joinedClubs.push(clubId);
      localStorage.setItem("joinedClubs", JSON.stringify(joinedClubs));
    }

    setJoined(true);
  }

  if (!club) {
    return <h1 className="text-center text-2xl mt-10">Club Not Found</h1>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <img
        src={club.image}
        alt={club.name}
        className="w-full h-96 object-cover rounded-lg"
      />
      <h1 className="text-4xl font-bold mt-6 mb-4">{club.name}</h1>
      <p className="text-gray-700 mb-6">{club.description}</p>
      <h2 className="text-2xl font-bold mb-3">Upcoming Events</h2>
      <ul className="list-disc ml-6">
        {club.events.map((event, index) => (
          <li key={index} className="bg-gray-100 p-3 rounded mb-2">
            {event}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        {joined ? (
          <p className="text-green-600 font-bold text-lg">
            ✓ You have joined this club!
          </p>
        ) : (
          <button
            onClick={handleJoin}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Join Club
          </button>
        )}
      </div>
    </div>
  );
}

export default ClubDetail;
