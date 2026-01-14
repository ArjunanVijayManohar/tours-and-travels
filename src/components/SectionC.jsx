import image1 from "../images/img1.avif";
import image2 from "../images/img2.avif";

const SectionC = () => {
  return (
    <div className="section-c">
      <div className="section-inner-c">
        <img src={image1} alt="IMAGE 1" className="image1" />
        <img src={image2} alt="IMAGE 2" className="image2" />
      </div>
      <div className="section-c-content">
        <h2>Andaman Island Tours</h2>
        <p className="section-c-para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores provident soluta aut nesciunt sed fugiat quae possimus! Perferendis repudiandae, quidem laboriosam blanditiis pariatur tenetur cumque dignissimos temporibus dolorum, veritatis inventore?</p>
        <p className="section-c-para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores provident soluta aut nesciunt sed fugiat quae possimus! Perferendis repudiandae, quidem laboriosam blanditiis pariatur tenetur cumque dignissimos temporibus dolorum, veritatis inventore?</p>
        <p className="section-c-para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores provident soluta aut nesciunt sed fugiat quae possimus! Perferendis repudiandae, quidem laboriosam blanditiis pariatur tenetur cumque dignissimos temporibus dolorum, veritatis inventore?</p>
      </div>
    </div>
  );
};

export default SectionC;
