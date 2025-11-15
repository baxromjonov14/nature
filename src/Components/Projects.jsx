import img1 from "../assets/images/img1.png";
import img2 from "../assets/images/img2.png";
import img3 from "../assets/images/img3.png";
import shadow2 from "../assets/images/shadow.png";

const Projects = () => {
    return (
        <>
            <div className="products">
                <img className="shadow2" src={shadow2} alt="shadow" />
                <div className="container">
                    <div className="products_box">
                        <h2 className="products_our">OUR</h2>
                        <h1 className="products_title">COMPLETED PROJECTS</h1>
                        <div className="product">
                            <img src={img1} alt="" />
                            <div className="product_right">
                                <h2 className="product_right_title">DESIGN OF A HOUSE</h2>
                                <p className="product_right_text">Los Angeles, California</p>
                                <button className="product_right_btn">Learn more...</button>
                            </div>
                        </div>
                        <div className="product">
                            <img src={img2} alt="" />
                            <div className="product_right">
                                <h2 className="product_right_title">DESIGN OF A HOUSE</h2>
                                <p className="product_right_text">Los Angeles, California</p>
                                <button className="product_right_btn">Learn more...</button>
                            </div>
                        </div>
                        <div className="product">
                            <img src={img3} alt="" />
                            <div className="product_right">
                                <h2 className="product_right_title">DESIGN OF A HOUSE</h2>
                                <p className="product_right_text">Los Angeles, California</p>
                                <button className="product_right_btn">Learn more...</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Projects
