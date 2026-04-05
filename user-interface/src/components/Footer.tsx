


import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { TiSocialPinterest } from "react-icons/ti";
import { IoIosCall } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";


const Footer = () => {
    return (
        <>
            <div className="container-fluid bg-dark ">
                <div className="row ">
                    <div className="col-sm-3 text-center mt-5 p-5 text-light">
                        <h1 className='ms-5'>Contact Us</h1>
                        <p className='footerAddress'><IoLocationOutline /> Location</p>
                        <p className='footerAddress'> <IoIosCall /> Call +01 1234567890</p>
                        <p className='footerAddress'> <MdOutlineEmail /> demo@gmail.com</p>
                    </div>
                    <div className="col-sm-6 text-center p-5">
                        <div className="row ">
                            <div className="col-sm-12 mt-5  text-light">
                                <h1 className=''>Feane</h1>
                                <p className='text-center p-3'>
                                    Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin <br /> words, combined with</p>
                            </div>
                        </div>
                        <div className="row ">
                            <div className="col-sm-12 text-center">
                                <FaFacebookF className='fotericon ' />
                                <FaTwitter className='fotericon ' />
                                <FaLinkedinIn className='fotericon ' />
                                <FaInstagramSquare className='fotericon ' />
                                <TiSocialPinterest className='fotericon ' />
                            </div>


                        </div>
                        <div className="row  text-light p-5">
                            <p>© 2026 All Rights Reserved By Free Html Templates</p>
                            <p>© Distributed By ThemeWagon</p>
                        </div>
                    </div>
                    <div className="col-sm-3 text-center mt-5 p-5  text-light">
                        <h1>Opening Hours </h1>
                        <p>Everyday</p>
                        <p>10.00 Am -10.00 Pm</p>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer

