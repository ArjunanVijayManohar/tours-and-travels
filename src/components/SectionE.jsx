import image1 from "../images/sectionE1.jpg";
import image2 from "../images/sectionE2.jpg";
import image3 from "../images/img1.avif";
import image4 from "../images/img2.avif";

const SectionE = () => {
  return (
    <div className="section-e">
      <h2>Top Andaman Tour Packages</h2>
      <div className="e-block">
        <div className="e-inner-block">
          <img src={image1} alt="" />
          <h3>Amazing Andaman</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 9999/-Per Head</span>
          <button>View Tours</button>
        </div>
        <div className="e-inner-block">
          <img src={image2} alt="" />
          <h3>Family Adventures</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 12999/-Per Head</span>
          <button>View Tours</button>
        </div>
        <div className="e-inner-block">
          <img src={image3} alt="" />
          <h3>Honeymoon Escapes</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 24999/-Per Couple</span>
          <button>View Tours</button>
        </div>
        <div className="e-inner-block">
          <img src={image4} alt="" />
          <h3>Group Holidays</h3>
          <span>Hotel | Cab | Cruise | Sight seeing</span>
          <span className="span2">Starts at 7999/-Per Head</span>
          <button>View Tours</button>
        </div>
      </div>
    </div>
  );
};

export default SectionE;
