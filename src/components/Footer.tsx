import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTiktok, FaPinterest } from "react-icons/fa"; // Importing the icons

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-divider mb-8" />
        <div className="grid md:grid-cols-3 gap-8 text-sm font-mono">
          <div>
            <h4 className="font-stencil text-lg text-primary mb-3">See The Light, Kiss The Ground</h4>
            <p className="text-muted-foreground leading-relaxed">
              A Docu-Novel of the Vietnam War by Steve Andrews
            </p>
          </div>
          <div>
            <h4 className="font-stencil text-lg text-primary mb-3">Navigate</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-muted-foreground hover:text-primary transition-colors">Home</Link>
              <Link to="/about-book" className="block text-muted-foreground hover:text-primary transition-colors">About the Book</Link>
              <Link to="/about-author" className="block text-muted-foreground hover:text-primary transition-colors">About the Author</Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="font-stencil text-lg text-primary mb-3">Endorsement</h4>
            <p className="text-muted-foreground font-typewriter italic leading-relaxed text-xs">
              "Authentic. Extraordinary. Compelling. Different from any war story I've ever read."
            </p>
            <p className="text-dust text-xs mt-2">— Morton Dean, CBS News</p>
          </div>
        </div>
        <div className="section-divider mt-8 mb-4" />
        <div className="flex justify-center space-x-4 mb-4">
          <a href="https://www.facebook.com/seethelightkisstheground" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <FaFacebook size={24} />
          </a>
          <a href="https://www.instagram.com/seethelightkisstheground/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <FaInstagram size={24} />
          </a>
          <a href="https://www.tiktok.com/@seethelightk1sstheground" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <FaTiktok size={24} />
          </a>
          <a href="https://pin.it/6KTYCDkex" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <FaPinterest size={24} />
          </a>
        </div>
        <p className="text-center text-muted-foreground text-xs">
          © {new Date().getFullYear()} Steve Andrews. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;