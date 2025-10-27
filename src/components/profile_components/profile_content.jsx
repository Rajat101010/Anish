import AnishLocationAndTime from '../images/anish_barber_image.png'
import { FaInstagram } from "react-icons/fa";

function ProfileContent() {
    return (
        <>
            <div className="profile_grand_parent">
                <div className="profile_parent_for_laptop">
                    <div className="profile_div1_for_laptop">
                        <img src={AnishLocationAndTime} alt="anish" className="profile_image_for_laptop" />
                    </div>
                    <div className="profile_div2_for_laptop">
                        <font className='why_choose_font1'>
                            Anish Sah
                        </font>
                        <br />
                        <font className='why_choose_font3'>
                            Professional Barber
                        </font>
                        <br /><br />
                        <font className='why_choose_font2'>
                            I stay at the forefront of the latest trends while respecting classic techniques, ensuring you leave our salon not only looking fantastic but also feeling confident and empowered.
                        </font>
                        <br /><br />
                    </div>
                    <div className="profile_div3_for_laptop">
                        <div class="profile_sub_div1_for_laptop">
                            <font className='why_choose_font3'>
                                4+
                            </font>
                            <br />
                            <font className='why_choose_font2'>
                                Years of Experience
                            </font>
                        </div>
                        <div class="profile_sub_div2_for_laptop">
                            <font className='why_choose_font3'>
                                99%
                            </font>
                            <br />
                            <font className='why_choose_font2'>
                                Customer Satisfaction
                            </font>
                        </div>
                        <div class="profile_sub_div3_for_laptop">
                            <font className='why_choose_font3'>
                                5K+
                            </font>
                            <br />
                            <font className='why_choose_font2'>
                                Happy Customers
                            </font>
                        </div>
                    </div>
                </div>

                <center>
                    <div className="profile_parent_for_mobile">
                        <div className="profile_div1_for_mobile">
                            <div className="profile_div1_for_laptop">
                                <img src={AnishLocationAndTime} alt="anish" className="profile_image_for_mobile" />
                            </div>
                        </div>
                        <div className="profile_div2_for_mobile">
                            <font className='why_choose_font1'>
                                Anish Sah
                            </font>
                            <br />
                            <font className='why_choose_font3'>
                                Professional Barber
                            </font>
                        </div>
                        <div className="profile_div3_for_mobile">
                            <font className='why_choose_font3'>
                                4+
                            </font>
                            <br />
                            <font className='why_choose_font2'>
                                Years of Experience
                            </font>
                        </div>
                        <div className="profile_div4_for_mobile">
                            <font className='why_choose_font3'>
                                99%
                            </font>
                            <br />
                            <font className='why_choose_font2'>
                                Customer Satisfaction
                            </font>
                        </div>
                        <div className="profile_div5_for_mobile">
                            <font className='why_choose_font3'>
                                5K+
                            </font>
                            <br />
                            <font className='why_choose_font2'>
                                Happy Customers
                            </font>
                        </div>
                        <div className="profile_div6_for_mobile">
                            <a href="https://www.instagram.com/barber_anish?igsh=MWZzcGs3NHduNjk2eA%3D%3D&utm_source=qr ">
                                <font className='why_choose_font3'>
                                    <FaInstagram />
                                </font>
                                <br />
                                <font className='why_choose_font2'>
                                    barber_anish
                                </font>
                            </a>
                        </div>
                        <div className="profile_div7_for_mobile">
                            <a href="https://www.instagram.com/anish.5546?igsh=aTN6OXE0NDM0cjk4&utm_source=qr">
                                <font className='why_choose_font3'>
                                    <FaInstagram />
                                </font>
                                <br />
                                <font className='why_choose_font2'>
                                    anish.5546
                                </font>
                            </a>
                        </div>
                    </div>

                </center>

            </div>
        </>
    )
}
export default ProfileContent;