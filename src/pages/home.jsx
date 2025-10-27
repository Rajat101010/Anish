import '../pages_css/home.css'

import NavLaptopHome from '../components/nav_laptop_home';
import '../components/nav_laptop.css'
import NavMobile from '../components/nav_mobile';
import '../components/nav_mobile.css'

import TopText from '../components/home_components/top_text';
import '../components/home_components/top_text.css'

import Intro from '../components/home_components/intro';
import '../components/home_components/intro.css'

import WhyChooseMe from '../components/home_components/why_choose';
import '../components/home_components/why_choose.css'

import MyServices from '../components/home_components/my_services';
import '../components/home_components/my_services.css'

import LocationAndTime from '../components/home_components/location_&_time';
import '../components/home_components/location_&_time.css'

import FooterLaptop from '../components/footer_laptop';
import '../components/footer_laptop.css'
import FooterMobileHome from '../components/footer_mobile_home';
import '../components/footer_mobile.css'

function Home() {
  return (
    <main>
      <div className='laptop_nav'>
        <NavLaptopHome />
      </div>
      <div className='mobile_nav'>
        <NavMobile />
      </div>
      <br />
      <br className='br_for_mobile' />
      <br className='br_for_mobile' />
      <br className='br_for_mobile' />
      <div>
        <TopText />
      </div>
      <br /><br />
      <div>
        <Intro />
      </div>
      <br />
      <br className='br_for_laprop' />
      <br className='br_for_laprop' />
      <br className='br_for_laprop' />
      <br className='br_for_laprop' />
      <div>
        <WhyChooseMe />
      </div>
      <br /><br />
      <br className='br_for_laprop' />
      <br className='br_for_laprop' />
      <div>
        <MyServices />
      </div>
      <br />
      <div>
        <LocationAndTime />
      </div>





      <br /><br /><br /><br />


      <div className='laptop_footer'>
        <FooterLaptop />
      </div>
      <div className='mobile_footer'>
        <FooterMobileHome />
      </div>
    </main>
  );
}

export default Home;
