import { GoHome } from "react-icons/go";
import { GoHomeFill } from "react-icons/go";

import { IoMdInformationCircleOutline } from "react-icons/io";
import { IoMdInformationCircle } from "react-icons/io";

import { AiOutlinePicture } from "react-icons/ai";
import { AiFillPicture } from "react-icons/ai";

import { IoLocationOutline } from "react-icons/io5";

import { FaRegStar } from "react-icons/fa";
import { FaStar } from "react-icons/fa";


function FooterMobileHoome() {
    return (
        <>
            <div className="footer_mobile_grand_parent">
                <div className="footer_mobile_parent">
                    <div className="footer_mobile_div1">
                        <a href="/">
                            <font className='footer_mobile_font1'>
                                <GoHomeFill />
                            </font>
                            <br />
                            <div className="footer_mobile_icon_title">
                                <font className='footer_mobile_font2'>
                                    Home
                                </font>
                            </div>
                        </a>
                    </div>
                    <div className="footer_mobile_div2">
                        <a href="/about">
                            <font className='footer_mobile_font1'>
                                <IoMdInformationCircleOutline />
                            </font>
                            <br />
                            <div className="footer_mobile_icon_title">
                                <font className='footer_mobile_font2'>
                                    About
                                </font>
                            </div>
                        </a>
                    </div>
                    <div className="footer_mobile_div3">
                        <a href="/gallery">
                            <font className='footer_mobile_font1'>
                                <AiOutlinePicture />
                            </font>
                            <br />
                            <div className="footer_mobile_icon_title">
                                <font className='footer_mobile_font2'>
                                    Gallery
                                </font>
                            </div>
                        </a>
                    </div>
                    <div className="footer_mobile_div4">
                        <a href="https://maps.app.goo.gl/mdfDj8nc9PBrGRAK8?g_st=aw">
                            <font className='footer_mobile_font1'>
                                <IoLocationOutline />
                            </font>
                            <br />
                            <div className="footer_mobile_icon_title">
                                <font className='footer_mobile_font2'>
                                    Location
                                </font>
                            </div>
                        </a>
                    </div>
                    <div className="footer_mobile_div5">
                        <a href="/profile">
                            <font className='footer_mobile_font1'>
                                <FaRegStar />
                            </font>
                            <br />
                            <div className="footer_mobile_icon_title">
                                <font className='footer_mobile_font2'>
                                    Profile
                                </font>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

export default FooterMobileHoome;
