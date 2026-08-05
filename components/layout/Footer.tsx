// "use client";

// import Link from "next/link";
// import { Leaf, Mail, Phone, MapPin } from "lucide-react";
// import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

// const footerLinks = {
//   services: [
//     { label: "Lawn Mowing", href: "/services/lawn-mowing" },
//     { label: "Tree Trimming", href: "/services/tree-trimming" },
//     { label: "Garden Design", href: "/services/garden-design" },
//     { label: "Plant Nursery", href: "/services/nursery" },
//     { label: "Irrigation", href: "/services/irrigation" },
//   ],
//   company: [
//     { label: "About Us", href: "/about" },
//     { label: "Our Team", href: "/team" },
//     { label: "Projects", href: "/projects" },
//     { label: "Blog", href: "/blog" },
//     { label: "Contact", href: "/contact" },
//   ],
//   gallery: [
//     "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=100&h=100&fit=crop",
//     "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=100&h=100&fit=crop",
//     "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop",
//     "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=100&h=100&fit=crop",
//     "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=100&h=100&fit=crop",
//     "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=100&h=100&fit=crop",
//   ],
// };

// export default function Footer() {
//   return (
//     <footer style={{ background: "var(--color-dark)", color: "white" }}>
//       {/* Newsletter */}
//       <div style={{ background: "var(--color-primary)" }} className="py-10">
//         <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
//           <div>
//             <p className="text-sm font-semibold tracking-widest uppercase mb-1" style={{ color: "var(--color-accent)" }}>Stay Updated</p>
//             <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
//               Subscribe for exclusive offers,<br className="hidden md:block" /> gardening tips &amp; updates.
//             </h3>
//           </div>
//           <form className="flex w-full md:w-auto gap-3" onSubmit={(e) => e.preventDefault()}>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="flex-1 md:w-72 px-5 py-3 rounded-full text-white placeholder-white/50 text-sm focus:outline-none"
//               style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
//             />
//             <button type="submit" className="btn-primary whitespace-nowrap" style={{ background: "white", color: "var(--color-primary)" }}>
//               Subscribe
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* Main */}
//       <div className="container-custom py-16">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {/* Brand */}
//           <div>
//             <Link href="/" className="flex items-center gap-2 mb-5">
//               <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "var(--color-primary)" }}>
//                 <Leaf className="w-5 h-5 text-white" />
//               </div>
//               <span className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>Gardena</span>
//             </Link>
//             <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
//               Professional plant care and landscaping services. Bringing beauty to your outdoor spaces since 1968.
//             </p>
//             <div className="space-y-3">
//               <a href="tel:+15550001234" className="flex items-center gap-3 text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.7)" }}>
//                 <Phone className="w-4 h-4" style={{ color: "var(--color-accent)" }} /> +1 (555) 000-1234
//               </a>
//               <a href="mailto:hello@gardena.com" className="flex items-center gap-3 text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.7)" }}>
//                 <Mail className="w-4 h-4" style={{ color: "var(--color-accent)" }} /> hello@gardena.com
//               </a>
//               <p className="flex items-start gap-3 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
//                 <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--color-accent)" }} /> 42 Green Lane, Garden City, NY 10001
//               </p>
//             </div>
//           </div>

