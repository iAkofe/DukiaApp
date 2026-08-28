import { Link } from 'react-router-dom';
import Logo from '../../assets/DukiaAsset 2 1.png';

export default function Footer() {
  return (
    <footer className={`bg-[#0a0a0a] text-white py-[50px] font-manrope`}>
      <div className="container mx-auto px-[5vw]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_2fr_1.2fr] gap-10 items-start">
          <div>
            <img src={Logo} alt="Dukia" className="w-[120px] h-auto" />
          </div>
          <div className="grid gap-6">
            <div className="flex flex-wrap gap-[26px] text-[12px] text-[#c7c7c7]">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/about" className="hover:text-white transition-colors">About us</Link>
              <Link to="/services" className="hover:text-white transition-colors">Product & Services</Link>
              <a href="#" className="hover:text-white transition-colors">FAQs</a>
            </div>
            <div className="flex flex-wrap gap-[26px] text-[12px] text-[#c7c7c7]">
              <p>hello@dukia.ng</p>
              <p>+234 700 385 4200</p>
            </div>
          </div>
          <div>
            <h4 className="text-[12px] mb-3">Newsletter</h4>
            <label className="block text-[11px] text-[#c7c7c7]">
              <span className="block mb-2">Enter your email address</span>
              <input
                type="email"
                className="w-full bg-transparent border-0 border-b border-[#c7c7c7] py-1.5 text-white text-[12px] focus:outline-none focus:border-white"
                placeholder=""
              />
            </label>
          </div>
        </div>
      </div>
    </footer>
  );
}
