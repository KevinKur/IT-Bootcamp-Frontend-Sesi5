import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl font-bold mb-6">Discover Campus Clubs</h1>
          <p className="text-lg text-gray-600 mb-8">
            Find communities that match your interests, join exciting events,
            and connect with fellow students.
          </p>
          <Link
            to="/clubs"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Explore Clubs
          </Link>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1766136809105-389cfdcfd7f0?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Campus Clubs"
            className="
              rounded-xl
              shadow-lg
            "
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
