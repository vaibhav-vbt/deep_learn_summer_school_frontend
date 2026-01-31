import { Link } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Home from "../components/Home";
import About from "../components/About";
import Speakers from "../components/Speakers";
import Committee from "../components/Committee";
import Schedule from "../components/Schedule";
import Registration from "../components/Registration";
import Contact from "../components/Contact";
import Sponsor from "../components/Sponsor";
import Announcements from "../components/Announcements";
import Testimonials from "../components/Testimonials";
import { LogIn, UserPlus, LayoutDashboard, LogOut } from 'lucide-react';

function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900">
      {/* Navbar */}
      <nav className={`transition-all duration-300 ${scrolled
        ? 'bg-white/80 backdrop-blur-md shadow-lg text-gray-800'
        : 'bg-transparent text-gray-800'
        } fixed w-full top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-6">
              {['home', 'about', 'speakers', 'schedule', 'testimonials', 'registration', 'contact'].map((item) => (
                <Link
                  key={item}
                  to={item}
                  smooth={true}
                  duration={500}
                  className="capitalize font-medium text-sm tracking-wide hover:text-blue-600 
                    transition-colors duration-200 cursor-pointer relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform scale-x-0 
                    group-hover:scale-x-100 transition-transform duration-200"/>
                </Link>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <RouterLink
                    to={isAdmin() ? '/admin' : '/dashboard'}
                    className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </RouterLink>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <RouterLink
                    to="/login"
                    className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    Login
                  </RouterLink>
                  <RouterLink
                    to="/signup"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                  >
                    <UserPlus className="w-4 h-4" />
                    Sign Up
                  </RouterLink>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Sections */}
      <div className="pt-8">
        <section id="home" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <Home />
        </section>

        {/* Announcements - shown near top */}
        <section id="announcements" className="scroll-mt-16">
          <Announcements />
        </section>

        <section id="about" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <About />
        </section>

        <section id="speakers" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <Speakers />
        </section>

        <section id="schedule" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <Schedule />
        </section>

        <section id="testimonials" className="scroll-mt-16">
          <Testimonials />
        </section>

        <section id="registration" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <Registration />
        </section>

        <section id="committee" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <Committee />
        </section>

        <section id="sponsor" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <Sponsor />
        </section>

        <section id="contact" className="min-h-screen p-6 snap-start scroll-mt-16 bg-white/40 backdrop-blur-sm shadow-sm">
          <Contact />
        </section>
      </div>
    </div>
  );
}

export default HomePage;
