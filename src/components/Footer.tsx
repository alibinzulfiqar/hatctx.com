import Link from "next/link";
import Image from "next/image";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const footerLinks: Record<string, FooterLink[]> = {
  About: [
    { label: "About us", href: "/about" },
    { label: "Our staff", href: "/staff" },
    { label: "Board", href: "/board" },
    { label: "Careers", href: "/careers" },
    { label: "News", href: "/news" },
  ],
  Applicants: [
    { label: "Waitlists", href: "/waitlists" },
    { label: "Housing programs", href: "/housing" },
    { label: "Our properties", href: "/housing/properties" },
    { label: "Rental assistance", href: "/assistance/housing-choice-vouchers" },
    { label: "Homelessness programs", href: "/assistance/homelessness-assistance" },
    { label: "Porting in", href: "/assistance/porting-in" },
  ],
  Residents: [
    { label: "Pay your rent", href: "/housing/resident-services/pay" },
    { label: "Events", href: "/events" },
    { label: "FSS Program", href: "/housing/fss" },
    { label: "Resident Advisory Board", href: "/housing/resident-advisory-board" },
    { label: "The HATC Foundation", href: "https://thehatcfoundation.org/", external: true },
    { label: "All services", href: "/housing/resident-services" },
  ],
  Landlords: [
    { label: "Landlord information", href: "/assistance/landlords" },
    { label: "Landlord portal", href: "https://www.hmsforweb.com/pal/login.php", external: true },
    { label: "FAQs", href: "/assistance/landlords#faqs" },
    { label: "Landlord documents", href: "/documents/landlords" },
    { label: "Become a landlord", href: "/assistance/landlords#become-a-landlord" },
  ],
  "Doing Business": [
    { label: "Partner with us", href: "/development" },
    { label: "Requests for Proposals", href: "/requests-for-proposals" },
    { label: "TCFC", href: "/development/tcfc" },
    { label: "TCDC", href: "/development/tcdc" },
  ],
  Documents: [
    { label: "Forms", href: "/forms" },
    { label: "Policy changes", href: "/policy-changes" },
    { label: "All documents", href: "/documents" },
  ],
  Other: [
    { label: "Accessibility", href: "/accessibility" },
    { label: "Moving to Work", href: "/moving-to-work" },
    { label: "Reporting fraud", href: "/reporting-fraud" },
    { label: "Public information request", href: "/public-information-request" },
    { label: "Affordable Housing Affiliates", href: "/affordable-housing-affiliates" },
  ],
};

const socialLinks = [
  { icon: "/social/x-twitter.svg", href: "https://x.com/hatctx", label: "X / Twitter" },
  { icon: "/social/facebook.svg", href: "https://www.facebook.com/HATCATX/", label: "Facebook" },
  { icon: "/social/instagram.svg", href: "https://www.instagram.com/hatctx/", label: "Instagram" },
  { icon: "/social/linkedin.svg", href: "https://www.linkedin.com/company/hatctx", label: "LinkedIn" },
  { icon: "/social/youtube.svg", href: "https://www.youtube.com/@hatctx", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative bg-primary text-white overflow-hidden">
      {/* Top gradient accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-[8%] w-64 h-64 rounded-full border border-white/[0.02]" />
        <div className="absolute bottom-10 left-[5%] w-40 h-40 rounded-full border border-accent/[0.04]" />
        <div className="absolute -top-20 right-0 w-[300px] h-[300px] rounded-full bg-accent/[0.03] blur-[80px]" />
      </div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-8">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm text-white/90 mb-3">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href + link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/60 hover:text-accent-light transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 hover:text-accent-light transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact + Social Row */}
        <div className="mt-12 pt-8 border-t border-white/10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-white/90">Contact</h3>
            <div className="text-sm text-white/60 space-y-1">
              <p>502 East Highland Mall Boulevard</p>
              <p>Suite 106-B, Austin, TX 78752</p>
              <p>
                <a href="tel:5128548245" className="hover:text-accent-light transition-colors">
                  (512) 854-8245
                </a>
              </p>
              <p>
                <a href="mailto:help@hatctx.com" className="hover:text-accent-light transition-colors">
                  help@hatctx.com
                </a>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-white/90">Hours</h3>
            <div className="text-sm text-white/60 space-y-1">
              <p>Monday – Thursday</p>
              <p>8:00 AM – 12:00 PM</p>
              <p>1:00 PM – 4:00 PM</p>
              <p className="mt-2">Friday</p>
              <p>8:00 AM – 12:00 PM</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-white/90">Follow Us</h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent/30 flex items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_12px_rgba(8,145,178,0.3)]"
                  aria-label={social.label}
                >
                  <Image
                    src={social.icon}
                    alt={social.label}
                    width={18}
                    height={18}
                    className="brightness-0 invert opacity-70"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06] bg-primary-dark/50 backdrop-blur-sm relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="/images/hatc-footer-logo.svg"
              alt="HATC"
              width={40}
              height={40}
              className="h-8 w-auto brightness-0 invert opacity-70"
            />
            <div className="flex items-center gap-2">
              <Image
                src="/icons/equalhousing-icon.svg"
                alt="Equal Housing Opportunity"
                width={20}
                height={20}
                className="brightness-0 invert opacity-70"
              />
              <Image
                src="/icons/wheelchair.svg"
                alt="Accessible"
                width={20}
                height={20}
                className="brightness-0 invert opacity-70"
              />
            </div>
          </div>
          <p className="text-xs text-white/40 text-center sm:text-right">
            © {new Date().getFullYear()} Housing Authority of Travis County. All rights reserved. Equal Housing Opportunity Provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
