import { useImmer } from "use-immer";
import "./UserProfileWithImmer.css";

export default function UserProfileWithImmer() {
  const [userProfile, updateUserProfile] = useImmer({
    name: "",
    email: "",
    contactDetails: {
      phone: "",
      address: "",
    },
    preferences: {
      newsletter: false,
      notifications: true,
    },
  });

  // Update name
  const handleNameChange = (e) => {
    updateUserProfile((draft) => {
      draft.name = e.target.value;
    });
  };

  // Update phone
  const handlePhoneChange = (e) => {
    updateUserProfile((draft) => {
      draft.contactDetails.phone = e.target.value;
    });
  };

  // Update address
  const handleAddressChange = (e) => {
    updateUserProfile((draft) => {
      draft.contactDetails.address = e.target.value;
    });
  };

  // Toggle newsletter
  const toggleNewsletter = () => {
    updateUserProfile((draft) => {
      draft.preferences.newsletter = !draft.preferences.newsletter;
    });
  };

  return (
    <div className="container">
      <h2>User Profile (useImmer)</h2>

      <label>Name:</label>
      <input type="text" value={userProfile.name} onChange={handleNameChange} />

      <label>Phone:</label>
      <input type="text" value={userProfile.contactDetails.phone} onChange={handlePhoneChange} />

      <label>Address:</label>
      <input type="text" value={userProfile.contactDetails.address} onChange={handleAddressChange} />

      <div className="toggle">
        <label>
          <input
            type="checkbox"
            checked={userProfile.preferences.newsletter}
            onChange={toggleNewsletter}
          />
          Subscribe to Newsletter
        </label>
      </div>

      <h3>Current State:</h3>
      <pre>{JSON.stringify(userProfile, null, 2)}</pre>
    </div>
  );
}
