import { Link } from "react-router-dom";

function ClubCard({ club }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={club.image}
        alt={club.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">{club.name}</h2>
        <p className="text-gray-600 mb-4">{club.shortDescription}</p>

        <Link
          to={`/clubs/${club.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ClubCard;
