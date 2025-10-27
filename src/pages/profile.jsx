import '../pages_css/home.css'

import NavLaptopProfile from '../components/nav_laptop_profile';
import '../components/nav_laptop.css'
import NavMobile from '../components/nav_mobile';
import '../components/nav_mobile.css'

import ProfileContent from '../components/profile_components/profile_content';
import '../components/profile_components/profile_content.css'

import FooterLaptop from '../components/footer_laptop';
import '../components/footer_laptop.css'
import FooterMobileProfile from '../components/footer_mobile_profile';
import '../components/footer_mobile.css'

function Profile() {
  return (
    <main>
      <div className='laptop_nav'>
        <NavLaptopProfile />
      </div>
      <div className='mobile_nav'>
        <NavMobile />
      </div>
      <br />
      <br className='br_for_mobile' />
      <br className='br_for_mobile' />
      <br />
      <br />
      <br />
      <div>
        <ProfileContent />
      </div>
      <br className='br_for_mobile' />

      <br /><br /><br /><br />


      
      <div className='mobile_footer'>
        <FooterMobileProfile />
      </div>
    </main>
  );
}

export default Profile;
