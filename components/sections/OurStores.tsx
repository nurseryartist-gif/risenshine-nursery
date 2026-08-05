// "use client";

// import { useState } from "react";

// const stores = [
//   {
//     id: 1,
//     name: "Kunjirwadi",
//     subtitle: "Pune-Solapur Highway",
//     tag: "Main Nursery",
//     address:
//       "Solapur - Pune Hwy, opposite HP Petrol Pump, Kunjirwadi, Maharashtra 412201",
//     phones: [
//       { label: "+91-7796697087", link: "tel:+917796697087" },
//       { label: "+91-9767893555", link: "tel:+919767893555" },
//     ],
//     emails: [
//       {
//         label: "internationalmarketing@risenshine.in",
//         link: "mailto:internationalmarketing@risenshine.in",
//       },
//       {
//         label: "nurserysales@risenshine.in",
//         link: "mailto:nurserysales@risenshine.in",
//       },
//     ],
//     hours: "Mon – Sun: 8:00 AM – 7:00 PM",
//     mapUrl:
//       "https://www.google.com/maps/place/Rise+N+Shine+Nursery+LLP/@18.4882594,74.0619227,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2e7f4350807db:0xbe89fcfa6a2ace66!8m2!3d18.4882594!4d74.0619227!16s%2Fg%2F11z5x0h2yy?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D",
//     image: "/images/Kunjirwadi-1.webp",
//     features: ["Landscape Service", "Vertical Gardens", "Plant Nursery"],
//   },
//   {
//     id: 2,
//     name: "Koregaon Park",
//     subtitle: "Botanical Boutique",
//     tag: "City Boutique",
//     address:
//       "Lane No. 5, Next to Malaka Spice Hotel, Koregaon Park – 411001, Pune, Maharashtra, India",
//     phones: [
//       { label: "+91-7796697087", link: "tel:+917796697087" },
//       { label: "+91-9767893555", link: "tel:+919767893555" },
//     ],
//     emails: [
//       {
//         label: "risenshinebotanicalboutique@gmail.com",
//         link: "mailto:risenshinebotanicalboutique@gmail.com",
//       },
//     ],
//     hours: "Mon – Sun: 8:00 AM – 6:00 PM",
//     mapUrl: "https://maps.app.goo.gl/zpbkXQkzjSRskdDj7",
//     image: "/images/Koregao-Park-1.webp",
//     features: ["Rare Plants", "Planters & Pots", "Indoor Styling"],
//   },
// ];

// export default function OurStores() {
//   const [hovered, setHovered] = useState<number | null>(null);

//   return (
//     <section
//       className="relative py-10 overflow-hidden"
//       id="our-stores-section"
//     >
//       <div className="max-w-6xl mx-auto px-6">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <div className="font-semibold uppercase tracking-[2.5px] mb-3 md:mb-4 text-[#8fbe3c] text-[13px] sm:text-[14px] md:text-[15px] flex items-center justify-center gap-3">
//             <span className="w-8 h-px bg-[#8fbe3c]/50"></span>
//             Find Us Near You
//             <span className="w-8 h-px bg-[#8fbe3c]/50"></span>
//           </div>

//           <h2 className="font-['Playfair_Display'] font-bold text-[#203a20] leading-tight text-3xl sm:text-4xl md:text-[44px] mb-4">
//             Our Stores
//           </h2>

//           <p className="text-[#5a6b5a] max-w-md mx-auto text-sm sm:text-base">
//             Two unique spaces where nature meets design — visit us to explore
//             our collection of rare, beautiful plants.
//           </p>
//         </div>

//         {/* Side-by-side image cards */}
//         <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[540px]">
//           {stores.map((store) => {
//             const isHovered = hovered === store.id;

//             return (
//               <div
//                 key={store.id}
//                 className="relative overflow-hidden rounded-2xl cursor-pointer flex-1 min-w-0 shadow-lg min-h-[420px] h-auto md:h-full"
//                 onMouseEnter={() => setHovered(store.id)}
//                 onMouseLeave={() => setHovered(null)}
//                 onClick={() =>
//                   setHovered(hovered === store.id ? null : store.id)
//                 }
//               >
//                 {/* Background image */}
//                 <img
//                   src={store.image}
//                   alt={store.name}
//                   className={`absolute inset-0 w-full h-full object-cover block transition-transform duration-[600ms] ease-in-out ${
//                     isHovered ? "scale-[1.04]" : "scale-100"
//                   }`}
//                 />

