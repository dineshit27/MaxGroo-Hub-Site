import { Link, useLocation } from "react-router-dom";
import AnnouncementRibbon from "@/components/ui/announcement-ribbon";
import StaggeredMenu from "@/components/ui/staggered-menu";

export function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Internship", href: "/internships" },
    { name: "Blogs", href: "/blogs-events" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="sticky top-0 z-50 flex flex-col w-full">
      <style>{`
        .navbar-poppins * {
            font-family: 'Poppins', sans-serif;
        }
      `}</style>
      <AnnouncementRibbon
        message={
          <span>
            <span className="whitespace-nowrap px-12 font-semibold text-white">
              MG StudentVerse and MG FreelanceVerse are live
            </span>
            <span className="text-white">&middot;</span>
            <span className="whitespace-nowrap px-12 font-semibold text-white">
              Internship is available for students
            </span>
            <span className="text-white">&middot;</span>
          </span>
        }
        badge="NEW"
        ctaText={null}
        durationSeconds={46}
      />
      <nav className="navbar-poppins bg-white px-4 sm:px-6 md:px-8 lg:px-24 xl:px-40 py-3 sm:py-4 flex items-center justify-between shadow-sm">
        <Link to="/" className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
          <img src="/mgicon.png" alt="MaxGroo Logo" className="h-6 sm:h-7 md:h-8 lg:h-9 w-auto object-contain" />
          <span className="font-bold text-base sm:text-lg md:text-xl lg:text-2xl tracking-tight leading-none">MaxGroo Hub</span>
        </Link>

        {/* Desktop Nav Items - Show from lg breakpoint */}
        <div className="hidden lg:flex items-center bg-zinc-50 border border-zinc-200 rounded-full px-1 py-1 gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 lg:px-4 py-1.5 rounded-full text-xs sm:text-sm transition-colors font-medium ${isActive
                  ? "bg-white border border-zinc-200 text-zinc-800"
                  : "text-zinc-500 hover:text-zinc-800 hover:bg-white hover:border hover:border-zinc-200"
                  }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA Button - Show from lg breakpoint */}
        <Link to="/contact" className="hidden lg:flex items-center gap-2 lg:gap-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:opacity-90 text-xs sm:text-sm font-medium pl-4 lg:pl-5 pr-1 lg:pr-2 py-2 rounded-full cursor-pointer border-0 flex-shrink-0">
          Get started
          <span className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-white flex items-center justify-center">
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </Link>

        {/* Mobile & Tablet Menu (StaggeredMenu) - Show below lg */}
        <div className="lg:hidden">
          <StaggeredMenu
            position="right"
            items={navItems.map(item => ({ label: item.name, ariaLabel: `Go to ${item.name}`, link: item.href }))}
            socialItems={[
              { label: 'Twitter', link: 'https://x.com/maxgroo_official' },
              { label: 'LinkedIn', link: 'https://www.linkedin.com/company/maxgroo-hub' },
              { label: 'Instagram', link: 'https://www.instagram.com/maxgroo_official' }
            ]}
            displaySocials={true}
            displayItemNumbering={true}
            menuButtonColor="#18181b" // zinc-900
            openMenuButtonColor="#18181b"
            changeMenuColorOnOpen={true}
            colors={['#e0e7ff', '#c7d2fe', '#818cf8']} // indigo shades to match brand
            accentColor="#4f46e5" // indigo-600
            logoUrl=""
            isFixed={true}
          />
        </div>
      </nav>
    </div>
  );
}