//           {/* Services */}
//           <div>
//             <h4 className="font-semibold text-white mb-5">Services</h4>
//             <ul className="space-y-3">
//               {footerLinks.services.map((link) => (
//                 <li key={link.label}>
//                   <Link href={link.href} className="text-sm transition-colors hover:text-white flex items-center gap-2" style={{ color: "rgba(255,255,255,0.6)" }}>
//                     <span className="w-1 h-1 rounded-full" style={{ background: "var(--color-accent)" }} />
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Company */}
//           <div>
//             <h4 className="font-semibold text-white mb-5">Company</h4>
//             <ul className="space-y-3">
//               {footerLinks.company.map((link) => (
//                 <li key={link.label}>
//                   <Link href={link.href} className="text-sm transition-colors hover:text-white flex items-center gap-2" style={{ color: "rgba(255,255,255,0.6)" }}>
//                     <span className="w-1 h-1 rounded-full" style={{ background: "var(--color-accent)" }} />
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Gallery */}
//           <div>
//             <h4 className="font-semibold text-white mb-5">Gallery</h4>
//             <div className="grid grid-cols-3 gap-2">
//               {footerLinks.gallery.map((src, i) => (
//                 <div key={i} className="aspect-square rounded-lg overflow-hidden group">
//                   <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Bottom */}
//         <div className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
//           <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>© {new Date().getFullYear()} Gardena. All rights reserved.</p>
//           <div className="flex items-center gap-4">
//             {[FaFacebook, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
//               <a key={i} href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-green-700" style={{ background: "rgba(255,255,255,0.1)" }}>
//                 <Icon className="w-4 h-4 text-white" />
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaYoutube, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Repeat } from "lucide-react";

const navigationLinks = [
  { label: "About", href: "/about" },
  { label: "Product", href: "/products" },
  { label: "Exhibitions", href: "/exhibitions" },
];

const galleryImages = [
  "/images/products/indoor/aglaonema-lady-valentine.jpg",
  "/images/products/indoor/hydrangea1.jpg",
  "/images/products/indoor/kalanchoe-01.jpg",
  "/images/products/indoor/lucky-bamboo1.jpg",
  "/images/products/indoor/mandevilla-pink.jpg",
  "/images/products/indoor/poinsettia.jpg",
];

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/people/Rise-N-Shine-Nursery-LLP/61583059074186/",
    label: "Facebook",
  },
  { icon: FaYoutube, href: "https://www.youtube.com/@RISENSHINENurseryLLP", label: "YouTube" },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/rns_plant_nursery/",
    label: "Instagram",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/rise-n-shine-nursery-5ab6393b9/",
    label: "LinkedIn",
  },
];

/* ── Inline SVG Icons ─────────────────────────────────────────── */
function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.7A2 2 0 012 .92h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="white" strokeWidth="2" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

/* ── Reusable sub-components ──────────────────────────────────── */
function ContactItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-green-700/30 bg-green-900/30 text-green-400 rounded-full">
        {icon}
      </div>
      <div className="pt-2 text-md leading-relaxed text-white">
        {children}
      </div>
    </div>
  );
}

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-7 flex items-center gap-2 border-b border-white/10 pb-3 text-xl font-light tracking-wide text-white font-semibold">
      {/* <span className="block h-1.5 w-1.5 shrink-0 rounded-full bg-[#EEFF69]" /> */}
      {children}
    </h4>
  );
}

