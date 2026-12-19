
import { useState } from "react";
import "../component/Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setSaved(false);
  };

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
        <div className="ProfileHeading">
          <span>YOUR ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>

        <div className="ProfileCard">
          <div className="ProfileTop">
            <div className="ProfileAvatar">{initials}</div>

            <div className="ProfileUserInfo">
              <h2>{profile.name || "Your Name"}</h2>
              <p>{profile.email || "Your email address"}</p>
            </div>

            {!isEditing && (
              <button
                className="ProfileEditBtn"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            )}
          </div>

          <div className="ProfileDivider"></div>

          <form onSubmit={handleSave}>
            <div className="ProfileFormHeading">
              <h3>Personal Information</h3>
              <p>Keep your contact details up to date.</p>
            </div>

            <div className="ProfileFields">
              <div className="ProfileField">
                <label htmlFor="profileName">Full Name</label>
                <input
                  type="text"
                  id="profileName"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="ProfileField">
                <label htmlFor="profileEmail">Email Address</label>
                <input
                  type="email"
                  id="profileEmail"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="ProfileField">
                <label htmlFor="profilePhone">Phone Number</label>
                <input
                  type="tel"
                  id="profilePhone"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  disabled={!isEditing}
                />
              </div>
            </div>

            {isEditing && (
              <div className="ProfileActions">
                <button
                  type="button"
                  className="ProfileCancelBtn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button type="submit" className="ProfileSaveBtn">
                  Save Changes
                </button>
              </div>
            )}

            {saved && (
              <p className="ProfileSuccess">
                Your changes are saved for this session.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
