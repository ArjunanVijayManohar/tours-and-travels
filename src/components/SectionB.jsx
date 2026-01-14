import { FaUmbrellaBeach, FaBuilding, FaTaxi  } from "react-icons/fa6";
import { BsBuildings } from "react-icons/bs";
import { RiShip2Fill, RiFlightTakeoffLine  } from "react-icons/ri";


const SectionB = () => {
  return (
    <div className="section-b">
      <a href="#" className="btn-b">
        {/* <div className="hover"></div> */}
        <span>
          <FaUmbrellaBeach className="icons-b" />
          Tour Packages
        </span>
      </a>
      <a href="#" className="btn-b">
        {/* <div className="hover"></div> */}
        <FaBuilding  className="icons-b" />
        <span>Hotel Booking</span>
      </a>
      <a href="#" className="btn-b">
        {/* <div className="hover"></div> */}
        <FaTaxi  className="icons-b" />
        <span>Cab Booking</span>
      </a>
      <a href="#" className="btn-b">
        {/* <div className="hover"></div> */}
        <RiShip2Fill className="icons-b" />
        <span>Cruise Tickets</span>
      </a>
      <a href="#" className="btn-b">
        {/* <div className="hover"></div> */}
        <RiFlightTakeoffLine  className="icons-b" />
        <span>Flight Tickets</span>
      </a>
    </div>
  );
};

export default SectionB;
