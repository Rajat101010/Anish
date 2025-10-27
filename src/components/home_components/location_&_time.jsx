import AnishLocationAndTime from '../images/anish_barber_image.png'

import { IoLocationOutline } from "react-icons/io5";
import { IoTimeOutline } from "react-icons/io5";


function LocationAndTime() {
    return (
        <>
            <center>
                <div className='location_and_time_for_laptop'>
                    <div className="location_and_time_for_laptop_parent">
                        <div className="location_and_time_for_laptop_div1">
                            <font className='why_choose_font3'>
                                <IoLocationOutline /><br />
                                Location
                            </font>
                            <font className='why_choose_font4'>
                                142 Gorgie Road, Edinburgh <br />
                                EH11 2NS, Scotland
                            </font>
                        </div>
                        <div className="location_and_time_for_laptop_div2">
                            <img src={AnishLocationAndTime} alt="anish" className="location_and_time_for_laptop_image" />
                        </div>
                        <div className="location_and_time_for_laptop_div3">
                            <font className='why_choose_font3'>
                                <IoTimeOutline /><br />
                                Time
                            </font>
                            <font className='why_choose_font4'>
                                Mon: 11AM - 8PM <br />
                                Thur - Sun: 11AM - 8PM
                            </font>
                        </div>
                    </div>
                </div>
                <div className='location_and_time_for_mobile'>
                    <div className="location_and_time_for_mobile_parent">
                        <div className="location_and_time_for_mobile_div1">
                            <img src={AnishLocationAndTime} alt="anish" className="location_and_time_for_laptop_image" />
                        </div>
                        <div className="location_and_time_for_mobile_div2">
                            <font className='why_choose_font3'>
                                <IoLocationOutline /><br />
                                Location
                            </font><br />
                            <font className='why_choose_font4'>
                                142 Gorgie Road, Edinburgh <br />
                                EH11 2NS, Scotland
                            </font>
                        </div>
                        <div className="location_and_time_for_mobile_div3">
                            <font className='why_choose_font3'>
                                <IoTimeOutline /><br />
                                Time
                            </font><br />
                            <font className='why_choose_font4'>
                                Mon: 11AM - 8PM <br />
                                Thur - Sun: 11AM - 8PM
                            </font>
                        </div>
                    </div>
                </div>

            </center>
        </>
    )
}

export default LocationAndTime;