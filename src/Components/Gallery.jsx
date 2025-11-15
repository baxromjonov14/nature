import nature from "../assets/images/nature.png";
import technology from "../assets/images/technology.png";
import one from "../assets/images/1.png";
import two from "../assets/images/2.png";
import three from "../assets/images/3.png";
import four from "../assets/images/4.png";

const Gallery = () => {
  return (
    <>
      <div className="gallery">
        <div className="container">
                <div className="title">GALLERY</div>
            <div className="gallery_box">
                <img src={nature} alt="" className="gallery_img" />
                <div className="gallery_images">
                    <div className="gallery_images_left"><img src={technology} alt="" /></div>
                    <div className="gallery_images_right">
                        <img src={one} alt="" className="four_img" />
                        <img src={two} alt="" className="four_img" />
                        <img src={three} alt="" className="four_img" />
                        <img src={four} alt="" className="four_img" />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Gallery
