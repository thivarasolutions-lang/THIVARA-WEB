// Everything the chatbot knows, in English ("en") and Thanglish ("ta" = Tamil written in English letters).
// Only facts already published on the website. Edit answers here.
export const CONTACT = {
  whatsapp: 'https://wa.me/919445982865',
  whatsappNumber: '+91 94459 82865',
  phoneHref: 'tel:+919384347879',
  phone: '+91 93843 47879',
  email: 'thivarasolutions@gmail.com',
  instagram: 'https://www.instagram.com/thivarasolutions',
};

export const LINKS = {
  whatsapp: { label: { en: 'Chat on WhatsApp', ta: 'WhatsApp-la pesunga' }, href: CONTACT.whatsapp },
  call: { label: { en: `Call ${CONTACT.phone}`, ta: `Call pannunga ${CONTACT.phone}` }, href: CONTACT.phoneHref },
  email: { label: { en: 'Send an email', ta: 'Email anupunga' }, href: `mailto:${CONTACT.email}` },
  instagram: { label: { en: 'Instagram', ta: 'Instagram' }, href: CONTACT.instagram },
  services: { label: { en: 'See services', ta: 'Services paarunga' }, href: '#services' },
  projects: { label: { en: 'See projects', ta: 'Projects paarunga' }, href: '#projects' },
  contact: { label: { en: 'Open request form', ta: 'Request form open pannunga' }, href: '#contact' },
};

// Quick-reply chips. The label is sent as the user's message, so every label must match its own intent.
export const CHIPS = {
  services: { en: 'Our services', ta: 'Services enna?' },
  doorstep: { en: 'Doorstep IT support', ta: 'Veetuku vara mudiyuma?' },
  quote: { en: 'Get a quote', ta: 'Quote venum' },
  projects: { en: 'Our projects', ta: 'Projects paarkka' },
  contact: { en: 'Contact us', ta: 'Contact panna' },
  web: { en: 'Web development', ta: 'Website venum' },
  ai: { en: 'AI solutions', ta: 'AI / Chatbot' },
  it: { en: 'IT support & PCs', ta: 'Laptop / PC support' },
  network: { en: 'Networking', ta: 'Wi-Fi / Network' },
  iot: { en: 'IoT / ESP32', ta: 'IoT / ESP32' },
  pc: { en: 'Custom PC build', ta: 'Custom PC venum' },
  remote: { en: 'Remote support', ta: 'Remote support' },
  price: { en: 'Pricing', ta: 'Price evlo?' },
  bookDoorstep: { en: 'Book doorstep support', ta: 'Doorstep support book panna' },
};

export const START_CHIP_IDS = ['services', 'doorstep', 'quote', 'projects', 'contact'];

export const SERVICE_CHOICES = {
  en: ['Website / Web app', 'AI solution', 'IT support / PC', 'Networking', 'IoT / Embedded', 'Something else'],
  ta: ['Website / Web app', 'AI solution', 'IT support / PC', 'Networking', 'IoT / Embedded', 'Vera edhavadhu'],
};

export const GREETING = {
  en: "Hi! I'm the THIVARA assistant. I can tell you about our services, doorstep IT support and projects, or help you request a quote. You can chat in English or Thanglish.",
  ta: 'Vanakkam! 👋 Naan THIVARA assistant. Services, doorstep IT support, projects pathi sollalaam, quote venumna naan details collect panni help panren. English-layum Thanglish-layum pesalam.',
};

export const UI = {
  en: {
    placeholder: 'Ask about our services…',
    placeholderFlow: 'Type your answer…',
    status: 'Online · replies instantly',
    note: 'Automated assistant. For anything urgent,',
    noteLink: 'WhatsApp us',
    langBtn: 'தமிழ்',
    langTitle: 'Switch to Thanglish',
    tiles: {
      services: 'Web, AI, IT, networking, IoT',
      doorstep: 'Home or office visits',
      quote: 'Tell us what you need',
      projects: 'See what we have built',
      contact: 'WhatsApp, call or email',
    },
  },
  ta: {
    placeholder: 'Services pathi kelunga…',
    placeholderFlow: 'Ungal pathil type pannunga…',
    status: 'Online · udane reply',
    note: 'Automated assistant. Urgent-na',
    noteLink: 'WhatsApp pannunga',
    langBtn: 'EN',
    langTitle: 'Switch to English',
    tiles: {
      services: 'Web, AI, IT, networking, IoT',
      doorstep: 'Veedu / office-ku visit',
      quote: 'Ungalukku enna venum-nu sollunga',
      projects: 'Naanga senja work paarunga',
      contact: 'WhatsApp, call, email',
    },
  },
};

