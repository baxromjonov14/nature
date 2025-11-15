import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Nav = () => {
    return (
        <>
            <div className="intro">
                <div className="nav">
                    <div className="container">
                        <div className="nav_box">
                            <Link to={'/'}><img src={logo} alt="logo" /></Link>
                            <ul className="nav_list">
                                <li>
                                    <NavLink className="nav_link" to={'/'}>ABOUT</NavLink>
                                </li>
                                <li>
                                    <NavLink className="nav_link" to={'/'}>GALLERY</NavLink>
                                </li>
                                <li>
                                    <NavLink className="nav_link" to={'/'}>PROJECTS</NavLink>
                                </li>
                                <li>
                                    <NavLink className="nav_link" to={'/'}>CONTACTS</NavLink>
                                </li>
                            </ul>
                            <ul><li>
                                <a className="nav_tel" href="tel:+(212) 111-4242">+(212) 111-4242</a>
                            </li></ul>
                        </div>
                    </div>
                    <div className="nav_line"></div>
                </div>
                <div className="intro_box">
                    <h1 className="intro_box_title">TECHNOLOGY & NATURE</h1>
                    <h2 className="intro_box_text">DESIGNING FOR THE FUTURE</h2>
                    <button className="intro_box_btn">JOIN US</button>
                </div>
            </div>
        </>
    )
}

export default Nav
