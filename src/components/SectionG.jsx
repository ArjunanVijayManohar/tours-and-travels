import image1 from "../images/sectionE1.jpg";
import image2 from "../images/sectionE2.jpg";
import image3 from "../images/img1.avif";
import image4 from "../images/img2.avif";

const SectionG = () => {
  return (
    <div className="section-g">
      <h2>Trending Honeymoon Packages</h2>
      <div className="g-block">
        <div className="g-inner-block">
          <img src={image1} alt="" />
          <h3>Honeymoon Escape</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 19999/-Per Couple</span>
          <button>View Tours</button>
        </div>
        <div className="g-inner-block">
          <img src={image2} alt="" />
          <h3>Honeymoon Fiesta</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 28999/-Per Couple</span>
          <button>View Tours</button>
        </div>
        <div className="g-inner-block">
          <img src={image3} alt="" />
          <h3>Honeymoon Delight</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 35999/-Per Couple</span>
          <button>View Tours</button>
        </div>
        <div className="g-inner-block">
          <img src={image4} alt="" />
          <h3>Honeymoon Vista</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 40999/-Per Couple</span>
          <button>View Tours</button>
        </div>
      </div>
    </div>
  );
};

export default SectionG;
