import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "./notifications.scss";

const Notifications = () => {
  const [open, setOpen] = useState(false);

  const { isLoading, error, data } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const response = await axios.get("/api/notifications");
      return response.data; // Ensure the API returns an array
    },
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // Cache data for 5 minutes
  });

  // Fallback to an empty array if `data` is not an array
  const notifications = Array.isArray(data) ? data : [];

  if (isLoading) return <div>Loading notifications...</div>;
  if (error) return <div>Error loading notifications.</div>;

  return (
    <div className="notifications-wrapper">
      <div className="notifications-icon" onClick={() => setOpen(!open)}>
        <span className="badge">
          {notifications.filter((n) => !n.read).length}
        </span>
        🛎️
      </div>
      {open && (
        <div className="notifications">
          {notifications.length === 0 ? (
            <p>No notifications yet!</p>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification._id}
                className={`notification ${
                  notification.read ? "read" : "unread"
                }`}
              >
                <p>
                  <strong>{notification.senderName}</strong> {notification.type}
                </p>
                <span>{new Date(notification.createdAt).toLocaleString()}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;
