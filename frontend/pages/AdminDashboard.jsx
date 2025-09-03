import React, { useState, useEffect } from "react";
import axios from "axios";
import { UserPlus, Users, Trash2, Edit3 } from "lucide-react";

export const AdminDashboard = () => {
  const [customers, setCustomers] = useState([]);

  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [editingId, setEditingId] = useState(null);

  // Get all customers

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


  useEffect(() => {
    fetchCustomers();
  }, []);



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (editingId) {
        await axios.patch(`http://localhost:3000/customer/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Customer updated successfully!");

      } else {
        await axios.post("http://localhost:3000/customer/", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Customer added successfully!");
      }
      setForm({ name: "", email: "", phone: "", address: "" });
      setEditingId(null);
      fetchCustomers();
    } catch (error) {
      console.error(error);
    }
  };



  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3000/customer/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Customer deleted!");
      fetchCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  

  const handleEdit = (customer) => {
    setForm({ 
        name: customer.name,
        email: customer.email, 
        phone: customer.phone, 
        address: customer.address 
    });
    setEditingId(customer._id);
  };

  return (
    <div className="pl-20 pr-20 pt-6 mx-auto bg-blue-50  min-h-screen">
      <h1 className="text-3xl font-extrabold text-blue-700 flex items-center gap-2 mb-6">
        <Users className="w-8 h-8" /> Admin Dashboard
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6 mb-8 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blue-700">
          <UserPlus className="w-5 h-5 text-blue-600" />
          {editingId ? "Edit Customer" : "Add New Customer"}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Customer Name"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Phone"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            type="text"
            placeholder="Address"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <button
            type="submit"
            className="col-span-2 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            {editingId ? "Update Customer" : "Add Customer"}
          </button>
        </form>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
        <h2 className="text-xl font-semibold mb-4 text-blue-700">Customer List</h2>

        <div className="overflow-x-auto">
  <table className="w-full border-collapse min-w-[600px]">
    <thead className="bg-blue-100">
      <tr>
        <th className="border p-3 text-left">Name</th>
        <th className="border p-3 text-left">Email</th>
        <th className="border p-3 text-left">Phone</th>
        <th className="border p-3 text-left">Address</th>
        <th className="border p-3 text-center">Actions</th>
      </tr>
    </thead>
    <tbody>
      {customers.map((x) => (
        <tr key={x._id} className="hover:bg-gray-50 transition">
          <td className="border p-3">{x.name}</td>
          <td className="border p-3">{x.email}</td>
          <td className="border p-3">{x.phone}</td>
          <td className="border p-3">{x.address}</td>
          <td className="border p-3 flex justify-center gap-2 flex-wrap">
            <button
              onClick={() => handleEdit(x)}
              className="bg-yellow-500 text-white px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-yellow-600"
            >
              <Edit3 className="w-4 h-4" /> Edit
            </button>
            <button
              onClick={() => handleDelete(x._id)}
              className="bg-red-600 text-white px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-red-700"
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
          </td>
        </tr>
      ))}
      {customers.length === 0 && (
        <tr>
          <td colSpan="5" className="text-center p-6 text-gray-500">
            No customers found 👀
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>

      </div>
    </div>
  );
};
