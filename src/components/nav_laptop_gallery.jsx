import Logo from './images/logo.png'

function NavLaptop() {
    return (
        <>
            <nav className="nav_laptop_parent">
                <div>
                    <a href="/">
                        <img src={Logo} alt="logo" className="nav_laptop_logo" />
                    </a>
                </div>
                <ul className='nav_laptop_nav-links'>
                    <li>
                        <a href="/">
                            <div className='nav_word'>
                                Home
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="/about">
                            <div className='nav_word'>
                                About
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="/gallery">
                            <div className='nav_word active'>
                                Gallery
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="/profile">
                            <div className='nav_word'>
                                Profile
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="https://maps.app.goo.gl/mdfDj8nc9PBrGRAK8?g_st=aw">
                            <div className='nav_word'>
                                Location
                            </div>
                        </a>
                    </li>
                </ul>
            </nav>
        </>
    );
}

export default NavLaptop;