//                 {/* Tag badge */}
//                 <span className="absolute top-4 left-4 z-10 bg-white/90 text-[#8fbe3c] text-[12px] px-3 py-1 rounded-full font-semibold">
//                   {store.tag}
//                 </span>

//                 {/* Number watermark */}
//                 <span className="absolute top-4 right-5 text-white/20 text-5xl font-['Playfair_Display'] z-10">
//                   0{store.id}
//                 </span>

//                 {/* Overlay */}
//                 <div
//                   className={`relative md:absolute inset-0 z-10 flex flex-col justify-end p-7 pt-32 md:pt-7 transition-all duration-[400ms] ease-in-out ${
//                     isHovered
//                       ? "bg-gradient-to-t from-[rgba(20,40,20,0.97)] via-[rgba(20,40,20,0.85)] to-[rgba(0,0,0,0.4)]"
//                       : ""
//                   }`}
//                 >
//                   {/* Name bar — always visible */}
//                   <div
//                     className={`transition-transform duration-[400ms] ease-in-out ${
//                       isHovered ? "translate-y-0" : "translate-y-2"
//                     }`}
//                   >
//                     <h3 className="font-['Inter'] font-bold text-white text-2xl sm:text-3xl leading-tight">
//                       {store.name}
//                     </h3>

//                     <p className="text-[12px] uppercase tracking-wider text-white/60 mt-1">
//                       {store.subtitle}
//                     </p>

//                     <div className="w-8 h-[1.5px] bg-[#8fbe3c] mt-3" />
//                   </div>

//                   {/* Details — revealed on hover */}
//                   <div
//                     className={`overflow-hidden transition-all duration-500 ease-in-out mt-4 ${
//                       isHovered
//                         ? "max-h-[500px] opacity-100"
//                         : "max-h-0 opacity-0"
//                     }`}
//                   >
//                     <div className="space-y-2 text-[13px] text-white/80">
//                       <p>
//                         <span className="text-white font-semibold">
//                           Address:{" "}
//                         </span>
//                         {store.address}
//                       </p>

//                       {store.phones.map((p, i) => (
//                         <p key={i}>
//                           <span className="text-white font-semibold">
//                             Phone:{" "}
//                           </span>

//                           <a
//                             href={p.link}
//                             className="text-[#8fbe3c] brightness-125 hover:underline"
//                           >
//                             {p.label}
//                           </a>
//                         </p>
//                       ))}

//                       {store.emails.map((e, i) => (
//                         <p key={i}>
//                           <span className="text-white font-semibold">
//                             Email:{" "}
//                           </span>

//                           <a
//                             href={e.link}
//                             className="text-[#8fbe3c] brightness-125 hover:underline break-all"
//                           >
//                             {e.label}
//                           </a>
//                         </p>
//                       ))}

//                       <p>
//                         <span className="text-white font-semibold">
//                           Hours:{" "}
//                         </span>
//                         {store.hours}
//                       </p>
//                     </div>

//                     {/* Feature tags */}
//                     <div className="flex flex-wrap gap-2 mt-4">
//                       {store.features.map((f) => (
//                         <span
//                           key={f}
//                           className="text-[11px] px-2.5 py-1 border border-[#8fbe3c]/60 rounded-full text-white/70"
//                         >
//                           {f}
//                         </span>
//                       ))}
//                     </div>

//                     {/* Buttons */}
//                     <div className="flex gap-3 mt-5 flex-wrap">
//                       <a
//                         href={store.mapUrl}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="inline-flex items-center gap-2 rounded-lg font-bold text-white bg-[#8fbe3c] px-4 py-2.5 text-[13px] hover:brightness-90 transition-all"
//                       >
//                         Get Directions
//                       </a>

