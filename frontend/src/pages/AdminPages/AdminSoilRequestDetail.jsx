import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BASE_URL } from "../../constants/urls";
import { getStoredUser } from "../../utils/authStorage";

const AdminSoilRequestDetail = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [emailText, setEmailText] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/api/soil-testing/${id}`)
      .then((res) => res.json())
      .then((data) => setRequest(data));
  }, [id]);

  const handleSendEmail = () => {
    const subject = `Soil Test Update - ${request.name || ""}`;
    const body = encodeURIComponent(emailText);

    window.location.href = `mailto:${request.email}?subject=${subject}&body=${body}`;
  };

  const handleSendNotification = async () => {
    try {
      const storedUser = getStoredUser();

      const res = await fetch(`${BASE_URL}/api/notifications`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${storedUser?.token}`,
        },
        body: JSON.stringify({
          title: "Soil Request Update",
          message: emailText,
          type: "soil-test",
          targetUserId: request.userId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Backend Error:", data);
        throw new Error(data.message || "Failed");
      }

      if (res.ok) {
        toast.success("Message sent to the user");
      } else {
        toast.error("Failed to send message");
      }

    } catch (error) {
      console.error(error);
      alert("Error sending notification");
    }
  };

  useEffect(() => {
    if (request) {
      setEmailText(`Hello ${request.name},

    We have received your soil testing request.

    Details:
    - Soil Type: ${request.soilType}
    - Village: ${request.village}
    - District: ${request.district}
    - Phone: ${request.phone}

    Our team will contact you shortly.

    Thank you`);
    }
  }, [request]);

  if (!request) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-6">
      {/* ToastContainer to display toast messages */}
      <ToastContainer position="top-right" autoClose={5000} />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-[#1f8f5f]">
            Request Details
          </h1>
          <p className="text-sm text-gray-500">
            View request information and respond to the user.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left side */}
          <div className="lg:col-span-2 bg-gray-50 shadow-sm rounded-xl p-6 border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
              User Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="text-sm font-medium text-gray-800">
                  {request.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-800">
                  {request.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-800">
                  {request.email || "-"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Village</p>
                <p className="text-sm font-medium text-gray-800">
                  {request.village}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">District</p>
                <p className="text-sm font-medium text-gray-800">
                  {request.district}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Soil Type</p>
                <p className="text-sm font-medium text-gray-800">
                  {request.soilType}
                </p>
              </div>
            </div>

            {/* Description full width */}
            <div className="mt-6">
              <p className="text-xs text-gray-500">Description</p>
              <p className="text-sm font-medium text-gray-700 mt-1">
                {request.description || "-"}
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="bg-green-50 rounded-xl p-6 border border-green-100 shadow-sm">
            <h2 className="text-lg font-semibold text-green-800 mb-4">
              Email Draft
            </h2>

            <textarea
              value={emailText}
              onChange={(e) => setEmailText(e.target.value)}
              className="w-full h-48 p-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              onClick={handleSendEmail}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-medium shadow-sm"
            >
              Send Email
            </button>

            <button
              onClick={handleSendNotification}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg font-medium shadow-sm"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSoilRequestDetail;