/* ── Main Footer ──────────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden  py-8"
      style={{ backgroundImage: "url('/images/footer-bg-2.png')", backgroundRepeat: "no-repeat", backgroundSize: "cover" }}
    >
      {/* Glow — top left */}
      {/* <div className="pointer-events-none absolute -left-24 -top-36 h-[500px] w-[500px] rounded-full bg-green-500/10 blur-3xl" /> */}

      {/* Glow — bottom right */}
      {/* <div className="pointer-events-none absolute -bottom-20 -right-20 h-[400px] w-[400px] rounded-full bg-[#EEFF69]/5 blur-3xl" /> */}

      {/* Grid overlay */}
      {/* <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      /> */}

      {/* ── Ivy / Vine shape — right side (matches screenshot) ── */}
      <div className="pointer-events-none absolute right-0 top-2 z-10 hidden h-full xl:block">
        <Image
          src="/images/shape-4.png"
          alt=""
          width={160}
          height={700}
          className="h-full w-auto object-top object-cover"
          aria-hidden="true"
          priority
        />
      </div>

      {/* ── Main Content ── */}
      {/* pr-44 on xl pushes content away from the vine image on the right */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 sm:px-10 xl:pr-20">

        {/* 4-column grid */}
        <div className="grid grid-cols-1 gap-1 md:grid-cols-2 xl:grid-cols-[1.6fr_1fr_1fr_1.3fr]">

          {/* Col 1 — Brand & Contact */}
          <div className="xl:border-r xl:border-white/[0.07] xl:pr-10">
            <Link
              href="/"
              className="mb-7 inline-flex items-center justify-center rounded-xl bg-white p-2.5"
            >
              <Image
                src="/images/logo-1.webp"
                alt="Rise & Shine Nursery"
                width={150}
                height={40}
                className=" object-contain"
                priority
              />
            </Link>

            <ContactItem icon={<PhoneIcon />}>
              <span className="text-white">
                <a href="tel:+91-9075006010" className="transition-colors hover:text-[#EEFF69]">+91-9767893555</a>
                {" / "}
                <a href="tel:+91-7796694905" className="transition-colors hover:text-[#EEFF69]">+91-7796697087</a>
              </span>
            </ContactItem>

            <ContactItem icon={<MapPinIcon />}>
              Pune-Solapur Highway, Kunjirwadi, Pune – 412201
            </ContactItem>

            <ContactItem icon={<MailIcon />}>
              <a
                href="mailto:nurserysales@risenshine.in"
                className="text-white transition-colors hover:text-[#EEFF69]"
              >
                nurserysales@risenshine.in
              </a>
            </ContactItem>
            <ContactItem icon={<MailIcon />}>
              <a
                href="mailto:internationalmarketing@risenshine.in"
                className="text-white transition-colors hover:text-[#EEFF69]"
              >
                internationalmarketing@risenshine.in
              </a>
            </ContactItem>
          </div>

          {/* Col 2 — Navigation */}
          <div className="xl:border-r xl:border-white/[0.07] xl:px-10">
            <ColHeading>Links</ColHeading>
            <ul className="m-0 list-none space-y-4 p-0">
              {navigationLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group flex items-center gap-3 text-md text-white transition-all duration-200 hover:pl-1 hover:text-[#EEFF69]"
                  >
                    <span className="block h-px w-4 shrink-0 bg-[#EEFF69]/40 transition-all duration-300 group-hover:w-6 group-hover:bg-[#EEFF69]" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — QR Code */}
          <div className="xl:border-r xl:border-white/[0.07] xl:px-8">
            <ColHeading>Scan for Info</ColHeading>
            <div className="inline-flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="rounded-lg bg-white p-2">
                <Image
                  src="/images/qr-code.webp"
                  alt="Scan for more information"
                  width={100}
                  height={100}
                  className="block rounded"
                />
              </div>
              <p className="text-center text-[10px] uppercase tracking-[0.08em] text-white/35">
                Scan for more information
              </p>
            </div>
          </div>

          <div className="xl:pl-10">
            <ColHeading>Gallery</ColHeading>

            <div className="grid grid-cols-3 gap-1.5">
              {galleryImages.map((src, i) => (
                <img
  key={i}
  src={src}
  alt={`Gallery ${i + 1}`}
  className="block aspect-square w-full overflow-hidden rounded-[10px] object-cover bg-white p-1"
/>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="relative z-10 mt-14 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 sm:flex-row sm:px-10 xl:pr-44">
          <p className="text-sm text-white">
            ©{new Date().getFullYear()},{" "}
            <span className="text-white">Copyright ©2026   All Rights Reserved | By Software Development Cell, Dr. D. Y. Patil Vidyapeeth, Pimpri, Pune</span> 
          </p>

          <div className="flex items-center gap-2 rounded-full">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex h-[34px] w-[34px] items-center justify-center border rounded-full border-white/10 bg-white/[0.06] text-sm text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EEFF69]/35 hover:bg-[#EEFF69]/10 hover:text-[#EEFF69]"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}