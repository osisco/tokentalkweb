import Stories from "../../components/stories/Stories";
import Posts from "../../components/posts/Posts";
import Share from "../../components/share/Share";
import "./home.scss";
import Slider from "../../components/slider/Slider";
import first from "../../assets/a.jpg";
import second from "../../assets/b.jpg";
import third from "../../assets/c.jpg";
import fourth from "../../assets/d.jpg";
import fifth from "../../assets/e.jpg";

const Home = () => {
  const images = [first, second, third, fourth, fifth];
  return (
    <div className="home">
      <Slider images={images} />
      <Share />
      <Posts />
    </div>
  );
};

export default Home;
