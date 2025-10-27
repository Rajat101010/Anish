import { FaInstagram } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";


function FooterLaptop() {
    return (
        <main>
            <div className="laptop_footer_parent">
                <div className="laptop_footer_div1">
                    <br />
                    <font className='laptop_footer_font1'>
                        Follow me
                    </font>
                    <br />
                    <font className='laptop_footer_font2'>
                        <a href="https://www.instagram.com/barber_anish?igsh=MWZzcGs3NHduNjk2eA%3D%3D&utm_source=qr ">
                            <FaInstagram /> barber_anish
                        </a>
                        <br />
                        <a href="https://www.instagram.com/anish.5546?igsh=aTN6OXE0NDM0cjk4&utm_source=qr">
                            <FaInstagram /> anish.5546  
                        </a>
                    </font>
                </div>
                <div className="laptop_footer_div2">
                    <br />
                    <font className='laptop_footer_font1'>
                        Pages
                    </font>
                    <br />
                    <font className='laptop_footer_font2'>
                        <a href="/">
                            <FiExternalLink /> Home
                        </a>
                        <br />
                        <a href="/about">
                            <FiExternalLink /> About
                        </a>
                        <br />
                        <a href="/gallery">
                            <FiExternalLink /> Gallery
                        </a>
                        <br />
                        <a href="/profile">
                            <FiExternalLink /> Profile
                        </a>
                    </font>
                </div>
                <div className="laptop_footer_div3">
                    <br />
                    <font className='laptop_footer_font1'>
                        My Services
                    </font>
                    <br />
                    <font className='laptop_footer_font2'>
                        Adult Haircut
                        <br />
                        Kids Haircut
                        <br />
                        Beard Trim
                        <br />
                        Clean Shave
                    </font>
                </div>
                <div className="laptop_footer_div4">
                    <br />
                    <font className='laptop_footer_font1'>
                        Uniqueness
                    </font>
                    <br />
                    <font className='laptop_footer_font2'>
                        Licensed
                        <br />
                        Work
                        <br />
                        Trust
                    </font>
                </div>
                <div className="laptop_footer_div5">
                    <br />
                    <font className='laptop_footer_font1'>
                        Highlights
                    </font>
                    <br />
                    <font className='laptop_footer_font2'>
                        4+ Years of Experience
                        <br />
                        99% Customer Satisfaction
                        <br />
                        5K+ Happy Customers
                    </font>
                </div>
                <div className="laptop_footer_div6">
                    <br /><br />
                    <font className='copyright_message'>
                        Copyright © 2026 Anish Barber
                    </font>
                    <br /><br />
                </div>
            </div>
        </main>
    );
}

export default FooterLaptop;