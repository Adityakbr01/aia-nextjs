"use client";
import { ENROLL_URL, IMAGE_PATH } from "@/api/base-url";
import { whatsappContacts, getWhatsAppUrl } from "@/config/whatsapp";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link } from "@/lib/router-shim";
import OptimizedImage from "@/components/common/optmized-image";
import { getLinkTitle } from "@/seo/link-titles";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const SocialMark = ({ children }: any) => (
  <span className="inline-flex items-center justify-center text-[11px] font-bold leading-none">
    {children}
  </span>
);

const routePrefetch: Record<string, () => Promise<unknown>> = {
  "/about-aia": () => import("@/modules/about/pages/AboutPage"),
  "/cfe-curriculum": () => import("@/modules/courses/pages/CfeCurriculumPage"),
  "/cia-curriculum": () => import("@/modules/courses/pages/CiaCurriculumPage"),
  "/cia-challenge-curriculum": () => import("@/modules/courses/pages/CiaChallengePage"),
  "/cisa": () => import("@/modules/courses/pages/CisaPage"),
  "/cams": () => import("@/modules/courses/pages/CamsPage"),
  "/cfe-free-resources": () =>
    import("@/modules/free-resources/pages/CfeFreeResourcesPage"),
  "/cisa-free-resources": () =>
    import("@/modules/free-resources/pages/CisaFreeResourcesPage"),
  "/blogs": () => import("@/modules/blog/pages/BlogPage"),
  "/alumni-network": () => import("@/modules/alumni/pages/AlumniPage"),
  "/corporate-training": () =>
    import("@/modules/corporate-training/pages/CorporateTrainingPage"),
  "/aia-times": () => import("@/modules/aia-times/pages/AiaTimesPage"),
  "/contact": () => import("@/modules/contact/pages/ContactPage"),
};
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<any>(null);
  const links = [
    {
      icon: (
        <Mail
          size={10}
          className="h-2.5 w-2.5 min-[340px]:h-3 min-[340px]:w-3 md:h-4 md:w-4"
        />
      ),
      text: "support@aia.in.net",
      href: "mailto:support@aia.in.net",
      ariaLabel: "Email support@aia.in.net",
    },
    {
      icon: (
        <Phone
          size={10}
          className="h-2.5 w-2.5 min-[340px]:h-3 min-[340px]:w-3 md:h-4 md:w-4"
        />
      ),
      text: "+91 93113 20114",
      href: "tel:+919311320114",
      ariaLabel: "Call +91 93113 20114",
    },
  ];
  const whatsappLink = {
    icon: (
      <FaWhatsapp
        size={10}
        className="h-2.5 w-2.5 min-[340px]:h-3 min-[340px]:w-3 md:h-[18px] md:w-[18px]"
      />
    ),
    href: getWhatsAppUrl(whatsappContacts.primary.phone),
    ariaLabel: "WhatsApp",
  };
  const contactLinkClass =
    "relative flex min-h-6 items-center gap-0.5 whitespace-nowrap text-[#F3831C] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:content-[''] after:ease-out hover:after:origin-left hover:after:scale-x-100 min-[340px]:gap-1 md:min-h-10 md:gap-2";
  const renderContactLink = (link: any, key: any) => (
    <a
      key={key}
      href={link.href}
      className={contactLinkClass}
      aria-label={link.ariaLabel}
      title={link.ariaLabel}
    >
      {link.icon}
      <span>{link.text}</span>
    </a>
  );
  const menuItems = [
    {
      title: "Home",
      link: "/",
      submenu: null,
    },
    {
      title: "About AIA",
      link: "/about-aia",
      submenu: null,
    },
    {
      title: "Courses",
      link: "#",
      submenu: [
        { name: "CFE Curriculum", link: "/cfe-curriculum" },
        { name: "CIA Curriculum", link: "/cia-curriculum" },
        { name: "CIA Challenge", link: "/cia-challenge-curriculum" },
        { name: "CAMS", link: "/cams" },
        { name: "CISA", link: "/cisa" },
      ],
    },
    {
      title: "Free Resources",
      link: "#",
      submenu: [
        { name: "CFE", link: "/cfe-free-resources" },
        { name: "CIA", link: "/cia-free-resources" },
        { name: "CAMS", link: "/cams-free-resources" },
        { name: "CISA", link: "/cisa-free-resources" },
      ],
    },
    {
      title: "Alumni Network",
      link: "/alumni-network",
      submenu: null,
    },
    {
      title: "Corporate Training",
      link: "/corporate-training",
      submenu: null,
    },
    {
      title: "Other",
      link: "#",
      submenu: [
        { name: "Blogs", link: "/blogs" },
        { name: "AIA Times", link: "/aia-times" },
        { name: "Contact Us", link: "/contact" },
      ],
    },
  ];

  const socialLinks = [
    {
      icon: <FaFacebookF size={16} />,
      url: "https://www.facebook.com/@academyofinternalaudit",
      label: "Facebook",
      title: "Academy of Internal Audit – Facebook Page",
    },
    {
      icon: <FaXTwitter size={16} />,
      url: "https://twitter.com/AcademyAudit",
      label: "Twitter",
      title: "Academy of Internal Audit – Twitter Profile",
    },
    {
      icon: <FaInstagram size={16} />,
      url: "https://www.instagram.com/academyofia/",
      label: "Instagram",
      title: "Academy of Internal Audit – Instagram Profile",
    },
    {
      icon: <FaLinkedinIn size={16} />,
      url: "https://www.linkedin.com/company/academy-of-internal-audit",
      label: "LinkedIn",
      title: "Academy of Internal Audit – LinkedIn Company Page",
    },
    {
      icon: <FaPinterestP size={16} />,
      url: "https://in.pinterest.com/academyofia/",
      label: "Pinterest",
      title: "Pinterest",
    },
    {
      icon: <FaYoutube size={16} />,
      url: "https://www.youtube.com/@academyofia",
      label: "YouTube",
      title: "Academy of Internal Audit – YouTube Channel",
    },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveDropdown(null);
  };
  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };
  const toggleDropdown = (index: any) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };
  const prefetchRoute = (path: string) => {
    if (routePrefetch[path]) {
      routePrefetch[path]();
    }
  };
  return (
    <div className="w-full sticky top-0 z-9999">
      <div className="flex flex-nowrap items-center justify-between gap-1.5 bg-[#0F3652] px-2 py-1 md:gap-3 md:px-4 md:py-0">
        <div className="flex min-w-0 flex-nowrap items-center gap-1.5 text-[9px] leading-none tracking-tight text-white min-[340px]:gap-2 min-[340px]:text-[10px] md:gap-6 md:py-2.5 md:text-sm md:leading-normal md:tracking-normal">
          {renderContactLink(links[0], "email")}
          <a
            href={whatsappLink.href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="relative hidden min-h-6 items-center text-[#F3831C] min-[380px]:flex md:min-h-10"
            aria-label={whatsappLink.ariaLabel}
            title="Contact Academy of Internal Audit on WhatsApp"
          >
            {whatsappLink.icon}
          </a>
          {renderContactLink(links[1], "phone")}
        </div>

        <div className="flex shrink-0 items-center text-white md:gap-4 md:py-2.5">
          <div className="flex items-center gap-0 md:gap-2">
            {socialLinks.map((social: any, index: any) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label={social.label}
                title={social.title || social.label}
                className="inline-flex h-4 w-4 items-center justify-center text-white hover:text-[#F3831C] transition-colors min-[340px]:h-5 min-[340px]:w-5 min-[380px]:h-6 min-[380px]:w-6 md:h-10 md:w-10"
              >
                <SocialMark>{social.icon}</SocialMark>
              </a>
            ))}
          </div>
        </div>
      </div>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex-shrink-0">
              <Link to="/" title="Academy of Internal Audit – Home">
                <picture>
                  <source
                    media="(max-width: 768px)"
                    srcSet="/images/logo-mobile.webp"
                  />
                  <source
                    media="(min-width: 769px)"
                    srcSet="/images/logo.webp"
                  />
                  <OptimizedImage
                    src="/images/logo.webp"
                    width={264}
                    height={40}
                    alt="Academy of Internal Audit"
                    className="h-8 md:h-10 w-auto"
                    priority={true}
                  />
                </picture>
              </Link>
            </div>

            <ul className="hidden lg:flex items-center gap-6">
              {menuItems.map((item: any, index: any) => (
                <li
                  key={index}
                  className="relative group"
                  onMouseEnter={() => item.submenu && setActiveDropdown(index)}
                  onMouseLeave={() => item.submenu && setActiveDropdown(null)}
                >
                  {item.submenu ? (
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={activeDropdown === index}
                      onFocus={() => setActiveDropdown(index)}
                      onClick={() => toggleDropdown(index)}
                      className="
    flex items-center gap-1
    text-[#0F3652] font-medium
    hover:text-[#F3831C]
    transition-colors
    py-2 text-[15px]
  "
                    >
                      {item.title}
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform duration-300 group-hover:rotate-180 ${
                          activeDropdown === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      title={getLinkTitle(item.link)}
                      onMouseEnter={() => prefetchRoute(item.link)}
                      to={item.link}
                      className="
    flex items-center gap-1
    text-[#0F3652] font-medium
    hover:text-[#F3831C]
    transition-colors
    py-2 text-[15px]
  "
                    >
                      {item.title}
                    </Link>
                  )}

                  {item.submenu && (
                    <ul
                      className={`absolute top-full left-0 mt-2 px-6 bg-white rounded-lg shadow-xl min-w-[220px] py-2 transition-all duration-300 before:content-[''] before:absolute before:-top-3 before:left-0 before:w-full before:h-3 ${
                        activeDropdown === index
                          ? "opacity-100 visible translate-y-0 pointer-events-auto"
                          : "opacity-0 invisible translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto"
                      }`}
                    >
                      {item.submenu.map((subItem: any, subIndex: any) => (
                        <li key={subIndex}>
                          <Link
                            to={subItem.link}
                            title={getLinkTitle(subItem.link)}
                            className="
    relative inline-block
     py-2.5
    text-sm text-[#0F3652]
    hover:text-[#F3831C]
  
    transition-colors
    duration-300

    after:content-['']
    after:absolute
    after:left-0
    after:bottom-1
    after:h-[1px]
    after:w-full
    after:bg-[#F3831C]
    after:scale-x-0
    after:origin-right
    after:transition-transform
    after:duration-500
    after:ease-out

    hover:after:scale-x-100
    hover:after:origin-left
  "
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}

              <li>
                <Link
                  to={ENROLL_URL}
                  title="Enroll Now – AIA Certification Courses"
                  className="
    group relative overflow-hidden
    bg-[#F3831C] text-[#f7f7f7]
    px-6 py-2.5 rounded-none
    font-semibold
    hover:bg-[#F3831C]/90
    transition-all
    block
  "
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      Enroll Now
                    </span>
                    <span className="absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                      Enroll Now
                    </span>
                  </span>
                </Link>
              </li>
            </ul>

            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="min-h-11 min-w-11 text-[#0F3652] focus:outline-none"
                aria-label={
                  isMobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          <div
            className={`lg:hidden fixed top-0 left-0 w-80 h-screen bg-white shadow-2xl transition-transform duration-300 overflow-y-auto z-50 ${
              isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="p-6">
              <button
                onClick={toggleMobileMenu}
                className="absolute top-7 right-6 min-h-11 min-w-11 text-[#0F3652]"
                aria-label="Close navigation menu"
              >
                <X size={28} />
              </button>

              <div className="mb-8">
                <img
                  src="/images/logo-mobile.webp"
                  width={211}
                  height={32}
                  alt="Academy of Internal Audit"
                  title="Academy of Internal Audit"
                  className="h-8 md:h-10 w-auto"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <div className="mt-8">
                {menuItems.map((item: any, index: any) => (
                  <div key={index} className="border-b border-gray-200">
                    {item.submenu ? (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleDropdown(index)}
                          aria-expanded={activeDropdown === index}
                          className="flex items-center justify-between w-full py-4 text-[#0F3652] font-medium"
                        >
                          {item.title}
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${
                              activeDropdown === index ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {activeDropdown === index && (
                          <ul className="rounded-md mb-4">
                            {item.submenu.map((subItem: any, subIndex: any) => (
                              <li key={subIndex}>
                                <Link
                                  to={subItem.link}
                                  title={getLinkTitle(subItem.link)}
                                  onClick={handleMobileLinkClick}
                                  className="
    relative inline-block
 px-4 py-2.5
    text-sm text-[#0F3652]
    hover:text-[#F3831C]
    transition-colors
    duration-300
    after:content-['']
    after:absolute
    after:left-0
    after:bottom-1
    after:h-[1px]
    after:w-full
    after:bg-[#F3831C]
    after:scale-x-0
    after:origin-right
    after:transition-transform
    after:duration-500
    after:ease-out
    hover:after:scale-x-100
    hover:after:origin-left
  "
                                >
                                  {subItem.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.link}
                        title={getLinkTitle(item.link)}
                        onClick={handleMobileLinkClick}
                        className="block py-4 text-[#0F3652] font-medium hover:text-[#F3831C] transition-colors"
                      >
                        {item.title}
                      </Link>
                    )}
                  </div>
                ))}

                <div className="mt-6">
                  <Link
                    to={ENROLL_URL}
                    title="Enroll Now – AIA Certification Courses"
                    className="group relative overflow-hidden block w-full bg-[#F3831C] text-[#fefefe] text-center px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-all"
                  >
                    <span className="relative block overflow-hidden">
                      <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                        Enroll Now
                      </span>
                      <span className="absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                        Enroll Now
                      </span>
                    </span>
                  </Link>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
                  <a
                    href="mailto:support@aia.in.net" title="mailto:support@aia.in.net"
                    className="flex items-center gap-2 text-sm text-[#0F3652] hover:text-[#F3831C]"
                  >
                    <Mail size={16} />
                    support@aia.in.net
                  </a>
                  <a
                    href="tel:+919311320114" title="tel:+919311320114"
                    className="flex items-center gap-2 text-sm text-[#0F3652] hover:text-[#F3831C]"
                  >
                    <Phone size={16} />
                    +91 93113 20114
                  </a>
                </div>
              </div>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div
              className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={toggleMobileMenu}
            />
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
