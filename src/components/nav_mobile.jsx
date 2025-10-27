import Logo from './images/logo.png'

function NavLaptop() {
    return (
        <>
            <nav className="nav_mobile_parent">
                <div>
                    <a href="/">
                    <img src={Logo} alt="logo" className="nav_mobile_logo" /></a>
                </div>
            </nav>
        </>
    );
}

export default NavLaptop;
