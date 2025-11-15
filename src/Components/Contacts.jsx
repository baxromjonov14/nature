import hole from "../assets/images/hole.png";
import w from "../assets/images/w.png";
import insta from "../assets/images/insta.png";
import tw from "../assets/images/tw.png";
import shadow3 from "../assets/images/shadow.png";
import shadow4 from "../assets/images/shadow1.png";

const Contacts = () => {
  return (
    <>
      <div className="contacts">
        <img className="shadow3" src={shadow3} alt="shadow" />
        <img className="shadow4" src={shadow4} alt="shadow" />
        <div className="container">
            <div className="contacts_box">
                <div className="contacts_left">
                    <div className="contacts_left_titles">
                        <h2 className="contacts_title">OUR</h2>
                        <h1 className="title">CONTACTS</h1>
                    </div>
                    <div className="contacts_left_number">
                        <div className="contacts_left_number_title">Call us at this number:</div>
                        <p className="contacts_left_number_text">▪    +(212) 111-4242</p>
                    </div>
                    <div className="contacts_left_located">
                        <div className="contacts_left_number_title">The agency is located at:</div>
                        <p className="contacts_left_number_text">▪    State of California, Los Angeles Country</p>
                    </div>
                    <div className="contacts_left_mail">
                        <div className="contacts_left_number_title">Contact us by mail:</div>
                        <p className="contacts_left_number_text">▪    Design@interior.agency</p>
                    </div>
                        <div className="contacts_left_number_title">Follow us on social networks:</div>
                    <div className="contacts_left_net">
                        <img src={w} alt="" />
                        <img src={insta} alt="" />
                        <img src={tw} alt="" />
                    </div>
                </div>
                <div className="contacts_right"><img src={hole} alt="" /></div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Contacts
