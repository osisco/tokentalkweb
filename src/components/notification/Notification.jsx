import "./notification.scss";

const Notification = ({ notification }) => {
  return (
    <div className="notification">
      <div className="content">
        <p>{notification.message}</p>
        <span className="date">
          {new Date(notification.createdAt).toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default Notification;