export const FLOW = {
  cancelled: {
    en: 'No problem, I have cancelled the request. What else can I help with?',
    ta: 'Seri, request-a cancel panniten. Vera enna help venum?',
  },
  askService: {
    en: 'Happy to help with a quote. Which service are you interested in?',
    ta: 'Quote-ku help panren. Entha service venum?',
  },
  askServiceDoorstep: {
    en: 'Happy to arrange that. Which kind of help do you need?',
    ta: 'Arrange panren. Entha mathiri help venum?',
  },
  askDetails: {
    en: 'Got it. Briefly, what do you need? For example: "a website for my shop" or "set up Wi-Fi for my office".',
    ta: 'Seri. Short-a sollunga, ungalukku enna venum? Example: "en kadaikku website venum" illa "office-ku Wi-Fi setup venum".',
  },
  askName: { en: 'Thanks! What is your name?', ta: 'Nandri! Ungal peyar enna?' },
  askPhone: {
    en: (n) => `Nice to meet you, ${n}. What phone number can we reach you on? (Type "skip" if you prefer to continue on WhatsApp.)`,
    ta: (n) => `Nandri ${n}. Ungala reach panna phone number enna? (WhatsApp-lae pesa venumna "skip" nu type pannunga.)`,
  },
  badPhone: {
    en: 'That number looks incomplete. Please enter a 10-digit phone number, or type "skip".',
    ta: 'Intha number complete-a illa. 10-digit phone number kudunga, illa "skip" nu type pannunga.',
  },
  badName: {
    en: 'Please tell me your name so our team knows who to reply to.',
    ta: 'Ungal peyar sollunga, appo thaan team yaarukku reply pannanum-nu theriyum.',
  },
  done: {
    en: 'All set! Tap the button below to send this request to our team on WhatsApp. Your details are pre-filled, and nothing is sent until you press send.',
    ta: 'Ready! Keezha ulla button-a thattunga, request WhatsApp-la namma team-ku pogum. Details ellam already fill aagirukku, neenga send press pannura varaikum edhuvum anuppappadaadhu.',
  },
  sendLabel: { en: 'Send request on WhatsApp', ta: 'WhatsApp-la request anuppunga' },
  continueHint: { en: 'Your quote request is still open: ', ta: 'Ungal quote request innum open-la irukku: ' },
};

export const FALLBACK = {
  en: "I'm not sure about that one. Our team can answer it directly. Message us on WhatsApp, or pick a topic below.",
  ta: 'Idhu pathi enakku sariya theriyala. Namma team direct-a answer pannuvanga. WhatsApp-la message pannunga, illa keezha oru topic select pannunga.',
};

