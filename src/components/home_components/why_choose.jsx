import { useState } from "react";

import { TbCertificate } from "react-icons/tb";
import { IoCut } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";

import { TfiMore } from "react-icons/tfi";

function WhyChooseMe() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <center>
                <div className={`why_choose_parent ${open ? "open" : ""}`}>
                    <div className="why_choose_div1" onClick={() => setOpen(!open)}>
                        <div className="why_choose_for_laptop">
                            <font className='why_choose_font1'>
                                Why Choose Me?
                            </font>
                        </div>
                        <div className="why_choose_for_mobile">
                            <font className='why_choose_font1'>
                                Why Choose Me?
                                <br />
                                <div className="arrow_blink">
                                    <TfiMore />
                                </div>
                            </font>
                        </div>
                    </div>
                    <div className="why_choose_div2">
                        <font className='why_choose_font3'>
                            <TbCertificate />
                            <br />
                            Licensed
                        </font>
                        <br />
                        <font className='why_choose_font2'>
                            My certifications demonstrate my expertise and commitment to professional excellence in the barbering industry.
                        </font>
                    </div>
                    <div className="why_choose_div3">
                        <font className='why_choose_font3'>
                            <IoCut />
                            <br />
                            Work
                        </font>
                        <br />
                        <font className='why_choose_font2'>
                            My extensive experience ensures precision, skill, and top-quality service, making every haircut a masterpiece.
                        </font>
                    </div>
                    <div className="why_choose_div4">
                        <font className='why_choose_font3'>
                            <VscWorkspaceTrusted />
                            <br />
                            Trust
                        </font>
                        <br />
                        <font className='why_choose_font2'>
                            My clients trust me for reliable, honest service, ensuring a positive and comfortable experience every time.
                        </font>
                    </div>
                </div>
            </center>
        </>
    );
}

export default WhyChooseMe;
