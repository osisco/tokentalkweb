import { useState } from "react";
import "./gift.scss";
import first from "../../nfts/1.jpg";
import second from "../../nfts/2.jpg";
import third from "../../nfts/3.jpg";
import fourth from "../../nfts/4.jpg";
import fifth from "../../nfts/5.jpg";
import sixth from "../../nfts/6.jpg";
import seventh from "../../nfts/7.jpg";
import eighth from "../../nfts/8.jpg";
import ninth from "../../nfts/9.jpg";
import tenth from "../../nfts/10.jpg";
import eleven from "../../nfts/11.jpg";
import twelve from "../../nfts/12.jpg";
import thirteen from "../../nfts/13.jpg";
import fourteen from "../../nfts/14.jpg";
import fifteen from "../../nfts/15.jpg";

const gifts = [
  { src: first, label: "100 TOT" },
  { src: second, label: "200 TOT" },
  { src: third, label: "500 TOT" },
  { src: fourth, label: "1000 TOT" },
  { src: fifth, label: "2000 TOT" },
  { src: sixth, label: "1500 TOT" },
  { src: seventh, label: "2500 TOT" },
  { src: eighth, label: "3000 TOT" },
  { src: ninth, label: "4000 TOT" },
  { src: tenth, label: "5000 TOT" },
  { src: eleven, label: "7000 TOT" },
  { src: twelve, label: "10000 TOT" },
  { src: thirteen, label: "15000 TOT" },
  { src: fourteen, label: "20000 TOT" },
  { src: fifteen, label: "22000 TOT" },
];

const Gift = ({ setOpenGift }) => {
  const [selectedGift, setSelectedGift] = useState(null);

  const handleSendGift = () => {
    if (selectedGift) {
      alert("comming soon");
    } else {
      alert("Please select a gift before sending!");
    }
  };

  return (
    <div className="gift-modal">
      <div className="gift-container">
        <h2>Select a Gift</h2>
        <div className="gift-grid">
          {gifts.map((gift, index) => (
            <div
              key={index}
              className={`gift-item ${selectedGift === gift.label ? "selected" : ""}`}
              onClick={() => setSelectedGift(gift.label)}
            >
              <img src={gift.src} alt={gift.label} />
              <p>{gift.label}</p>
            </div>
          ))}
        </div>
        <button onClick={handleSendGift}>Send Gift</button>
        <button className="close-button" onClick={() => setOpenGift(false)}>
          ✕
        </button>
      </div>
    </div>
  );
};

export default Gift;
