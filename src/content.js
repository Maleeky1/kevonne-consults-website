export const navigation = [
  { label: "HOME", path: "/" },
  { label: "ABOUT US", path: "/about" },
  { label: "OUR SOLUTIONS", path: "/solutions" },
  { label: "ENROLLMENT CENTERS ▾", path: "/local", children: [
    { label: "Local Centers", path: "/local" },
    { label: "Diaspora Centers", path: "/diaspora" },
  ] },
];

export const home = {
  slides: [
    { title: "Welcome To Kevonne Consults Limited", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2400&q=88", action: "Contact Us", path: "/contact" },
    { title: "NIN Verification", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=2400&q=88", action: "Verify NIN", path: "#" },
  ],
  overviewTitle: "WHO WE ARE",
  overview: "Kevonne Consults Limited (KCL) is a trusted provider of end-to-end identity management, enterprise technology, and legal-tech solutions. With over 45 years of combined expertise, we deliver secure, innovative, and scalable systems from digital identity and biometrics to project management, forensic analysis, and legal IT services. In partnership with global technology leaders, we help organizations achieve efficiency, compliance, and sustainable growth through tailored solutions, training, and advisory support.",
  faqTitle: "Frequently Asked Questions(FAQ)",
  faq: [
    { question: "What services does Kevonne Consults Limited offer?", answer: "We offer identity management, legal-tech, and enterprise technology solutions." },
    { question: "What is the National Identification Number (NIN)?", answer: "The National Identification Number-NIN (pronounced as “Neen”) is a unique number issued by NIMC to a successful enrolled individual. This number is randomly generated and it is issued for life." },
    { question: "Who should register and get a NIN?", answer: "All Nigerian citizens and legal residents are eligible to enroll for the National Identification Number (NIN)." },
    { question: "What is the NIN used for?", answer: "The NIN is used to tie all records about an individual into the National Identity Database and it is also used as a valid means of establishing or verifying individual identity." },
    { question: "How can I get my NIN?", answer: "Applicants can book an appointment or walk into any of our listed registration centers either in Nigeria or abroad." },
    { question: "How can I  retrieve my NIN slip when misplaced or lost?", answer: "Pay the applicable fee at your nearest ERC and request for a NIN slip print." },
    { question: "What documents do I need?", answer: "You’ll need your Nigerian Passport, and if applicable, birth, marriage, and divorce certificates, along with your BVN if you have one. If you don’t have a Nigerian Passport, you’ll need your parent’s Nigerian Passport to prove your Nigerian descent." },
    { question: "Will the NIN be tied to personal bank accounts?", answer: "The NIN is being harmonized with BVN (biometric verification number) for Nigeria banks account but it is not harmonized to other non-Nigeria bank accounts" },
    { question: "Can I display my NIN along with my contact details on cards or social media?", answer: "No. The NIN is your unique identification number to be protected like your ATM/Debit/Credit card number or PIN. It is neither a receipt number nor a certificate number." },
  ],
};

export const about = {
  title: "about us",
  image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=2200&q=88",
  paragraphs: [
    "At Kevonne Consults Limited (KCL), we specialize in delivering end-to-end identity management and enterprise technology solutions that empower organizations to operate securely, efficiently, and with confidence.",
    "With a combined 45+ years of hands-on expertise in research, policy, project management, and technology deployment, our team has built a reputation for providing cutting-edge solutions tailored to client needs.",
    "From digital identity systems to legal-tech innovation, we are committed to delivering value, integrity, and sustainable impact.",
  ],
  missionTitle: "Our Mission",
  mission: "To provide innovative identity management, legal technology, and enterprise solutions that enhance security, efficiency, and growth for our clients.",
  visionTitle: "Our Vision",
  vision: "To be a trusted global leader in identity management and enterprise consulting, known for excellence, innovation, and measurable results.",
  valuesTitle: "Our Core Values",
  values: [
    { name: "Integrity", description: "We build trust through transparency and accountability." },
    { name: "Excellence", description: "We deliver world-class solutions with measurable impact." },
    { name: "Innovation", description: "We embrace emerging technologies to solve modern challenges." },
    { name: "Collaboration", description: "We partner with clients and global leaders to drive success." },
    { name: "Impact", description: "We measure success by the transformation we create." },
  ],
  whatTitle: "What We Do",
  serviceGroups: [
    { title: "Identity Management & Technology", items: [
      "Digital identity management systems",
      "Smart card technology & token-based enterprise solutions",
      "Mobile applications development",
      "End-to-end service-oriented technology infrastructure",
    ] },
    { title: "Consulting & Advisory", items: [
      "Project and procurement management",
      "Research, legal, and financial consulting",
      "Forensic analysis with strong legal bias",
    ] },
    { title: "Training & Capacity Building", items: [
      "Professional certifications",
      "Tailored workshops and skills development programs",
    ] },
    { title: "Legal Technology (via Kevon & Partners)", items: [
      "Legal IT solutions and training",
      "Legal documentation & artificial intelligence",
      "Digital evidence, e-discovery, and cyber forensics",
    ] },
  ],
  partnershipsTitle: "Our Partnerships",
  partnerships: [
    "KCL maintains strong collaborations with global leaders in biometrics and original equipment manufacturers (OEMs), while also leveraging local innovations to deliver high-quality, scalable, and cost-effective solutions.",
    "At Kevonne Consults, we don’t just deliver services, we build long-term partnerships with clients to ensure their evolving needs are met with precision, innovation, and measurable results.",
  ],
};

export const solutions = {
  image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=2200&q=88",
  title: "WHAT WE DO",
  paragraphs: [
    "At Kevonne Consults Limited (KCL), we deliver best-in-class identity management solutions in partnership with global technology leaders. Our expertise spans mobile and fixed-format data capture, covering both biometric and demographic enrollment activities.",
    "Currently, we play a key role in the unique identification scheme in Nigeria, supporting the lawful enrollment of citizens and legal residents while enabling a seamless interface for identity verification across multiple platforms.",
    "Our solutions are FBI-certified, secure, and fully compliant with international standards, ensuring accuracy, reliability, and trust. Backed by strong partnerships, we also provide comprehensive support and maintenance services, guaranteeing long-term efficiency and sustainability for every deployment.",
  ],
  servicesTitle: "OUR SERVICES",
  services: ["NIN Enrollment", "Consultancy Service", "Web-Based Technology"],
};

export const localCenters = [
  { agentLabel: "Agent Name:", agent: "Marvelous Eyinmosan", agentSpace: true, addressLabel: "Address:", address: "No 1, Abuja Quarters Shopping Mall, Chief Felix Omi Imoisili Avenue, Ugbor GRA Benin City,Akoko-Edo, Edo Nigeria", addressSpace: true, phoneLabel: "Phone:", phone: "07040917198", phoneSpace: true },
  { agentLabel: "Agent Name:", agent: "Myima Charity", agentSpace: false, addressLabel: "Address:", address: "Apartment 4, Block A No 1, Kumasi Crescent, Off Aminu Kano Crescent, Wuse 2, Abuja", addressSpace: true, phoneLabel: "Phone:", phone: "09027136710", phoneSpace: true },
  { agentLabel: "Agent Name:", agent: "Adenihun Martha Ogundayo", agentSpace: true, addressLabel: "Address:", address: "Behind Saki stadium, irewole area, saki west Oyo State.", addressSpace: true, phoneLabel: "Phone:", phone: "08059237614", phoneSpace: true },
  ...Array.from({ length: 9 }, () => ({ agentLabel: "Agent:", agent: "", agentSpace: true, addressLabel: "Address:", address: "", phoneLabel: "Phone:", phone: "" })),
];

export const diasporaCenters = [
  { agentLabel: "Agent Name:", agent: "Daniel Udeh", agentSpace: true, addressLabel: "Address:", address: "2073, Jean Paul II Boulevard, Former Airburkin, Lome, Centre, Togo", addressSpace: true, phoneLabel: "Phone:", phone: "+22892600525", phoneSpace: true },
  { agentLabel: "Agent Name:", agent: "Simon Seun Oladipupor", agentSpace: true, addressLabel: "Address:", address: "Limam Fongo Street, Cinkasse Togo (Northern Togo), Savanes, Togo", addressSpace: true, emailLabel: "Email:", email: "Simonola54@gmail.com", emailSpace: true },
  { agentLabel: "Agent Name:", agent: "Olagboye Shakiratu", agentSpace: true, addressLabel: "Address:", address: "Quarter Back, Gbonvie Tokion, Maritime, Togo", addressSpace: true, phoneLabel: "Phone:", phone: "+22898930741 | +22890560798", phoneSpace: true },
  { agentLabel: "Agent:", agent: "Adegbola-Oni Gabriel", agentSpace: true, addressLabel: "Address:", address: "8218, Paddington Place Drive, 7703 Houston Texas, United States", addressSpace: true, phoneLabel: "Phone:", phone: "+12814259123", phoneSpace: true, emailLabel: "Email:", email: "hopeincorperation@gmail.com", emailHref: " mailto: hopeincorperation@gmail.com", emailSpace: true },
  { agentLabel: "Agent:", agent: "Babatunde Odunsi", agentSpace: true, addressLabel: "Address:", address: "Upwell Finance LLC, 805 Travers St. Union, NJ 07083, New Jersey, United States", addressSpace: false, phoneLabel: "Phone:", phone: "+19083738671", phoneSpace: false, emailLabel: "Email:", email: "support@upwellfinance.com", emailHref: " mailto: support@upwellfinance.com", emailSpace: true, appointmentLabel: "Appointments:", appointment: "Book Here", appointmentHref: "https://upwellfinance.com/nimc" },
  { agentLabel: "Agent:", agent: "", agentSpace: true, addressLabel: "Address:", address: "KCL, 71 Lavender Avenue, London, CR4 3HL", addressSpace: false, phoneLabel: "Phone:", phone: "", phoneSpace: true },
  { agentLabel: "Agent:", agent: "", agentSpace: true, addressLabel: "Address:", address: "KCL, Unit C2, No18, Orkney Street Enterprise Center, Glasgow, G51 2BX", addressSpace: true, phoneLabel: "Phone:", phone: "", phoneSpace: true },
  { agentLabel: "Agent:", agent: "Samuel Ogundayo", agentSpace: true, addressLabel: "Address:", address: "Quebecapt 1209 1000 Rue Ottawa Montreal", addressSpace: false, phoneLabel: "Phone:", phone: "+1 (438) 722-5443", phoneSpace: true, appointmentLabel: "Appointments:", appointment: "Book Here", appointmentHref: "https://tareoc-inc.square.site/" },
  { agentLabel: "Agent:", agent: "Do Abdulganiyu", agentSpace: true, addressLabel: "Address:", address: "KCL, Blackberry Carrickphierish waterford Ireland", addressSpace: false, phoneLabel: "Phone:", phone: "+447938551737, 08076412171", phoneSpace: true, emailLabel: "Email:", email: "bbssinternational@gmail.com", emailHref: " mailto: bbssinternational@gmail.com", emailSpace: true },
];

export const contact = {
  image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=2200&q=88",
  map: "https://www.google.com/maps?q=KEVONNE+Consults+Limited&output=embed",
  fields: ["Name", "Email", "Message"],
  button: "Send Message",
  email2: "kevonneconsultltd@gmail.com",
  email2Href: "mailto:kevonneconsultsltd@gmail.com",
};

export const footer = {
  addressTitle: "Office Address:",
  address: ["Apartment 4, Block A", "No 1, Kumasi Crescent, Off Aminu Kano Crescent,", "Wuse 2, Abuja"],
  contactTitle: "Contact Us",
  phone: "+234 (0) 9082657838",
  email: "info@kevonneconsults.ng",
  emailHref: "mailto:info@kevonneconsults.ng",
  email2: "kevonneconsultsltd@gmail.com",
  email2Href: "mailto: kevonneconsultsltd@gmail.com",
  socialTitle: "Social Media",
  socials: [
    { name: "Twitter", icon: "twitter", href: "#" },
    { name: "Facebook", icon: "facebook", href: "#" },
    { name: "Instagram", icon: "instagram", href: "#" },
    { name: "TikTok", icon: "tiktok", href: "#" },
  ],
  copyright: "© 2025, Kevonne Consults Limited",
  rights: "All rights reserved.",
};
