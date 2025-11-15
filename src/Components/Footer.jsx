import w from "../assets/images/w.png";
import insta from "../assets/images/insta.png";
import tw from "../assets/images/tw.png";

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="container">
                    <div className="footer_box">
                        <div className="footer_left">
                                <li>
                                    <h2 className="footer_left_link" >HOME PAGE</h2>
                                </li>
                                <li>
                                    <h2 className="footer_left_link" >ABOUT</h2>
                                </li>
                                <li>
                                    <h2 className="footer_left_link" >GALLERY</h2>
                                </li>
                                <li>
                                    <h2 className="footer_left_link" >PROJECTS</h2>
                                </li>
                                <li>
                                    <h2 className="footer_left_link" >CONTACTS</h2>
                                </li>
                        </div>
                        <div className="footer_center">
                            <h2 className="footer_left_link" >CONTACTS</h2>
                            <li><p className="footer_center_tel" href="tel:+(212) 111-4242">+(212) 111-4242</p></li>
                            <li><p className="footer_center_tel">Technature.agency</p></li>
                        </div>
                        <div className="footer_right">
                            <h2 className="footer_left_link">FOLLOW US</h2>
                            <div className="footer_right_img">
                                <img src={w} alt="" />
                                <img src={insta} alt="" />
                                <img src={tw} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
