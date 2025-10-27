import HomeImage from '../images/home_image.png'
import HomeLogo from '../images/barber_logo_1.jpg'

function Intro() {
    return (
        <>
            <center>
                <div className="home_intro_parent">
                    <div className="home_intro_div1">
                        <img src={HomeImage} alt="anish" className="home_intro_image" />
                    </div>
                    <div className='home_intro_div2_parent'>
                        <div className="home_intro_div2">
                            <font className='home_intro_font1'>
                                Attain a sharp and <br />
                                immaculate cut
                            </font>
                        </div>
                        <br />
                        <div className="home_intro_div3">
                            <font className='home_intro_font2'>
                                I stay at the forefront of the latest trends while respecting classic techniques, ensuring you leave our salon not only looking fantastic but also feeling confident and empowered.
                            </font>
                        </div>
                        <br />
                        <div className="home_intro_div4">
                            <img src={HomeLogo} alt="anish" className="home_intro_logo" />
                        </div>
                    </div>
                </div>
            </center>

        </>
    )
}

export default Intro;