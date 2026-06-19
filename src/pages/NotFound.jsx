import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-6xl font-bold">404</h1>

      <p className="text-xl mt-4">Page Not Found</p>

      <Link
        to="/"
        className="
          inline-block
          mt-6
          bg-blue-600
          text-white
          px-6
          py-3
          rounded
        "
      >
        Back To Home
      </Link>
    </div>
  );
}

export default NotFound;
