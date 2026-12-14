
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const ADDRESS_STORAGE_KEY = "mininest-addresses";

function readAddresses(email) {
  try {
    const saved = localStorage.getItem(`${ADDRESS_STORAGE_KEY}-${email}`);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Unable to read saved addresses.", error);
    return [];
  }
}

function MyAddress() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState(() =>
    readAddresses(user.email)
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        `${ADDRESS_STORAGE_KEY}-${user.email}`,
        JSON.stringify(addresses)
      );
    } catch (error) {
      console.error("Unable to save addresses.", error);
    }
  }, [addresses, user.email]);

  const emptyForm = {
    name: "",
    phone: "",
    pincode: "",
    city: "",
    state: "",
    address: "",
    landmark: "",
    type: "Home",
    isDefault: false,
  };

  const [formData, setFormData] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.pincode ||
      !formData.city ||
      !formData.state ||
      !formData.address
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10 digit phone number.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      alert("Please enter a valid 6 digit pincode.");
      return;
    }

    let updatedAddresses;

    if (editId) {
      updatedAddresses = addresses.map((item) =>
        item.id === editId
          ? { ...formData, id: editId }
          : item
      );
    } else {
      updatedAddresses = [
        ...addresses,
        { ...formData, id: Date.now() },
      ];
    }

    if (formData.isDefault) {
      updatedAddresses = updatedAddresses.map((item) => ({
        ...item,
        isDefault: item.id === (editId || updatedAddresses[updatedAddresses.length - 1].id),
      }));
    }

    setAddresses(updatedAddresses);
    setFormData(emptyForm);
    setShowForm(false);
    setEditId(null);
  };

  const handleEdit = (item) => {
    setFormData({ ...item });
    setEditId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmDelete) return;

    const updated = addresses.filter((item) => item.id !== id);

    if (
      addresses.find((item) => item.id === id)?.isDefault &&
      updated.length > 0
    ) {
      updated[0] = { ...updated[0], isDefault: true };
    }

    setAddresses(updated);
  };

  const handleDefault = (id) => {
    setAddresses(
      addresses.map((item) => ({
        ...item,
        isDefault: item.id === id,
      }))
    );
  };

  const openAddForm = () => {
    setFormData(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm tracking-wide">
        Free Shipping on Orders Above ₹499 | LITTLE JOYS STORE
      </div>

      

      <section className="bg-[#F7F4EC] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-[#B18A47] font-semibold mb-2">
            MY ACCOUNT / ADDRESSES
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#202A50]">
            My Addresses
          </h1>

          <p className="text-[#777F96] mt-3 text-sm sm:text-base">
            Manage your saved delivery addresses easily.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <h2 className="text-2xl font-bold text-[#202A50]">
              Saved Addresses
            </h2>
            <p className="text-sm text-[#8A90A2] mt-1">
              {addresses.length} saved address
              {addresses.length !== 1 ? "es" : ""}
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="bg-[#202A50] hover:bg-[#303D6B] text-white px-6 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition"
          >
            <i className="fa-solid fa-plus"></i>
            Add New Address
          </button>
        </div>

        {showForm && (
          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-8 mb-8">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">
                  {editId ? "Edit Address" : "Add New Address"}
                </h2>
                <p className="text-sm text-[#8A90A2] mt-1">
                  Enter your delivery details below.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowForm(false);
                  setFormData(emptyForm);
                  setEditId(null);
                }}
                className="w-9 h-9 rounded-full bg-white border border-[#E9EBF1] text-[#202A50]"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    maxLength="10"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10 digit mobile number"
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    maxLength="6"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="Enter pincode"
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Landmark
                  </label>
                  <input
                    type="text"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark (optional)"
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold mb-2">
                    Full Address *
                  </label>
                  <textarea
                    name="address"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area..."
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47] resize-none"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Address Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#E0E3EB] bg-white outline-none focus:border-[#B18A47]"
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 sm:pt-8">
                  <input
                    type="checkbox"
                    id="defaultAddress"
                    name="isDefault"
                    checked={formData.isDefault}
                    onChange={handleChange}
                    className="w-4 h-4 accent-[#202A50]"
                  />
                  <label
                    htmlFor="defaultAddress"
                    className="text-sm font-medium"
                  >
                    Set as default address
                  </label>
                </div>

              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-7">
                <button
                  type="submit"
                  className="bg-[#202A50] hover:bg-[#303D6B] text-white px-7 py-3 rounded-xl font-semibold text-sm"
                >
                  {editId ? "Update Address" : "Save Address"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setFormData(emptyForm);
                    setEditId(null);
                  }}
                  className="bg-white border border-[#E0E3EB] px-7 py-3 rounded-xl font-semibold text-sm"
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        )}

        {addresses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {addresses.map((item) => (
              <div
                key={item.id}
                className="border border-[#E9EBF1] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition bg-white"
              >

                <div className="flex items-start justify-between gap-3 mb-5">

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-[#B18A47] text-lg">
                      <i className={`fa-solid ${item.type === "Work" ? "fa-briefcase" : "fa-house"}`}></i>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">
                        {item.type} Address
                      </h3>
                      <p className="text-xs text-[#8A90A2]">
                        Delivery Location
                      </p>
                    </div>
                  </div>

                  {item.isDefault && (
                    <span className="bg-[#F7F4EC] text-[#A17A38] text-xs font-bold px-3 py-1.5 rounded-full">
                      Default
                    </span>
                  )}

                </div>

                <div className="space-y-2 text-sm text-[#656D82]">
                  <p className="font-bold text-[#202A50] text-base">
                    {item.name}
                  </p>

                  <p>{item.address}</p>

                  {item.landmark && (
                    <p>Landmark: {item.landmark}</p>
                  )}

                  <p>
                    {item.city}, {item.state} - {item.pincode}
                  </p>

                  <p className="pt-1 font-medium text-[#202A50]">
                    <i className="fa-solid fa-phone text-[#B18A47] mr-2"></i>
                    +91 {item.phone}
                  </p>
                </div>

                <div className="border-t border-[#E9EBF1] mt-5 pt-4 flex flex-wrap items-center gap-3">

                  <button
                    onClick={() => handleEdit(item)}
                    className="text-sm font-semibold text-[#202A50] hover:text-[#B18A47]"
                  >
                    <i className="fa-regular fa-pen-to-square mr-1"></i>
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-sm font-semibold text-red-500 hover:text-red-700"
                  >
                    <i className="fa-regular fa-trash-can mr-1"></i>
                    Delete
                  </button>

                  {!item.isDefault && (
                    <button
                      onClick={() => handleDefault(item.id)}
                      className="ml-auto text-xs font-semibold text-[#B18A47] hover:underline"
                    >
                      Set as Default
                    </button>
                  )}

                </div>

              </div>
            ))}

          </div>
        ) : (
          <div className="text-center bg-[#F8F9FC] rounded-2xl py-16 px-5">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto text-2xl text-[#B18A47]">
              <i className="fa-solid fa-location-dot"></i>
            </div>

            <h3 className="text-xl font-bold mt-5">
              No Addresses Found
            </h3>

            <p className="text-sm text-[#8A90A2] mt-2">
              Add your first delivery address to continue.
            </p>

            <button
              onClick={openAddForm}
              className="mt-5 bg-[#202A50] text-white px-6 py-3 rounded-xl text-sm font-semibold"
            >
              Add Address
            </button>
          </div>
        )}

      </main>

      

      

    </div>
  );
}

export default MyAddress;
