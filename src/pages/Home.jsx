import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Carts from '../components/CardsSection/CardsSection';
import FeaturesSection from '../components/FeaturesSection/FeaturesSection';
import SupportSection from '../components/SupportSection/SupportSection';
import SocialSection from '../components/SocialSection/SocialSection';
import PriceCardSection from '../components/PriceCardSection/PriceCardSection';
import ServerSection from '../components/ServerSection/ServerSection';
import OsSetup from '../components/OsSetup/OsSetup';
import FastHosting from '../components/OsSetup/FastHosting/FastHosting';
import Faq from '../components/Faq/Faq';
import Launch from '../components/Launch/Launch';
import Help from '../components/Help/Help';
import Footer from '../components/Footer/Footer';
export default function Home() {
  return (
    <div>
     <Navbar />
     <Hero 
     title="Web Hosting for Everyone"
     image= "https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/hosting-min.png" />
     <Carts />
     <FeaturesSection />
     <SupportSection
       title="24/7/365 Support"
       text="Sample text. Click to select the Text Element. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
       buttonText="Get Started"
       image="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/support-min.png"
     />
     <SocialSection />
     <PriceCardSection />
     <ServerSection/>
     <OsSetup/>
     <FastHosting/>
     <Faq/>
     <Launch/>
     <Help/>
     <Footer/>
     
    </div>
  )
}
