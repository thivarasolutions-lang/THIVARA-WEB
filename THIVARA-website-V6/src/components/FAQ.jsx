import React from 'react';

export const faqs = [
  {
    q: 'What services does THIVARA Solutions offer?',
    a: 'We build websites and web apps, add AI tools such as chatbots and automation, provide IT support and custom PC building, set up networks (LAN, routers, switches and cabling), and develop IoT and embedded projects on ESP32 hardware.',
  },
  {
    q: 'Do you offer doorstep IT support?',
    a: 'Yes. We offer IT support at your home or office, and remote support is also available. Visits are confirmed based on your location and technician availability.',
  },
  {
    q: 'Who do you work with?',
    a: 'We work with shops, colleges and startups, from a first business website to computer labs, office networks and student IoT projects.',
  },
  {
    q: 'Can you build a custom PC for me?',
    a: 'Yes. We assemble custom PCs, install Windows, and handle hardware and software troubleshooting and ongoing maintenance.',
  },
  {
    q: 'Do you build IoT and ESP32 projects?',
    a: 'Yes. We do ESP32-based projects, sensor integration and prototyping, and smart monitoring and automation, such as our GPS-based Smart Bus System.',
  },
  {
    q: 'How do I get a quote or book a visit?',
    a: 'Message us on WhatsApp, call, email, or use the request form in the Contact section. Tell us what you need and we will reply with the next steps and honest timelines.',
  },
  {
    q: 'Do you provide support after delivery?',
    a: 'Yes. We believe in clear communication, straight answers and support after delivery, so your website, network or system keeps working as your business grows.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-24 overflow-hidden">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <div className="text-center mb-12">
          <h2 id="faq-title">Frequently asked <span className="grad">questions</span></h2>
          <p className="lead">Quick answers about our web, AI, IT support, networking and IoT services.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="glass-card group" style={{ padding: 0 }}>
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-white"
                style={{ minHeight: 56 }}
              >
                <h3 className="text-base font-semibold" style={{ margin: 0 }}>{f.q}</h3>
                <span aria-hidden="true" className="text-sky text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300" style={{ margin: 0 }}>{f.a}</p>
            </details>
          ))}
        </div>
        <div className="glass-card" style={{ marginTop: 28, padding: 20 }}>
          <h3 className="text-base font-semibold text-white" style={{ margin: '0 0 8px' }}>தமிழில்</h3>
          <p lang="ta" className="text-sm leading-relaxed text-slate-300" style={{ margin: 0 }}>
            THIVARA Solutions – இணையதள உருவாக்கம் (website development), AI தீர்வுகள், கணினி மற்றும் லேப்டாப் பழுது பார்த்தல், PC அசெம்பிளி, நெட்வொர்க்கிங் மற்றும் IoT திட்டங்கள். தமிழ்நாட்டில் கடைகள், கல்லூரிகள் மற்றும் ஸ்டார்ட்அப்களுக்கு சேவை. வீடு அல்லது அலுவலகத்திற்கே வந்து IT உதவி (இடம் மற்றும் தொழில்நுட்ப வல்லுநர் இருப்பைப் பொறுத்து), ரிமோட் உதவியும் உண்டு.
          </p>
        </div>
      </div>
    </section>
  );
}
