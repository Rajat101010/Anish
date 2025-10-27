import '../pages_css/home.css'

import NavLaptopAbout from '../components/nav_laptop_about';
import '../components/nav_laptop.css'
import NavMobile from '../components/nav_mobile';
import '../components/nav_mobile.css'

import AboutContent from '../components/about_components/about_content';
import '../components/about_components/about_content.css'

import FooterLaptop from '../components/footer_laptop';
import '../components/footer_laptop.css'
import FooterMobileAbout from '../components/footer_mobile_about';
import '../components/footer_mobile.css'

function About() {
  return (
    <main>
      <div className='laptop_nav'>
        <NavLaptopAbout />
      </div>
      <div className='mobile_nav'>
        <NavMobile />
      </div>
      <br />
      <br className='br_for_mobile' />
      <br className='br_for_mobile' />
      <br className='br_for_mobile' />
      <div>
        <AboutContent />
      </div>
      <br className='br_for_mobile' />


      <br /><br />


      <div className='laptop_footer'>
        <FooterLaptop />
      </div>
      <div className='mobile_footer'>
        <FooterMobileAbout />
      </div>
    </main>
  );
}

export default About;
