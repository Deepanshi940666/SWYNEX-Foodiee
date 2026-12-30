
import { useState, useEffect } from "react";
import "../components/Profile.css";

const API = "http://localhost:3000";

const emptyAddress = {
  fullName: "",
  phone: "",
  alternatePhone: "",
  label: "Home",
  houseNumber: "",
  street: "",
  area: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  instructions: "",
  isDefault: false,
};

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [originalProfile, setOriginalProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [addresses, setAddresses] = useState([]);
  const [originalAddresses, setOriginalAddresses] = useState([]);

  const [addressForm, setAddressForm] = useState({
    ...emptyAddress,
  });

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // ===================================
  // LOAD PROFILE
  // ===================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login first.");
        }

        const response = await fetch(`${API}/api/profile`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load profile.");
        }

        const user = data.user;

        const savedAddresses = (user.addresses || []).map(
          (address, index) => ({
            ...emptyAddress,
            ...address,
            id: address._id || `address-${index}`,
          })
        );

        setProfile({
          name: user.name || "",
          email: user.email || "",
          phone: user.contactNumber || "",
        });

        setAddresses(savedAddresses);
        setOriginalAddresses(savedAddresses);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Profile loading error:", err);
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProfile().catch((err) => {
      if (err.name !== "AbortError") {
        console.error(err);
      }
    });

    return () => controller.abort();
  }, []);

  // ===================================
  // START EDITING
  // ===================================

  const startEditing = () => {
    if (!isEditing) {
      setOriginalProfile({ ...profile });
      setOriginalAddresses(
        addresses.map((address) => ({ ...address }))
      );
    }

    setIsEditing(true);
    setSaved(false);
  };

  // ===================================
  // PROFILE INPUT
  // ===================================

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleEditProfile = () => {
    startEditing();
  };

  // ===================================
  // SAVE PROFILE + ADDRESSES
  // ===================================

  const handleProfileSave = async (e) => {
    e.preventDefault();

    if (saving) return;

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login first.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (!profile.name.trim()) {
        throw new Error("Name is required.");
      }

      if (!/^[6-9]\d{9}$/.test(profile.phone.trim())) {
        throw new Error("Enter a valid 10-digit phone number.");
      }

      if (addresses.length === 0) {
        throw new Error("Please add at least one delivery address.");
      }

      const response = await fetch(`${API}/api/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: profile.name.trim(),
          contactNumber: profile.phone.trim(),

          addresses: addresses.map((address) => ({
            fullName: address.fullName,
            phone: address.phone,
            alternatePhone: address.alternatePhone || "",
            label: address.label,
            houseNumber: address.houseNumber,
            street: address.street,
            area: address.area,
            landmark: address.landmark || "",
            city: address.city,
            state: address.state,
            pincode: address.pincode,
            instructions: address.instructions || "",
            isDefault: address.isDefault,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Profile update failed.");
      }

      const user = data.user;

      const updatedAddresses = (user.addresses || []).map(
        (address, index) => ({
          ...emptyAddress,
          ...address,
          id: address._id || `address-${index}`,
        })
      );

      setProfile({
        name: user.name || "",
        email: user.email || "",
        phone: user.contactNumber || "",
      });

      setAddresses(updatedAddresses);
      setOriginalAddresses(updatedAddresses);
      setOriginalProfile(null);

      setIsEditing(false);
      setSaved(true);

      alert("Profile updated successfully!");

    } catch (err) {
      console.error("Save profile error:", err);
      setError(err.message);
      alert(err.message);

    } finally {
      setSaving(false);
    }
  };

  // ===================================
  // CANCEL PROFILE EDIT
  // ===================================

  const handleProfileCancel = () => {
    if (originalProfile) {
      setProfile({ ...originalProfile });
    }

    setAddresses(
      originalAddresses.map((address) => ({ ...address }))
    );

    setIsEditing(false);
    setOriginalProfile(null);
    setSaved(false);
    setError("");
    setShowAddressForm(false);
    setEditingAddressId(null);
    setAddressForm({ ...emptyAddress });
  };

  // ===================================
  // ADDRESS INPUT
  // ===================================

  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setAddressForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ===================================
  // ADD ADDRESS
  // ===================================

  const handleAddAddress = () => {
    startEditing();

    setAddressForm({ ...emptyAddress });
    setEditingAddressId(null);
    setShowAddressForm(true);
  };

  // ===================================
  // ADD / UPDATE ADDRESS
  // ===================================

  const handleAddressSubmit = (e) => {
    e.preventDefault();

    if (editingAddressId !== null) {
      setAddresses((prev) =>
        prev.map((address) =>
          address.id === editingAddressId
            ? {
                ...addressForm,
                id: editingAddressId,
                isDefault: address.isDefault,
              }
            : address
        )
      );
    } else {
      const newAddress = {
        ...addressForm,
        id: `new-${Date.now()}`,
        isDefault: addresses.length === 0,
      };

      setAddresses((prev) => [...prev, newAddress]);
    }

    setAddressForm({ ...emptyAddress });
    setEditingAddressId(null);
    setShowAddressForm(false);
    setSaved(false);
  };

  // ===================================
  // EDIT ADDRESS
  // ===================================

  const handleEditAddress = (address) => {
    startEditing();

    setAddressForm({
      ...emptyAddress,
      ...address,
    });

    setEditingAddressId(address.id);
    setShowAddressForm(true);
  };

  // ===================================
  // DELETE ADDRESS
  // ===================================

  const handleDeleteAddress = (id) => {
    startEditing();

    const updated = addresses.filter(
      (address) => address.id !== id
    );

    if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
      updated[0].isDefault = true;
    }

    setAddresses(updated);
    setSaved(false);

    if (editingAddressId === id) {
      handleCancelAddress();
    }
  };

  // ===================================
  // SET DEFAULT ADDRESS
  // ===================================

  const handleSetDefault = (id) => {
    startEditing();

    setAddresses((prev) =>
      prev.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
    );

    setSaved(false);
  };

  // ===================================
  // CANCEL ADDRESS FORM
  // ===================================

  const handleCancelAddress = () => {
    setAddressForm({ ...emptyAddress });
    setEditingAddressId(null);
    setShowAddressForm(false);
  };

  // ===================================
  // PROFILE INITIALS
  // ===================================

  const initials = profile.name
    ? profile.name
        .trim()
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  // ===================================
  // LOADING
  // ===================================

  if (loading) {
    return (
      <div className="ProfilePage">
        <div className="ProfileContainer">
          <h2>Loading your profile...</h2>
        </div>
      </div>
    );
  }

  // ===================================
  // UI
  // ===================================

  return (
    <div className="ProfilePage">
      <div className="ProfileContainer">

        <div className="ProfileHeading">
          <span>YOUR ACCOUNT</span>
          <h1>My Profile</h1>
          <p>
            Manage your personal information and delivery addresses.
          </p>
        </div>

        {error && (
          <p className="ProfileSuccess" style={{ color: "red" }}>
            {error}
          </p>
        )}

        {/* PERSONAL INFORMATION */}

        <div className="ProfileCard">

          <div className="ProfileTop">

            <div className="ProfileAvatar">
              {initials}
            </div>

            <div className="ProfileUserInfo">
              <h2>{profile.name || "Your Name"}</h2>
              <p>{profile.email || "Your email address"}</p>
            </div>

            {!isEditing && (
              <button
                type="button"
                className="ProfileEditBtn"
                onClick={handleEditProfile}
              >
                Edit Profile
              </button>
            )}

          </div>

          <div className="ProfileDivider"></div>

          <form onSubmit={handleProfileSave}>

            <div className="ProfileFormHeading">
              <h3>Personal Information</h3>
              <p>Keep your contact details up to date.</p>
            </div>

            <div className="ProfileFields">

              <div className="ProfileField">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="ProfileField">
                <label>Email Address *</label>
                <input
                  type="email"
                  value={profile.email}
                  disabled
                />
              </div>

              <div className="ProfileField">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  disabled={!isEditing}
                  required
                />
              </div>

            </div>

            {isEditing && (
              <div className="ProfileActions">

                <button
                  type="button"
                  className="ProfileCancelBtn"
                  onClick={handleProfileCancel}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="ProfileSaveBtn"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>
            )}

            {saved && (
              <p className="ProfileSuccess">
                ✓ Your profile has been updated successfully!
              </p>
            )}

          </form>
        </div>

        {/* SAVED ADDRESSES */}

        <div className="AddressCard">

          <div className="AddressHeader">

            <div>
              <span className="AddressSubtitle">
                DELIVERY DETAILS
              </span>

              <h2>Saved Addresses</h2>

              <p>
                Manage your delivery locations for a smoother ordering experience.
              </p>
            </div>

            {!showAddressForm && (
              <button
                type="button"
                className="AddAddressBtn"
                onClick={handleAddAddress}
              >
                + Add Address
              </button>
            )}

          </div>

          {/* ADDRESS FORM */}

          {showAddressForm && (
            <form
              className="AddressForm"
              onSubmit={handleAddressSubmit}
            >

              <div className="AddressFormHeading">
                <div>
                  <h3>
                    {editingAddressId !== null
                      ? "Edit Delivery Address"
                      : "Add New Address"}
                  </h3>

                  <p>Enter complete delivery details.</p>
                </div>
              </div>

              <div className="AddressFields">

                <div className="AddressSectionTitle">
                  <span>01</span>
                  Recipient Information
                </div>

                {[
                  ["fullName", "Full Name", true],
                  ["phone", "Phone Number", true],
                  ["alternatePhone", "Alternate Phone Number", false],
                ].map(([name, label, required]) => (
                  <div className="ProfileField" key={name}>
                    <label>{label}</label>
                    <input
                      type={name === "fullName" ? "text" : "tel"}
                      name={name}
                      value={addressForm[name]}
                      onChange={handleAddressChange}
                      required={required}
                      maxLength={name === "fullName" ? 100 : 10}
                      pattern={
                        name === "fullName"
                          ? undefined
                          : name === "phone" || name === "alternatePhone"
                          ? "[6-9][0-9]{9}"
                          : undefined
                      }
                    />
                  </div>
                ))}

                <div className="ProfileField">
                  <label>Address Type *</label>
                  <select
                    name="label"
                    value={addressForm.label}
                    onChange={handleAddressChange}
                    required
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="AddressSectionTitle">
                  <span>02</span>
                  Complete Address
                </div>

                {[
                  ["houseNumber", "House / Flat / Building No."],
                  ["street", "Street / Road"],
                  ["area", "Area / Locality"],
                  ["landmark", "Landmark"],
                  ["city", "City"],
                  ["state", "State"],
                  ["pincode", "PIN Code"],
                ].map(([name, label]) => (
                  <div className="ProfileField" key={name}>
                    <label>
                      {label} {name !== "landmark" ? "*" : ""}
                    </label>

                    <input
                      type="text"
                      name={name}
                      value={addressForm[name]}
                      onChange={handleAddressChange}
                      required={name !== "landmark"}
                      maxLength={name === "pincode" ? 6 : undefined}
                      pattern={
                        name === "pincode"
                          ? "[1-9][0-9]{5}"
                          : undefined
                      }
                    />
                  </div>
                ))}

                <div className="AddressSectionTitle">
                  <span>03</span>
                  Delivery Preferences
                </div>

                <div className="ProfileField AddressFullWidth">
                  <label>Delivery Instructions</label>
                  <textarea
                    name="instructions"
                    value={addressForm.instructions}
                    onChange={handleAddressChange}
                    rows={3}
                  />
                </div>

              </div>

              <div className="AddressFormActions">

                <button
                  type="button"
                  className="ProfileCancelBtn"
                  onClick={handleCancelAddress}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="ProfileSaveBtn"
                >
                  {editingAddressId !== null
                    ? "Update Address"
                    : "Save Address"}
                </button>

              </div>

            </form>
          )}

          {/* ADDRESS LIST */}

          <div className="AddressList">

            {addresses.length === 0 && !showAddressForm && (
              <div className="NoAddress">
                <div className="NoAddressIcon">📍</div>

                <h3>No Saved Addresses Yet</h3>

                <p>
                  Add your delivery address for convenient ordering.
                </p>

                <button
                  type="button"
                  className="AddAddressBtn"
                  onClick={handleAddAddress}
                >
                  + Add Your First Address
                </button>
              </div>
            )}

            {addresses.map((address) => (
              <div className="SavedAddress" key={address.id}>

                <div className="SavedAddressTop">

                  <div className="AddressType">
                    <span className="AddressPin">📍</span>
                    <h3>{address.label}</h3>

                    {address.isDefault && (
                      <span className="DefaultBadge">
                        DEFAULT ADDRESS
                      </span>
                    )}
                  </div>

                  <div className="AddressActions">

                    <button
                      type="button"
                      onClick={() => handleEditAddress(address)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteAddress(address.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

                <div className="SavedAddressDetails">

                  <p className="RecipientName">
                    {address.fullName}
                  </p>

                  <p>
                    <strong>Phone:</strong> {address.phone}
                  </p>

                  {address.alternatePhone && (
                    <p>
                      <strong>Alternate:</strong> {address.alternatePhone}
                    </p>
                  )}

                  <p>
                    {address.houseNumber}, {address.street}, {address.area}
                    {address.landmark && `, Near ${address.landmark}`}
                  </p>

                  <p>
                    {address.city}, {address.state} - {address.pincode}
                  </p>

                  {address.instructions && (
                    <p className="DeliveryNote">
                      <strong>Delivery Instructions:</strong>{" "}
                      {address.instructions}
                    </p>
                  )}

                </div>

                {!address.isDefault && (
                  <button
                    type="button"
                    className="SetDefaultBtn"
                    onClick={() => handleSetDefault(address.id)}
                  >
                    Set as Default Address
                  </button>
                )}

              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;
