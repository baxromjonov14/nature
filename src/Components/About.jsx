import aboutImg from "../assets/images/aboutImg.png";
import shadow from "../assets/images/shadow.png";

const About = () => {
    return (
        <>
            <div className="about">
                <div className="container">
                <img className="shadow" src={shadow} alt="shadow" />
                    <div className="about_box">
                        <div className="about_left">
                            <h2 className="about_left_title">MAIN</h2>
                            <div className="title">ABOUT US</div>
                            <p className="about_left_text">We create innovative solutions that help preserve the environment while improving quality of life. Our goal is to prove that technological progress can go hand in hand with ecological responsibility. By using cutting-edge developments, we strive to minimize the negative impact on nature and contribute to building a sustainable and harmonious future. We bring together engineers, ecologists, and designers to develop products and services inspired by nature itself, yet empowered by the strength of technology.</p>
                            <button className="about_left_button">More...</button>
                        </div>
                        <div className="about_right">
                            <img src={aboutImg} alt="" className="about_right_img" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About