// keys: words or phrases (lowercase). English, Thanglish and Tamil-script keys can be mixed freely.
// Longer phrases score higher. Intent order matters when scores tie (earlier wins).
export const INTENTS = [
  {
    id: 'greeting',
    keys: ['hi', 'hello', 'hey', 'hii', 'hai', 'helo', 'vanakkam', 'vanakam', 'good morning', 'good afternoon', 'good evening', 'namaste', 'வணக்கம்'],
    en: 'Hello! 👋 How can I help you today?',
    ta: 'Vanakkam! 👋 Ungalukku enna help venum?',
    chips: START_CHIP_IDS,
  },
  {
    id: 'smalltalk',
    keys: ['how are you', 'who made you', 'are you a bot', 'are you human', 'are you real', 'epdi irukinga', 'eppadi irukeenga', 'nee yaaru', 'neenga bot', 'bot ah', 'robot ah'],
    en: "I'm an automated assistant for THIVARA Solutions, so I can't chat about much beyond our work, but I'm happy to help with services, projects or a quote. For a real person, WhatsApp is the quickest way.",
    ta: 'Naan THIVARA Solutions-oda automated assistant. Services, projects, quote pathi nalla help panren. Oru person kitta pesanumna WhatsApp thaan fast.',
    chips: ['services', 'quote', 'contact'],
    links: ['whatsapp'],
  },
  {
    id: 'thanks',
    keys: ['thanks', 'thank you', 'thx', 'ty', 'nandri', 'nanri', 'romba nandri', 'super', 'semma', 'nice', 'great', 'ok thanks', 'நன்றி'],
    en: "You're welcome! Anything else I can help with?",
    ta: 'Parava illa! Vera edhavadhu help venuma?',
    chips: ['quote', 'contact'],
  },
  {
    id: 'bye',
    keys: ['bye', 'goodbye', 'see you', 'later', 'tata', 'poitu varen', 'sari bye', 'seri bye'],
    en: 'Thanks for visiting THIVARA Solutions. Message us on WhatsApp any time!',
    ta: 'THIVARA Solutions-ku vandhathukku nandri! Eppo venalum WhatsApp-la message pannunga.',
    links: ['whatsapp'],
  },
  {
    id: 'language',
    keys: ['tamil', 'thanglish', 'tanglish', 'english', 'language', 'tamil la', 'tamil pesuveengala', 'tamil theriyuma', 'தமிழ்'],
    en: 'I understand English and Thanglish (Tamil written in English letters), so type whichever you like. You can also use the language button at the top of this chat.',
    ta: 'Naan English-um Thanglish-um (Tamil-a English ezhuthula) purinjikkuven. Ungalukku eppadi easy-o appadi type pannunga. Mela irukkura language button-aiyum use pannalaam.',
    chips: ['services', 'quote'],
  },
  {
    id: 'services',
    keys: ['services', 'service', 'what do you do', 'what you do', 'offer', 'offerings', 'help with', 'what can you', 'provide', 'enna service', 'services enna', 'enna pannuveenga', 'enna panreenga', 'enna seiveenga', 'enna work pannuveenga', 'enna enna service', 'neenga enna pannuveenga'],
    en: 'We offer five things:\n• Web development: business sites, online stores and apps\n• AI solutions: chatbots, AI integration and automation\n• IT support & PC building\n• Networking: LAN, routers, switches, cabling\n• IoT & embedded: ESP32 projects, sensors, smart monitoring\n\nWhich one are you interested in?',
    ta: 'Naanga 5 vishayam panrom:\n• Web development: business website, online store, apps\n• AI solutions: chatbot, AI integration, automation\n• IT support & PC building\n• Networking: LAN, router, switch, cabling\n• IoT & embedded: ESP32 projects, sensors, smart monitoring\n\nEdhu pathi therinjukka virumbureenga?',
    chips: ['web', 'ai', 'it', 'network', 'iot'],
    links: ['services'],
  },
  {
    id: 'web',
    keys: ['website', 'web site', 'web development', 'web', 'web app', 'webapp', 'online store', 'online shop', 'ecommerce', 'e-commerce', 'portfolio site', 'redesign', 'landing page', 'shop online', 'mern', 'react', 'domain', 'hosting', 'website venum', 'website panna', 'website pannanum', 'website create', 'kadaikku website', 'kadai website', 'online kadai', 'app venum', 'website seiya'],
    en: 'Web development: business and portfolio websites, online stores and full-stack apps, plus redesign, upkeep, deployment and domain/hosting support. Sites are built to look sharp on any phone. For example, we built Annamalai Fresh Mart (a grocery site on the MERN stack).',
    ta: 'Web development: business / portfolio website, online store, full-stack apps, redesign, maintenance, deployment, domain / hosting support ellam panrom. Ellaa phone-layum nalla theriya maadhiri build panrom. Example: Annamalai Fresh Mart (MERN stack grocery website).',
    chips: ['quote', 'projects'],
  },
  {
    id: 'ai',
    keys: ['ai', 'artificial intelligence', 'chatbot', 'chat bot', 'bot', 'assistant', 'automation', 'automate', 'workflow', 'virtual assistant', 'machine learning', 'chatbot venum', 'ai venum', 'automation venum'],
    en: 'AI solutions: chatbots and virtual assistants, AI integration into your apps, and workflow automation. Our Tulasi Vibe project combines a responsive business website with a chatbot assistant.',
    ta: 'AI solutions: chatbot, virtual assistant, ungal app-la AI integrate panradhu, workflow automation. Tulasi Vibe project-la business website-oda chatbot assistant-um serthu panninom.',
    chips: ['quote', 'projects'],
  },
  {
    id: 'itsupport',
    keys: ['it support', 'support', 'repair', 'troubleshoot', 'troubleshooting', 'laptop', 'computer', 'pc not', 'slow pc', 'windows', 'install windows', 'virus', 'malware', 'maintenance', 'hardware', 'software issue', 'not working', 'formatting', 'format', 'ssd', 'ram upgrade', 'work aagala', 'on aagala', 'start aagala', 'hang aaguthu', 'slow aaguthu', 'laptop slow', 'laptop repair', 'computer repair', 'repair panna', 'service panna', 'windows podanum', 'format panna', 'sari pannanum', 'problem'],
    en: 'IT support: hardware and software troubleshooting, laptop and desktop repair, Windows setup and maintenance, virus removal, SSD/RAM upgrades and custom PC assembly. We can visit your home or office, and remote support is available too.',
    ta: 'IT support: hardware / software troubleshooting, laptop & desktop repair, Windows setup, virus removal, SSD / RAM upgrade, custom PC assembly ellam panrom. Veedu illa office-ku vandhum help panrom, remote support-um irukku.',
    chips: ['bookDoorstep', 'pc', 'quote'],
  },
  {
    id: 'pc',
    keys: ['custom pc', 'pc build', 'pc building', 'build a pc', 'build pc', 'assemble', 'assembly', 'gaming pc', 'desktop', 'custom pc venum', 'pc assemble panna', 'pc build panna'],
    en: 'Yes, we assemble custom PCs and set them up properly, including Windows installation. Tell us your budget and what you will use it for, and we will take it from there.',
    ta: 'Aama, custom PC assemble panni Windows install panni sariya set panni tharuvom. Ungal budget, enna use-ku venum-nu sollunga, mathadhu naanga paathukkurom.',
    chips: ['quote', 'contact'],
  },
  {
    id: 'networking',
    keys: ['network', 'networking', 'lan', 'wifi', 'wi-fi', 'router', 'switch', 'cabling', 'structured cabling', 'computer lab', 'internet setup', 'office network', 'internet slow', 'net slow', 'wifi problem', 'wifi work aagala', 'router setup', 'wifi setup'],
    en: 'Networking: LAN setup and structured cabling, router and switch configuration, Wi-Fi and network troubleshooting, suitable for offices and computer labs.',
    ta: 'Networking: LAN setup, structured cabling, router / switch configuration, Wi-Fi & network troubleshooting. Office, computer lab-ku suitable-a irukkum.',
    chips: ['quote', 'contact'],
  },
  {
    id: 'cctv',
    keys: ['cctv', 'camera', 'dvr', 'nvr', 'surveillance', 'security camera', 'cctv install', 'cctv venum'],
    en: 'Yes, our request form lists CCTV installation, troubleshooting, DVR/NVR configuration and remote viewing setup. Share your requirement and we will confirm the details.',
    ta: 'Aama, namma request form-la CCTV installation, troubleshooting, DVR / NVR configuration, remote viewing setup ellam irukku. Ungal requirement sollunga, details confirm panrom.',
    chips: ['quote', 'contact'],
    links: ['contact'],
  },
  {
    id: 'printer',
    keys: ['printer', 'scanner', 'printer repair', 'printer install', 'printer work aagala', 'peripheral'],
    en: 'Yes, we handle printer installation and repair, scanner setup and other peripheral troubleshooting. Tell us the model and the problem on WhatsApp.',
    ta: 'Aama, printer installation, repair, scanner setup, matra peripherals troubleshooting ellam panrom. Model-um problem-um WhatsApp-la sollunga.',
    chips: ['quote', 'contact'],
    links: ['whatsapp'],
  },
  {
    id: 'datarecovery',
    keys: ['data recovery', 'recover data', 'lost data', 'deleted files', 'data recover', 'data poiduchu'],
    en: "Data recovery is on our request form. Whether data can be recovered depends on the condition of the drive, so I can't promise a result. Please describe the issue on WhatsApp and our team will advise.",
    ta: 'Data recovery namma request form-la irukku. Data recover aagumaa illaya-nu drive condition-a poruthadhu, adhanala result guarantee panna mudiyadhu. WhatsApp-la problem-a sollunga, team advise pannuvanga.',
    links: ['whatsapp'],
    chips: ['contact'],
  },
  {
    id: 'iot',
    keys: ['iot', 'embedded', 'esp32', 'arduino', 'sensor', 'sensors', 'smart monitoring', 'microcontroller', 'final year', 'student project', 'prototype', 'prototyping', 'hardware project', 'final year project', 'iot project venum', 'sensor venum'],
    en: 'IoT & embedded: ESP32-based projects, sensor integration and prototyping, and smart monitoring and automation. A recent example is our Smart Bus System, which does GPS bus-stop announcements and radio streaming on ESP32 hardware.',
    ta: 'IoT & embedded: ESP32 projects, sensor integration, prototyping, smart monitoring & automation. Example: Smart Bus System, ESP32-la GPS bus-stop announcement, radio streaming panradhu.',
    chips: ['quote', 'projects'],
  },
  {
    id: 'projects',
    keys: ['projects', 'project', 'portfolio', 'work', 'examples', 'example', 'previous work', 'clients', 'case study', 'built', 'sample', 'work sample', 'work paarkka', 'senja projects', 'neenga senja', 'projects paarkka', 'projects kaattunga'],
    en: 'Some of our work:\n• Annamalai Fresh Mart: retail grocery website (MERN stack)\n• Tulasi Vibe: business website with branding and a chatbot assistant\n• Student Barcode Attendance: barcode scanning for entry and exit, backed by Google Apps Script\n• Smart Bus System: GPS announcements and radio streaming on ESP32',
    ta: 'Naanga senja sila work:\n• Annamalai Fresh Mart: grocery website (MERN stack)\n• Tulasi Vibe: branding-oda business website + chatbot assistant\n• Student Barcode Attendance: entry / exit barcode scanning (Google Apps Script)\n• Smart Bus System: ESP32-la GPS announcement & radio streaming',
    links: ['projects'],
    chips: ['quote'],
  },
  {
    id: 'doorstep',
    keys: ['doorstep', 'home visit', 'visit', 'come to', 'at home', 'onsite', 'on-site', 'on site', 'office visit', 'technician', 'veetuku', 'veetukku', 'veetuku vara', 'veedu', 'vara mudiyuma', 'varuveengala', 'varuma', 'varuvingala', 'office ku vara', 'neenga varuveengala'],
    en: 'Yes. We offer IT support at your home or office. Visits are confirmed based on your location and technician availability, so please share your area when you book.',
    ta: 'Aama. Veedu illa office-ku vandhu IT support tharuvom. Visit ungal location-um technician availability-um poruthu confirm aagum, so book pannum podhu ungal area sollunga.',
    chips: ['bookDoorstep', 'remote'],
    links: ['contact'],
  },
  {
    id: 'remote',
    keys: ['remote', 'remote support', 'online support', 'anydesk', 'teamviewer', 'remotely', 'remote la', 'remote ah', 'remote support venum'],
    en: 'Remote support is available too, so many software and setup problems can be fixed without a visit. Message us on WhatsApp with a short description of the issue.',
    ta: 'Remote support-um irukku, so neraiya software / setup problem visit illama sari pannalaam. Problem-a short-a WhatsApp-la sollunga.',
    links: ['whatsapp'],
  },
  {
    id: 'pricing',
    keys: ['price', 'pricing', 'cost', 'how much', 'rate', 'rates', 'charges', 'charge', 'fees', 'fee', 'budget', 'estimate', 'cheap', 'affordable', 'package', 'evlo', 'evvalavu', 'evalo', 'evlo aagum', 'evlo cost', 'price enna', 'rate enna', 'vilai', 'vilai enna', 'kasu', 'panam', 'kammi', 'charge evlo', 'price evlo', 'cost evlo'],
    en: "Pricing depends on what you need, so I don't want to guess a number. Share a few details and we will send an honest quote. I can collect them for you right now.",
    ta: 'Price ungal requirement-a poruthu maarum, so naan number guess panna virumbala. Konjam details sollunga, honest quote anuppurom. Ippove naan details collect pannattuma?',
    chips: ['quote'],
    offer: 'quote',
  },
  {
    id: 'timeline',
    keys: ['how long', 'timeline', 'delivery', 'deadline', 'how many days', 'time taken', 'duration', 'turnaround', 'urgent', 'asap', 'evlo naal', 'evlo time', 'eppo mudiyum', 'epo ready', 'seekiram', 'seekirama', 'fast ah', 'urgent ah'],
    en: 'Timelines depend on the scope. We give straight answers and honest timelines once we understand your requirement. For urgent work, message us on WhatsApp.',
    ta: 'Timeline work scope-a poruthu irukkum. Ungal requirement purinjathum straight-a honest timeline solluvom. Urgent-na WhatsApp-la message pannunga.',
    links: ['whatsapp'],
    chips: ['quote'],
  },
  {
    id: 'aftersales',
    keys: ['after delivery', 'after sales', 'warranty', 'maintenance after', 'update later', 'guarantee', 'support after', 'warranty irukka', 'support irukka', 'later support', 'after support'],
    en: 'Yes, we support you after delivery. Our approach is clear communication, straight answers and solutions that can grow with your business. For specific warranty terms, please ask our team on WhatsApp.',
    ta: 'Aama, delivery-ku aprom-um support tharuvom. Clear communication, straight answer, ungal business-oda valara solutions - idhu thaan namma approach. Warranty terms pathi team-kitta WhatsApp-la kelunga.',
    links: ['whatsapp'],
  },
  {
    id: 'clients',
    keys: ['who do you work with', 'shops', 'colleges', 'startups', 'college', 'startup', 'shop', 'small business', 'school', 'kadai', 'kadaikku', 'college ku', 'yaarukku work', 'yaarukku panreenga'],
    en: 'We work with shops, colleges and startups, from a first business website to computer labs, office networks and student projects.',
    ta: 'Kadai, college, startup-ku work panrom: first business website-la irundhu computer lab, office network, student projects varaikum.',
    chips: ['services', 'quote'],
  },
  {
    id: 'about',
    keys: ['who are you', 'about you', 'about thivara', 'about company', 'about us', 'company', 'what is thivara', 'thivara', 'company pathi', 'thivara pathi', 'thivara enna', 'yaaru neenga', 'neenga yaaru'],
    en: 'THIVARA Solutions builds websites, AI tools and smart systems, and keeps computers and networks running for shops, colleges and startups. Our motto: Intelligence. Innovation. Impact.',
    ta: 'THIVARA Solutions website, AI tools, smart systems build panrom, kadai, college, startup-oda computers & networks-a smooth-a odha vaikkurom. Namma motto: Intelligence. Innovation. Impact.',
    chips: ['services', 'projects'],
  },
  {
    id: 'location',
    keys: ['where', 'location', 'address', 'located', 'office', 'city', 'area', 'chennai', 'tamil nadu', 'enga irukinga', 'enga irukku', 'address enna', 'location enna', 'ooru', 'chennai la', 'eppadi varanum'],
    en: 'We are based in Tamil Nadu, India, and offer doorstep visits subject to your location and technician availability, plus remote support. Tell us your area on WhatsApp and we will confirm.',
    ta: 'Naanga Tamil Nadu, India-la irukkom. Ungal location-um technician availability-um poruthu doorstep visit, remote support-um undu. Ungal area WhatsApp-la sollunga, confirm panrom.',
    links: ['whatsapp'],
  },
  {
    id: 'hours',
    keys: ['hours', 'timing', 'timings', 'open', 'closed', 'working hours', 'available', 'when are you', 'eppo open', 'timing enna', 'time enna', 'eppo varalaam', 'eppo irukeenga', 'open ah'],
    en: "I don't have fixed working hours to share. The quickest way to reach us is WhatsApp, and we will reply as soon as we can.",
    ta: 'Fixed working hours enkitta illa. Reach panna fastest way WhatsApp, mudinja alavu seekiram reply panrom.',
    links: ['whatsapp', 'call'],
  },
  {
    id: 'contact',
    keys: ['contact', 'contact us', 'phone', 'number', 'call', 'email', 'mail', 'reach', 'whatsapp', 'instagram', 'talk to', 'speak to', 'human', 'person', 'agent', 'someone', 'number venum', 'phone number', 'contact panna', 'pesanum', 'pesalam', 'whatsapp number', 'call panna', 'mail id', 'email id'],
    en: `You can reach us here:\n• WhatsApp: ${CONTACT.whatsappNumber}\n• Phone: ${CONTACT.phone}\n• Email: ${CONTACT.email}\n• Instagram: @thivarasolutions`,
    ta: `Ungala inga reach pannalaam:\n• WhatsApp: ${CONTACT.whatsappNumber}\n• Phone: ${CONTACT.phone}\n• Email: ${CONTACT.email}\n• Instagram: @thivarasolutions`,
    links: ['whatsapp', 'call', 'email'],
  },
];

