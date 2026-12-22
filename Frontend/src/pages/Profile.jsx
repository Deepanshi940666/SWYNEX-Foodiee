
import { useState } from "react";
import "../component/Profile.css";

function Profile() {
  // Personal Information
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [originalProfile, setOriginalProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  // Address Management
  const emptyAddress = {
    fullName: "",
    phone: "",
    alternatePhone: "",
    label: "Home",
    house: "",
    street: "",
    area: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    instructions: "",
  };

  const [addresses, setAddresses] = useState([]);
  const [addressForm, setAddressForm] = useState({ ...emptyAddress });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  // Profile Handlers
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleEditProfile = () => {
    setOriginalProfile({ ...profile });
    setIsEditing(true);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();

    setIsEditing(false);
    setOriginalProfile(null);
    setSaved(true);
  };

  const handleProfileCancel = () => {
    if (originalProfile) {
      setProfile(originalProfile);
    }

    setIsEditing(false);
    setOriginalProfile(null);
    setSaved(false);
  };

  // Address Input Handler
  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setAddressForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open Add Address Form
  const handleAddAddress = () => {
    setAddressForm({ ...emptyAddress });
    setEditingAddressId(null);
    setShowAddressForm(true);
  };

  // Save or Update Address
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
        id: Date.now(),
        isDefault: addresses.length === 0,
      };

      setAddresses((prev) => [...prev, newAddress]);
    }

    setAddressForm({ ...emptyAddress });
    setEditingAddressId(null);
    setShowAddressForm(false);
  };

  // Edit Address
  const handleEditAddress = (address) => {
    setAddressForm({
      fullName: address.fullName,
      phone: address.phone,
      alternatePhone: address.alternatePhone,
      label: address.label,
      house: address.house,
      street: address.street,
      area: address.area,
      landmark: address.landmark,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      instructions: address.instructions,
    });

    setEditingAddressId(address.id);
    setShowAddressForm(true);
  };

  // Delete Address
  const handleDeleteAddress = (id) => {
    setAddresses((prev) => {
      const deletedAddress = prev.find(
        (address) => address.id === id
      );

      let updated = prev.filter(
        (address) => address.id !== id
      );

      if (deletedAddress?.isDefault && updated.length > 0) {
        updated = updated.map((address, index) => ({
          ...address,
          isDefault: index === 0,
        }));
      }

      return updated;
    });

    if (editingAddressId === id) {
      setShowAddressForm(false);
      setEditingAddressId(null);
      setAddressForm({ ...emptyAddress });
    }
  };

  // Set Default Address
  const handleSetDefault = (id) => {
    setAddresses((prev) =>
      prev.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
    );
  };

  // Cancel Address Form
  const handleCancelAddress = () => {
    setAddressForm({ ...emptyAddress });
    setEditingAddressId(null);
    setShowAddressForm(false);
  };

  // Profile Initials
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

  return (
    <div className="ProfilePage">
      <div className="ProfileContainer">

        {/* PAGE HEADING */}
        <div className="ProfileHeading">
          <span>YOUR ACCOUNT</span>
          <h1>My Profile</h1>
          <p>
            Manage your personal information and delivery
            addresses.
          </p>
        </div>

        {/* PERSONAL INFORMATION CARD */}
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
                <label htmlFor="profileName">
                  Full Name *
                </label>

                <input
                  id="profileName"
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  placeholder="Enter your full name"
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="ProfileField">
                <label htmlFor="profileEmail">
                  Email Address *
                </label>

                <input
                  id="profileEmail"
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  placeholder="Enter your email"
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="ProfileField">
                <label htmlFor="profilePhone">
                  Phone Number
                </label>

                <input
                  id="profilePhone"
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter 10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  inputMode="numeric"
                  disabled={!isEditing}
                />
              </div>

            </div>

            {isEditing && (
              <div className="ProfileActions">
                <button
                  type="button"
                  className="ProfileCancelBtn"
                  onClick={handleProfileCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="ProfileSaveBtn"
                >
                  Save Changes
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

        {/* SAVED ADDRESSES CARD */}
        <div className="AddressCard">

          <div className="AddressHeader">
            <div>
              <span className="AddressSubtitle">
                DELIVERY DETAILS
              </span>

              <h2>Saved Addresses</h2>

              <p>
                Manage your delivery locations for a
                smoother ordering experience.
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

          {/* ADD / EDIT ADDRESS FORM */}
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

                  <p>
                    Enter the complete details for accurate delivery.
                  </p>
                </div>
              </div>

              <div className="AddressFields">

                {/* RECIPIENT DETAILS */}
                <div className="AddressSectionTitle">
                  <span>01</span>
                  Recipient Information
                </div>

                <div className="ProfileField">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={addressForm.fullName}
                    onChange={handleAddressChange}
                    placeholder="Recipient's full name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="ProfileField">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={addressForm.phone}
                    onChange={handleAddressChange}
                    placeholder="10-digit mobile number"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="ProfileField">
                  <label>Alternate Phone Number</label>
                  <input
                    type="tel"
                    name="alternatePhone"
                    value={addressForm.alternatePhone}
                    onChange={handleAddressChange}
                    placeholder="Optional alternate number"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    inputMode="numeric"
                  />
                </div>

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

                {/* ADDRESS DETAILS */}
                <div className="AddressSectionTitle">
                  <span>02</span>
                  Complete Address
                </div>

                <div className="ProfileField">
                  <label>House / Flat / Building No. *</label>
                  <input
                    type="text"
                    name="house"
                    value={addressForm.house}
                    onChange={handleAddressChange}
                    placeholder="House or flat number"
                    autoComplete="address-line1"
                    required
                  />
                </div>

                <div className="ProfileField">
                  <label>Street / Road *</label>
                  <input
                    type="text"
                    name="street"
                    value={addressForm.street}
                    onChange={handleAddressChange}
                    placeholder="Street or road name"
                    autoComplete="address-line2"
                    required
                  />
                </div>

                <div className="ProfileField">
                  <label>Area / Locality *</label>
                  <input
                    type="text"
                    name="area"
                    value={addressForm.area}
                    onChange={handleAddressChange}
                    placeholder="Enter area or locality"
                    required
                  />
                </div>

                <div className="ProfileField">
                  <label>Landmark</label>
                  <input
                    type="text"
                    name="landmark"
                    value={addressForm.landmark}
                    onChange={handleAddressChange}
                    placeholder="Nearby landmark (optional)"
                  />
                </div>

                <div className="ProfileField">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={addressForm.city}
                    onChange={handleAddressChange}
                    placeholder="Enter city"
                    autoComplete="address-level2"
                    required
                  />
                </div>

                <div className="ProfileField">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={addressForm.state}
                    onChange={handleAddressChange}
                    placeholder="Enter state"
                    autoComplete="address-level1"
                    required
                  />
                </div>

                <div className="ProfileField">
                  <label>PIN Code *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={addressForm.pincode}
                    onChange={handleAddressChange}
                    placeholder="6-digit PIN code"
                    pattern="[1-9][0-9]{5}"
                    maxLength={6}
                    inputMode="numeric"
                    autoComplete="postal-code"
                    required
                  />
                </div>

                {/* DELIVERY INSTRUCTIONS */}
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
                    placeholder="E.g. Ring the doorbell, call before delivery, leave at reception..."
                    rows={3}
                  />
                </div>

              </div>

              {/* FORM BUTTONS */}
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
                  Add your delivery address to enjoy
                  quick and convenient ordering.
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
              <div
                className="SavedAddress"
                key={address.id}
              >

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
                      <strong>Alternate:</strong>{" "}
                      {address.alternatePhone}
                    </p>
                  )}

                  <p>
                    {address.house}, {address.street},
                    {" "}{address.area}
                    {address.landmark &&
                      `, Near ${address.landmark}`}
                  </p>

                  <p>
                    {address.city}, {address.state}
                    {" "}- {address.pincode}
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
