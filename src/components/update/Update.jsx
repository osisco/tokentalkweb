import { useContext, useState } from "react";
import "./update.scss";
import { makeRequset } from "../../axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../../context/authContext";

const Update = ({ setOpenUpdate, user }) => {
  const { currentUser, refreshUser } = useContext(AuthContext);
  const [cover, setCover] = useState(null);
  const [profile, setProfile] = useState(null);
  const [texts, setTexts] = useState({
    name: user.name || "",
    location: user.location || "",
    website: user.website || "",
  });

  const handleChange = (e) => {
    setTexts((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (user) => {
      return makeRequset.put("/api/users", user);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["user"]);
    },
  });

  const handleClick = async (e) => {
    e.preventDefault();

    let coverUrl = user.coverPic;
    let profileUrl = user.profilePic;

    if (profile) {
      const formData = new FormData();
      formData.append("file", profile);
      const response = await makeRequset.post("/api/upload", formData);
      profileUrl = response.data.url;
    }

    if (cover) {
      const formData = new FormData();
      formData.append("file", cover);
      const response = await makeRequset.post("/api/upload", formData);
      coverUrl = response.data.url;
    }

    mutation.mutate(
      { ...texts, coverPic: coverUrl, profilePic: profileUrl },
      {
        onSuccess: (data) => {
          // Update local storage with the new user data
          const updatedUser = { ...currentUser, ...data };
          localStorage.setItem("currentUser", JSON.stringify(updatedUser));
          refreshUser(); // Optional: Ensure the context also fetches the updated data
          setOpenUpdate(false); // Close the modal
        },
      },
    );
  };
  return (
    <div className="update">
      <form>
        <input
          placeholder="Photo"
          type="file"
          onChange={(e) => setProfile(e.target.files[0])}
        />
        <input
          placeholder="Cover"
          type="file"
          onChange={(e) => setCover(e.target.files[0])}
        />
        <input
          type="text"
          name="name"
          placeholder="name"
          value={texts.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="location"
          value={texts.location}
          onChange={handleChange}
        />
        <input
          type="text"
          name="website"
          placeholder="website"
          value={texts.website}
          onChange={handleChange}
        />
        <button onClick={handleClick}>Update</button>
      </form>
      <button className="close-button" onClick={() => setOpenUpdate(false)}>
        ✕
      </button>
    </div>
  );
};

export default Update;
