import image1 from "../images/sectionE1.jpg";
import image2 from "../images/sectionE2.jpg";
import image3 from "../images/img1.avif";
import image4 from "../images/img2.avif";

const SectionH = () => {
  return (
    <div className="section-h">
      <h2>Top Adventure activities in Andaman</h2>
      <div className="h-block">
        <div className="h-inner-block">
          <img src={image1} alt="" />
          <h3>Scuba Driving</h3>
          <span>Port Blair | Havelock | Neil</span>
          <span className="span2">Starts at 3500/-Per Head</span>
          <button>View Tours</button>
        </div>
        <div className="h-inner-block">
          <img src={image2} alt="" />
          <h3>Sea Walk</h3>
          <span>Port Blair | Havelock</span>
          <span className="span2">Starts at 3500/-Per Head</span>
          <button>View Tours</button>
        </div>
        <div className="h-inner-block">
          <img src={image3} alt="" />
          <h3>Parasailing</h3>
          <span>Port Blair | Havelock</span>
          <span className="span2">Starts at 3500/-Per Head</span>
          <button>View Tours</button>
        </div>
        <div className="h-inner-block">
          <img src={image4} alt="" />
          <h3>Semi Submarine</h3>
          <span>Port Blair | Havelock</span>
          <span className="span2">Starts at 2500/-Per Head</span>
          <button>View Tours</button>
        </div>
      </div>
    </div>
  );
};

export default SectionH;