// Words/phrases that start the quote flow.
export const QUOTE_TRIGGERS = [
  'get a quote', 'quote', 'quotation', 'book', 'hire', 'enquiry', 'inquiry', 'get started', 'start a project', 'request',
  'book doorstep support', 'order', 'call me', 'call back', 'callback', 'contact me',
  'quote venum', 'quotation venum', 'book panna', 'book pannanum', 'order panna', 'start pannalam', 'enakku quote',
];

// If any of these appear, it is a price question, not a request to open the quote form.
export const PRICE_WORDS = ['price', 'cost', 'how much', 'evlo', 'evvalavu', 'evalo', 'vilai', 'rate', 'charge', 'fee'];

export const YES_WORDS = ['yes', 'yeah', 'yep', 'ok', 'okay', 'sure', 'please', 'go ahead', 'aama', 'ama', 'seri', 'sari', 'sollunga', 'collect pannunga', 'ok seri', 'pannunga'];
export const CANCEL_WORDS = ['cancel', 'stop', 'exit', 'quit', 'menu', 'start over', 'no thanks', 'venam', 'vendam', 'venaam', 'cancel panna'];

// Strong Thanglish markers (not English words). One hit switches the reply language to Thanglish.
export const TA_WORDS = [
  'venum', 'venumnu', 'vendum', 'enna', 'ena', 'epdi', 'eppadi', 'evlo', 'evvalavu', 'evalo', 'irukku', 'iruku', 'irukka',
  'irukinga', 'irukeenga', 'irukeengala', 'panna', 'pannunga', 'pannanum', 'pannuvinga', 'pannuveenga', 'panreenga', 'panren',
  'pannalama', 'pannalaam', 'seiya', 'seiveenga', 'aagala', 'aagum', 'aaguthu', 'aagudhu', 'illa', 'illai', 'unga', 'ungal',
  'ungalukku', 'enakku', 'enga', 'engaluku', 'neenga', 'neengal', 'eppo', 'eppodhu', 'epo', 'vara', 'varuma', 'varuveengala',
  'varuvingala', 'mudiyuma', 'mudiyum', 'sollunga', 'solla', 'thevai', 'theriyuma', 'theriyum', 'nalla', 'romba', 'konjam',
  'seri', 'aama', 'vanakkam', 'vanakam', 'nandri', 'nanri', 'pathi', 'patri', 'kadai', 'kadaikku', 'veedu', 'veetuku',
  'veetukku', 'venam', 'vendam', 'podanum', 'paarkka', 'paakka', 'paarunga', 'kudunga', 'tharuvingala', 'tharuveengala',
  'kedaikuma', 'kidaikuma', 'yaaru', 'ennoda', 'ungaloda', 'pesalam', 'pesanum', 'anupunga', 'anuppunga', 'seekiram', 'udhavi',
  'kasu', 'vilai', 'kammi', 'naal', 'mathiri', 'maadhiri', 'ellam', 'edhu', 'idhu', 'adhu', 'ithu', 'senja', 'sollungal',
];

export const EN_WORDS = [
  'the', 'is', 'are', 'you', 'your', 'do', 'does', 'can', 'what', 'how', 'i', 'we', 'my', 'me', 'need', 'want', 'for', 'with',
  'and', 'to', 'a', 'an', 'of', 'in', 'on', 'please', 'much', 'where', 'when', 'which', 'have', 'it', 'this', 'that',
];