//                       <a
//                         href={store.phones[0].link}
//                         className="inline-flex items-center gap-2 rounded-lg font-bold border border-white/40 text-white px-4 py-2.5 text-[13px] hover:bg-white/10 transition-colors"
//                       >
//                         Call Now
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-3 gap-px bg-[#e8eed8] rounded-xl overflow-hidden mt-12">
//           <div className="bg-white text-center py-6">
//             <div className="font-['Playfair_Display'] font-bold text-3xl text-[#8fbe3c]">
//               2
//             </div>

//             <div className="text-[12px] text-[#8a9e8a] uppercase tracking-wide">
//               Locations
//             </div>
//           </div>

//           <div className="bg-white text-center py-6">
//             <div className="font-['Playfair_Display'] font-bold text-3xl text-[#8fbe3c]">
//               150+
//             </div>

//             <div className="text-[12px] text-[#8a9e8a] uppercase tracking-wide">
//               Plant Varieties
//             </div>
//           </div>

//           <div className="bg-white text-center py-6">
//             <div className="font-['Playfair_Display'] font-bold text-3xl text-[#8fbe3c]">
//               20+
//             </div>

//             <div className="text-[12px] text-[#8a9e8a] uppercase tracking-wide">
//               Years Experience
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import { useState } from "react";

const stores = [
  {
    id: 1,
    name: "Kunjirwadi",
    subtitle: "Pune-Solapur Highway",
    tag: "Main Nursery",
    address:
      "Solapur - Pune Hwy, opposite HP Petrol Pump, Kunjirwadi, Maharashtra 412201",
    phones: [
      { label: "+91-7796697087", link: "tel:+917796697087" },
      { label: "+91-9767893555", link: "tel:+919767893555" },
    ],
    emails: [
      {
        label: "internationalmarketing@risenshine.in",
        link: "mailto:internationalmarketing@risenshine.in",
      },
      {
        label: "nurserysales@risenshine.in",
        link: "mailto:nurserysales@risenshine.in",
      },
    ],
    hours: "Mon – Sun: 8:00 AM – 7:00 PM",
    mapUrl:
      "https://www.google.com/maps/place/Rise+N+Shine+Nursery+LLP/@18.4882594,74.0619227,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc2e7f4350807db:0xbe89fcfa6a2ace66!8m2!3d18.4882594!4d74.0619227!16s%2Fg%2F11z5x0h2yy?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D",
    image: "/images/Kunjirwadi-1.webp",
    features: ["Landscape Service", "Vertical Gardens", "Plant Nursery"],
  },
  {
    id: 2,
    name: "Koregaon Park",
    subtitle: "Botanical Boutique",
    tag: "City Boutique",
    address:
      "Lane No. 5, Next to Malaka Spice Hotel, Koregaon Park – 411001, Pune, Maharashtra, India",
    phones: [
      { label: "+91-7796697087", link: "tel:+917796697087" },
      { label: "+91-9767893555", link: "tel:+919767893555" },
    ],
    emails: [
      {
        label: "risenshinebotanicalboutique@gmail.com",
        link: "mailto:risenshinebotanicalboutique@gmail.com",
      },
    ],
    hours: "Mon – Sun: 8:00 AM – 6:00 PM",
    mapUrl: "https://maps.app.goo.gl/zpbkXQkzjSRskdDj7",
    image: "/images/Koregao-Park-1.webp",
    features: ["Rare Plants", "Planters & Pots", "Indoor Styling"],
  },
];

export default function OurStores() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      className="relative py-10 overflow-hidden"
      id="our-stores-section"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-semibold uppercase tracking-[2.5px] mb-3 md:mb-4 text-[#8fbe3c] text-[13px] sm:text-[14px] md:text-[15px] flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#8fbe3c]/50"></span>
            Find Us Near You
            <span className="w-8 h-px bg-[#8fbe3c]/50"></span>
          </div>

          <h2 className="font-bold text-[#203a20] leading-tight text-3xl sm:text-4xl md:text-[44px] mb-4">
            Our Stores
          </h2>

          <p className="text-[#5a6b5a] max-w-md mx-auto text-sm sm:text-base">
            Two unique spaces where nature meets design — visit us to explore
            our collection of rare, beautiful plants.
          </p>
        </div>

        {/* Side-by-side image cards */}
        <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[540px]">
          {stores.map((store) => {
            const isHovered = hovered === store.id;

            return (
              <div
                key={store.id}
                className="relative overflow-hidden rounded-2xl cursor-pointer flex-1 min-w-0 shadow-lg min-h-[420px] h-auto md:h-full"
                onMouseEnter={() => setHovered(store.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() =>
                  setHovered(hovered === store.id ? null : store.id)
                }
              >
                {/* Background image */}
                <img
                  src={store.image}
                  alt={store.name}
                  className={`absolute inset-0 w-full h-full object-cover block transition-transform duration-[600ms] ease-in-out ${
                    isHovered ? "scale-[1.04]" : "scale-100"
                  }`}
                />

                {/* Tag badge */}
                <span className="absolute top-4 left-4 z-10 bg-white/90 text-[#8fbe3c] text-[12px] px-3 py-1 rounded-full font-semibold">
                  {store.tag}
                </span>

                {/* Number watermark */}
                <span className="absolute top-4 right-5 text-white/20 text-5xl font-['Playfair_Display'] z-10">
                  0{store.id}
                </span>

                {/* Overlay */}
                <div
                  className={`absolute inset-0 z-10 flex flex-col justify-end p-7 transition-all duration-[400ms] ease-in-out ${
                    isHovered
                      ? "bg-gradient-to-t from-[rgba(20,40,20,0.97)] via-[rgba(20,40,20,0.85)] to-[rgba(0,0,0,0.4)]"
                      : ""
                  }`}
                >
                  {/* Name bar — always visible */}
                  <div
                    className={`transition-transform duration-[400ms] ease-in-out ${
                      isHovered ? "translate-y-0" : "translate-y-2"
                    }`}
                  >
                    <h3 className=" font-bold text-white text-2xl sm:text-3xl leading-tight">
                      {store.name}
                    </h3>

                    <p className="text-[12px] uppercase tracking-wider text-white/60 mt-1">
                      {store.subtitle}
                    </p>

                    <div className="w-8 h-[1.5px] bg-[#8fbe3c] mt-3" />
                  </div>

                  {/* Details — revealed on hover */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out mt-4 ${
                      isHovered
                        ? "max-h-[500px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="space-y-2 text-[13px] text-white/80">
                      <p>
                        <span className="text-white font-semibold">
                          Address:{" "}
                        </span>
                        {store.address}
                      </p>

                      {store.phones.map((p, i) => (
                        <p key={i}>
                          <span className="text-white font-semibold">
                            Phone:{" "}
                          </span>

                          <a
                            href={p.link}
                            className="text-[#8fbe3c] brightness-125 hover:underline"
                          >
                            {p.label}
                          </a>
                        </p>
                      ))}

                      {store.emails.map((e, i) => (
                        <p key={i}>
                          <span className="text-white font-semibold">
                            Email:{" "}
                          </span>

                          <a
                            href={e.link}
                            className="text-[#8fbe3c] brightness-125 hover:underline break-all"
                          >
                            {e.label}
                          </a>
                        </p>
                      ))}

                      <p>
                        <span className="text-white font-semibold">
                          Hours:{" "}
                        </span>
                        {store.hours}
                      </p>
                    </div>

                    {/* Feature tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {store.features.map((f) => (
                        <span
                          key={f}
                          className="text-[11px] px-2.5 py-1 border border-[#8fbe3c]/60 rounded-full text-white/70"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 mt-5 flex-wrap">
                      <a
                        href={store.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg font-bold text-white bg-[#8fbe3c] px-4 py-2.5 text-[13px] hover:brightness-90 transition-all"
                      >
                        Get Directions
                      </a>

                      <a
                        href={store.phones[0].link}
                        className="inline-flex items-center gap-2 rounded-lg font-bold border border-white/40 text-white px-4 py-2.5 text-[13px] hover:bg-white/10 transition-colors"
                      >
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-px bg-[#e8eed8] rounded-xl overflow-hidden mt-12">
          <div className="bg-white text-center py-6">
            <div className=" font-bold text-3xl text-[#8fbe3c]">
              2
            </div>

            <div className="text-[12px] text-[#8a9e8a] uppercase tracking-wide">
              Locations
            </div>
          </div>

          <div className="bg-white text-center py-6">
            <div className=" font-bold text-3xl text-[#8fbe3c]">
              150+
            </div>

            <div className="text-[12px] text-[#8a9e8a] uppercase tracking-wide">
              Plant Varieties
            </div>
          </div>

          <div className="bg-white text-center py-6">
            <div className=" font-bold text-3xl text-[#8fbe3c]">
              20+
            </div>

            <div className="text-[12px] text-[#8a9e8a] uppercase tracking-wide">
              Years Experience
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}