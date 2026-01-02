import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <section
        className="relative h-[600px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.7), rgba(10, 17, 40, 0.7)), url('https://images.pexels.com/photos/31519273/pexels-photo-31519273.jpeg')`,
        }}
        data-testid="hero-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-anton uppercase tracking-wide mb-6">
            Build Champions.
            <br />
            <span className="text-[#00E055]">Shape Futures.</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mb-8 font-manrope">
            South Africa's premier hockey academy for young athletes. Professional
            coaching, world-class facilities, and a commitment to excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/register"
              data-testid="hero-register-button"
              className="bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128] text-center"
            >
              Register Now
            </Link>
            <Link
              to="/programs"
              data-testid="hero-programs-button"
              className="bg-transparent border-2 border-white text-white font-anton uppercase tracking-wider px-8 py-4 hover:bg-white hover:text-[#0A1128] transition-colors text-center"
            >
              View Programs
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-anton uppercase text-center mb-16 text-[#0A1128]">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] transition-shadow" data-testid="feature-coaching">
              <div className="text-4xl mb-4">🏑</div>
              <h3 className="text-xl font-anton uppercase mb-3">Expert Coaching</h3>
              <p className="text-gray-600">
                Learn from experienced coaches with national and international
                credentials.
              </p>
            </div>
            <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] transition-shadow" data-testid="feature-facilities">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-anton uppercase mb-3">
                Modern Facilities
              </h3>
              <p className="text-gray-600">
                Train on professional-grade turf with state-of-the-art equipment.
              </p>
            </div>
            <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)] transition-shadow" data-testid="feature-development">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-anton uppercase mb-3">
                Skill Development
              </h3>
              <p className="text-gray-600">
                Personalized training plans tailored to each player's abilities and
                goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-20 bg-[#0A1128] text-white"
        data-testid="cta-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-anton uppercase mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of young athletes who have transformed their game with us.
          </p>
          <Link
            to="/register"
            data-testid="cta-register-button"
            className="inline-block bg-[#00E055] text-[#0A1128] font-anton uppercase tracking-wider px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_rgba(0,224,85,0.3)]"
          >
            Register Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;