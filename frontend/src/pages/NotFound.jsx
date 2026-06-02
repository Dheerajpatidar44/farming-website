import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6">
      <img
        src="/images/notfound-farming.svg"
        alt="Page Not Found"
        className="max-w-md w-full mb-8"
      />
      <Link
        to="/"
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-lg transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
