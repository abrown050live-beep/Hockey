import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0A1128] text-white py-12 border-t-4 border-[#00E055]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-anton uppercase tracking-wider mb-4 text-[#00E055]">
              Contact Us
            </h3>
            <p className="text-gray-300">Email: s.mashiane98@gmail.com</p>
            <p className="text-gray-300">Coach Fafa: 076 671 3244</p>
          </div>

          <div>
            <h3 className="text-xl font-anton uppercase tracking-wider mb-4 text-[#00E055]">
              Location
            </h3>
            <p className="text-gray-300">Highschool Piet Retief</p>
            <p className="text-gray-300">1 Mac Street, Piet Retief</p>
          </div>

          <div>
            <h3 className="text-xl font-anton uppercase tracking-wider mb-4 text-[#00E055]">
              Hours
            </h3>
            <p className="text-gray-300">Mon - Fri: 3:00 PM - 8:00 PM</p>
            <p className="text-gray-300">Sat - Sun: 9:00 AM - 5:00 PM</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#00E055]/20 text-center">
          <div className="mb-4">
            <Link 
              to="/install-guide" 
              className="inline-block bg-[#00E055] text-[#0A1128] font-anton uppercase text-sm px-6 py-3 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_rgba(0,224,85,0.3)]"
            >
              📱 Add to Phone Home Screen
            </Link>
          </div>
          <p className="text-gray-400">
            © 2024 Thee Honourable Hockey Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;