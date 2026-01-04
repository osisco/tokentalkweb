import "./rightBar.scss";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
const RightBar = () => {
  
  return (
    <div className="rightBar">
      <div className="container">
        <div className="item">
          <span>
            Charity fund <VolunteerActivismIcon />
          </span>
          <br />
        </div>
        <div className="item">
          <span>Latest Activities</span>

          <p>Your Friends Latest Activities will appear here in the future</p>
        </div>
        <div className="item">
          <span>Online Friends</span>
          <p>You will be able to see online friends here in the future</p>
        </div>
      </div>
    </div>
  );
};

export default RightBar;
