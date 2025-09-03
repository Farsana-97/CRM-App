import React, { useEffect, useState } from "react";
import axios from "axios";

export const Dashboard = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3000/customer/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCustomers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCustomers();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
      <header className="bg-blue-600 text-white py-12 shadow-md">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Welcome, <span className="text-yellow-300">User</span> 👋
          </h1>
          <p className="text-lg md:text-xl">Here are our valued customers</p>
        </div>
      </header>

      <main className="flex-1 px-6 py-10">
        <div className="max-w-6xl mx-auto grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {customers.length > 0 ? (
            customers.map((x) => (
              <div
                key={x._id}
                className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition transform hover:-translate-y-1 border-t-4 border-blue-600"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{x.name}</h3>
                <p className="text-gray-600 mb-1"><strong>Email:</strong> {x.email}</p>
                <p className="text-gray-600 mb-1"><strong>Phone:</strong> {x.phone}</p>
                <p className="text-gray-600"><strong>Address:</strong> {x.address}</p>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500 text-lg p-6">
              No customers available 👀
            </div>
          )}
        </div>
      </main>

      <footer className="bg-gray-100 text-center py-4 text-gray-700 text-sm">
        © 2025 CRM App . All rights reserved.
      </footer>
    </div>
  );
};
