import '../pages_css/home.css'

import NavLaptopGallery from '../components/nav_laptop_gallery';
import '../components/nav_laptop.css'
import NavMobile from '../components/nav_mobile';
import '../components/nav_mobile.css'

import GalleryContent from '../components/gallery_components/gallery_content';
import '../components/gallery_components/gallery_content.css'

import FooterLaptop from '../components/footer_laptop';
import '../components/footer_laptop.css'
import FooterMobileGallery from '../components/footer_mobile_gallery';
import '../components/footer_mobile.css'

function Gallery() {
  return (
    <main>
      <div className='laptop_nav'>
        <NavLaptopGallery />
      </div>
      <div className='mobile_nav'>
        <NavMobile />
      </div>
      <br />
      <br className='br_for_mobile' />
      <br className='br_for_mobile' />
      <div>
        <GalleryContent />
      </div>
      <br className='br_for_mobile' />


      <br /><br />


      <div className='laptop_footer'>
        <FooterLaptop />
      </div>
      <div className='mobile_footer'>
        <FooterMobileGallery />
      </div>
    </main>
  );
}

export default Gallery;
