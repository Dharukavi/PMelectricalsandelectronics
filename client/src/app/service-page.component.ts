import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

interface ServiceInfo {
  name: string;
  title: string;
  description: string;
  intro: string;
  image: string;
  alt: string;
  symptoms: string[];
  faqs: { question: string; answer: string }[];
}

const SERVICES: Record<string, ServiceInfo> = {
  ac: {
    name: 'Air conditioner repair',
    title: 'AC Repair in Coimbatore | PM Electricals & Electronics',
    description: 'Need AC repair in Coimbatore? Contact PM Electricals & Electronics about cooling problems, unusual sounds, leaks and AC servicing.',
    intro: 'If your air conditioner is not cooling as expected or has started making an unusual sound, tell us what you have noticed. Our Coimbatore team will discuss the issue and confirm whether a visit can be arranged.',
    image: 'https://images.unsplash.com/photo-1762341123870-d706f257a12e?auto=format&fit=crop&w=1400&q=85', alt: 'Wall mounted air conditioner in a modern home',
    symptoms: ['AC is running but the room is not cooling well', 'Water is leaking from the indoor unit', 'Unusual noise or smell during operation', 'The unit does not start or stops unexpectedly'],
    faqs: [
      { question: 'Can I request an AC repair visit in Coimbatore?', answer: 'Yes. Call PM Electricals or send the AC issue and your area through WhatsApp. The team will contact you to discuss availability and a suitable visit time.' },
      { question: 'What details should I share about my AC problem?', answer: 'Mention the type of unit, what is happening, when the issue began and your area in Coimbatore. These details help the team understand your request before calling back.' },
      { question: 'Is my appointment confirmed when I send a request?', answer: 'No. Your request starts a conversation. The team will contact you to discuss the issue and confirm a suitable visit time.' }
    ]
  },
  refrigerator: {
    name: 'Refrigerator repair',
    title: 'Refrigerator Repair in Coimbatore | PM Electricals & Electronics',
    description: 'Looking for refrigerator repair in Coimbatore? Ask PM Electricals & Electronics about cooling issues, leaks, unusual sounds and other fridge problems.',
    intro: 'A fridge that is not cooling properly can disrupt the whole day. Share what is happening with your refrigerator and where you are in Coimbatore; our team will call to understand the problem and discuss a visit.',
    image: 'https://images.unsplash.com/photo-1722942431679-72fc53fe9707?auto=format&fit=crop&w=1400&q=85', alt: 'White refrigerator in a bright kitchen',
    symptoms: ['Refrigerator is not keeping food cold', 'Water is collecting or leaking', 'Unusual humming, clicking or rattling', 'The refrigerator switches off or does not start'],
    faqs: [
      { question: 'Do you take refrigerator repair requests in Coimbatore?', answer: 'Yes. Contact PM Electricals by phone or WhatsApp with your area and a short description of the refrigerator issue. The team will discuss next steps with you.' },
      { question: 'What should I include in my fridge repair request?', answer: 'Describe the cooling problem, any leaks or unusual sounds, and when you first noticed them. Include your area so the team can check whether a visit can be arranged.' },
      { question: 'When will my refrigerator service visit be confirmed?', answer: 'The visit is confirmed after the team contacts you and agrees a suitable time. Sending the initial request does not by itself confirm an appointment.' }
    ]
  },
  'washing-machine': {
    name: 'Washing machine repair',
    title: 'Washing Machine Service & Repair in Coimbatore | PM Electricals',
    description: 'Need washing machine service in Coimbatore? Contact PM Electricals about wash, spin, drainage and other machine problems. Call to check motor repair availability.',
    intro: 'If your washing machine will not wash, spin or drain as usual, tell us what happens during a cycle. PM Electricals serves customers in Coimbatore and will call to discuss your request and a possible visit.',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1400&q=85', alt: 'Front load washing machine in a laundry room',
    symptoms: ['Machine will not start or finish a cycle', 'Clothes are still wet after the spin cycle', 'Water does not drain or is leaking', 'Unusual movement, noise or vibration'],
    faqs: [
      { question: 'Can I arrange washing machine repair in Coimbatore?', answer: 'Send a service request with your area and a description of the problem, or call the team directly. They will contact you to discuss whether and when a visit can be arranged.' },
      { question: 'What details help with a washing machine request?', answer: 'Share whether it is a front-load or top-load machine, which part of the cycle has a problem, and any warning lights or sounds you noticed.' },
      { question: 'Do you repair washing machine motors in Coimbatore?', answer: 'Washing machine repair is available to request, but specific motor repair depends on the machine and issue. Call +91 84898 18963 with the make, model and symptoms to check availability.' },
      { question: 'Does submitting the form book a confirmed visit?', answer: 'The form prepares a WhatsApp message for you to send. The team then contacts you to discuss the issue and confirm a suitable time.' }
    ]
  },
  microwave: {
    name: 'Microwave oven repair',
    title: 'Microwave Oven Repair in Coimbatore | PM Electricals & Electronics',
    description: 'Ask about microwave oven repair in Coimbatore from PM Electricals & Electronics for heating, turntable, controls and other everyday issues.',
    intro: 'When a microwave stops heating or its controls behave unexpectedly, describe the symptoms and your area to our team. We will call to understand the issue and discuss a suitable next step.',
    image: 'https://images.unsplash.com/photo-1723259461381-59ab9fa18f5d?auto=format&fit=crop&w=1400&q=85', alt: 'Microwave oven in a modern kitchen',
    symptoms: ['Food is not heating as expected', 'Turntable does not rotate', 'Buttons or controls are unresponsive', 'The oven makes an unusual sound or stops mid-cycle'],
    faqs: [
      { question: 'Do you accept microwave repair requests in Coimbatore?', answer: 'Yes. Contact PM Electricals by phone or WhatsApp and describe the issue. Include your area so the team can discuss whether a visit can be arranged.' },
      { question: 'What should I share about a microwave problem?', answer: 'Tell us whether it heats, whether the turntable and controls work, and if there are any unusual sounds or error messages.' },
      { question: 'How is a microwave repair visit confirmed?', answer: 'The team will contact you after receiving the request to discuss the issue and confirm a suitable visit time.' }
    ]
  }
};
const SITE_ORIGIN = 'https://pmelectricalsandelectronics.onrender.com';
const SERVICE_AREAS = [
  'Coimbatore', 'Thudiyalur', 'Kurudampalayam', 'Malumichampatti', 'Ashokapuram',
  'Gandhipuram', 'Ukkadam', 'Gounder Mills', 'R.S. Puram', 'Koundampalayam',
  'Peelamedu (including Civil Aerodrome Post and Maheshwari Nagar)', 'Sundarapuram',
  'R.G. Nagar, Periyanaickenpalayam', 'Lakshmi Mills Colony, Pappanaickenpalayam'
];

@Component({
  standalone: true,
  selector: 'app-service-page',
  imports: [CommonModule],
  template: `
    <div class="topline"><span>PM ELECTRICALS & ELECTRONICS <b>✦</b> COIMBATORE</span><a href="tel:+918489818963">CALL · OPEN UNTIL 8 PM ↗</a></div>
    <header class="site-header"><a class="brand" href="/" aria-label="PM Electricals and Electronics home"><span class="brand-mark"><i></i><i></i><i></i></span><span class="brand-copy"><strong>PM<span>.</span></strong><small>ELECTRICALS & ELECTRONICS</small></span></a><nav><a href="/#services">All repair services</a><a href="/#reviews">Reviews</a><a href="/#faq">FAQs</a><a class="nav-call" href="tel:+918489818963">+91 84898 18963</a></nav></header>
    <main>
      <section class="hero"><div class="hero-copy"><div class="eyebrow">LOCAL APPLIANCE CARE · COIMBATORE</div><h1>{{ service.name }}<br><em>in Coimbatore.</em></h1><p>{{ service.intro }}</p><div class="actions"><a class="button" href="tel:+918489818963">Call our team ↗</a><a class="text-link" href="/#book">Request a service ↓</a></div><div class="service-area"><b>Based in Selvapuram North</b><span>Repair requests accepted across Coimbatore. Call to confirm availability in your neighbourhood.</span></div></div><img class="hero-image" [src]="service.image" [alt]="service.alt" fetchpriority="high"></section>
      <section class="content"><div class="content-intro"><div class="eyebrow">HOW WE CAN HELP</div><h2>Tell us what your<br><em>appliance is doing.</em></h2><p>Every issue is different. Share the symptoms you have noticed and we will call to understand the situation before discussing a visit.</p></div><div class="symptoms"><h2>Common issues customers ask us about</h2><ul><li *ngFor="let symptom of service.symptoms">{{ symptom }}</li></ul><p>Describe the issue in your own words. If you know the make or model, you can include that too.</p><a class="button" href="/#book">Send a service request ↗</a></div></section>
      <section class="faq"><div class="eyebrow">QUICK ANSWERS</div><h2>{{ service.name }}<br><em>questions, answered.</em></h2><article *ngFor="let faq of service.faqs"><h3>{{ faq.question }}</h3><p>{{ faq.answer }}</p></article></section>
      <section class="areas"><div class="eyebrow">AREAS WE SERVE</div><h2>{{ service.name }} around <em>Coimbatore.</em></h2><p>We accept requests from the areas below. Call to confirm visit availability for your location.</p><ul><li *ngFor="let area of serviceAreas">{{ area }}</li></ul></section>
      <section class="contact"><div><div class="eyebrow">PM ELECTRICALS & ELECTRONICS</div><h2>Need help with your<br><em>{{ service.name.toLowerCase() }}?</em></h2><p>Call our team or send a request. We will get back to discuss the issue and a suitable visit time.</p></div><div class="contact-actions"><a class="button cream" href="tel:+918489818963">Call +91 84898 18963 ↗</a><a href="/#book">Request a service on WhatsApp →</a></div></section>
    </main>
    <footer><div><b>PM ELECTRICALS & ELECTRONICS</b><p>2 E 5, Ramakrishna Puram Rd, Selvapuram North,<br>Coimbatore, Tamil Nadu 641001, India</p></div><div><a href="https://maps.app.goo.gl/2Zc32mgmUMHJCiBU6?g_st=awb" target="_blank" rel="noopener">Open in Google Maps ↗</a><p><a href="/">Home</a> · <a href="/#services">All repair services</a></p></div></footer>
  `,
  styles: [`
    :host{display:block;color:#17251f;font:16px/1.65 'DM Sans',Arial,sans-serif;background:#f8f6f0;--forest:#173c31;--clay:#bd7148}*{box-sizing:border-box}a{color:inherit;text-decoration:none}.topline{height:38px;background:#102d25;color:#e6eee7;display:flex;justify-content:space-between;align-items:center;padding:0 max(calc((100% - 1160px)/2),32px);font-size:11px;letter-spacing:.06em}.topline b{color:#e8b17d;margin:0 8px}.site-header{max-width:1160px;height:82px;margin:auto;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e4e5dc}.brand{display:flex;align-items:center;gap:11px}.brand-mark{width:38px;height:38px;background:#173c31;border-radius:12px;display:flex;justify-content:center;align-items:flex-end;gap:3px;padding-bottom:10px;transform:rotate(-4deg)}.brand-mark i{height:12px;width:3px;background:#e8b17d;border-radius:4px;transform:skew(-24deg)}.brand-mark i:nth-child(2){height:19px}.brand-copy{display:flex;flex-direction:column;gap:3px}.brand-copy strong{font:800 23px Manrope,Arial,sans-serif;letter-spacing:-.07em}.brand-copy strong span{color:var(--clay)}.brand-copy small{font-size:9px;letter-spacing:.11em;font-weight:700;color:#68756b}.site-header nav{display:flex;align-items:center;gap:28px;font-size:14px}.nav-call{font-weight:700;border-left:1px solid #e4e5dc;padding-left:23px}.hero,.content,.faq,.contact,footer{max-width:1160px;margin:auto}.hero{padding:76px 0 85px;display:grid;grid-template-columns:1fr 1fr;gap:65px;align-items:center}.eyebrow{font-size:11px;font-weight:700;letter-spacing:.13em;color:#68776c}.hero h1{font:600 clamp(40px,5vw,62px)/1.08 Manrope,Arial,sans-serif;letter-spacing:-.055em;margin:24px 0 18px}.hero h1 em,.content h2 em,.faq>h2 em,.contact h2 em{font-family:Georgia,serif;font-weight:400;color:var(--clay)}.hero-copy>p,.content-intro>p,.symptoms>p,.contact p{color:#5d6b62;line-height:1.75}.hero-copy>p{font-size:17px;max-width:530px}.actions{display:flex;align-items:center;gap:23px;margin-top:27px}.button{min-height:50px;display:inline-flex;align-items:center;padding:0 21px;background:#173c31;color:white;font-weight:700;border-radius:4px}.text-link{font-size:14px;font-weight:700}.service-area{margin-top:39px;padding-top:17px;border-top:1px solid #e4e5dc;display:flex;flex-direction:column;gap:4px;font-size:13px}.service-area span{color:#657169}.hero-image{width:100%;height:400px;object-fit:cover;border-radius:10px 10px 10px 72px}.content{padding:76px 0;display:grid;grid-template-columns:1fr 1fr;gap:80px;border-top:1px solid #e4e5dc}.content h2,.faq>h2,.contact h2{font:600 42px/1.12 Manrope,Arial,sans-serif;letter-spacing:-.05em;margin:17px 0}.content-intro>p{max-width:430px}.symptoms{background:#f0f1ea;padding:28px 32px;border:1px solid #e4e5dc;border-radius:8px}.symptoms h2{font:700 20px/1.3 Manrope,Arial,sans-serif;margin:0 0 16px}.symptoms ul{list-style:none;padding:0;margin:0 0 18px}.symptoms li{padding:10px 0 10px 23px;border-bottom:1px solid #dce0d7;position:relative;font-size:14px}.symptoms li:before{content:'✓';position:absolute;left:0;color:var(--clay);font-weight:bold}.symptoms>p{font-size:13px}.faq{padding:70px 0 85px;border-top:1px solid #e4e5dc}.faq>h2{margin-bottom:30px}.faq article{max-width:780px;padding:17px 0;border-top:1px solid #e4e5dc}.faq h3{font:700 17px Manrope,Arial,sans-serif;margin:0 0 7px}.faq article p{font-size:14px;color:#5d6b62;margin:0}.contact{background:#102d25;color:white;max-width:none;padding:55px max(calc((100% - 1160px)/2),32px);display:flex;align-items:center;justify-content:space-between;gap:40px}.contact h2{font-size:40px;margin:15px 0}.contact h2 em{color:#e8b17d}.contact p{max-width:500px;color:#dce7dc;margin-bottom:0}.contact-actions{display:flex;flex-direction:column;gap:17px;align-items:flex-start;white-space:nowrap}.button.cream{background:#f6e8d8;color:#263b30}.contact-actions>a:last-child{font-size:13px;color:#e9c09e;font-weight:700}footer{max-width:none;padding:30px max(calc((100% - 1160px)/2),32px);display:flex;justify-content:space-between;gap:25px;color:#59675d;font-size:12px}footer b{font-size:11px;letter-spacing:.1em;color:#304238}footer p{line-height:1.7}footer a{font-weight:600}@media(max-width:1220px){.site-header,.hero,.content,.faq{margin-left:32px;margin-right:32px}}@media(max-width:700px){.topline{padding:0 18px;font-size:9px}.site-header{height:68px;margin:0 20px}.site-header nav{gap:0}.site-header nav>a:not(.nav-call){display:none}.nav-call{font-size:12px;padding-left:14px}.hero{margin:0;padding:38px 20px 58px;display:flex;flex-direction:column-reverse;gap:27px;align-items:stretch}.hero-image{height:260px;border-radius:0 0 0 48px}.hero h1{font-size:42px}.hero-copy>p{font-size:15px}.actions{gap:13px}.actions .button{padding:0 14px;font-size:13px}.text-link{font-size:12px}.service-area{margin-top:25px}.content{margin:0;padding:53px 20px;display:block}.content h2,.faq>h2{font-size:35px}.symptoms{margin-top:25px;padding:23px 19px}.faq{margin:0;padding:52px 20px 60px}.faq h3{font-size:15px}.contact{padding:42px 20px;display:block}.contact h2{font-size:35px}.contact-actions{margin-top:24px;white-space:normal}footer{padding:26px 20px;display:block}footer>div+div{margin-top:15px}}
    .areas{max-width:1160px;margin:auto;padding:68px 0;border-top:1px solid #e4e5dc}.areas h2{font:600 36px/1.12 Manrope,Arial,sans-serif;letter-spacing:-.05em;margin:14px 0}.areas h2 em{font-family:Georgia,serif;font-weight:400;color:var(--clay)}.areas>p{color:#5d6b62}.areas ul{display:flex;flex-wrap:wrap;gap:9px;list-style:none;padding:0;margin:22px 0 0}.areas li{padding:7px 12px;border:1px solid #dce0d7;border-radius:999px;background:#fffefa;font-size:13px}@media(max-width:700px){.areas{padding:48px 20px}.areas h2{font-size:31px}.areas li{font-size:12px;padding:6px 9px}}
  `]
})
export class ServicePageComponent implements OnInit {
  service!: ServiceInfo;
  readonly serviceAreas = SERVICE_AREAS;
  private readonly paths: Record<string, string> = {
    ac: 'ac-repair-coimbatore', refrigerator: 'refrigerator-repair-coimbatore',
    'washing-machine': 'washing-machine-repair-coimbatore', microwave: 'microwave-oven-repair-coimbatore'
  };

  constructor(private route: ActivatedRoute, private title: Title, private meta: Meta, @Inject(DOCUMENT) private document: Document) {}

  ngOnInit(): void {
    const key = String(this.route.snapshot.data['service']);
    this.service = SERVICES[key];
    this.title.setTitle(this.service.title);
    this.meta.updateTag({ name: 'description', content: this.service.description });
    this.meta.updateTag({ property: 'og:title', content: this.service.title });
    this.meta.updateTag({ property: 'og:description', content: this.service.description });
    this.meta.updateTag({ property: 'og:url', content: `${SITE_ORIGIN}/${this.paths[key]}` });
    this.meta.updateTag({ property: 'og:image', content: this.service.image });
    let canonical = this.document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = this.document.createElement('link'); canonical.setAttribute('rel', 'canonical'); this.document.head.appendChild(canonical); }
    canonical.setAttribute('href', `${SITE_ORIGIN}/${this.paths[key]}`);
    const structuredData = {
      '@context': 'https://schema.org', '@type': 'Service', name: `${this.service.name} in Coimbatore`,
      serviceType: this.service.name, description: this.service.description,
      areaServed: SERVICE_AREAS.map(name => ({ '@type': 'Place', name: `${name}, Coimbatore, Tamil Nadu, India` })),
      provider: { '@type': 'LocalBusiness', name: 'PM Electricals and Electronics', telephone: '+918489818963', url: SITE_ORIGIN, address: { '@type': 'PostalAddress', streetAddress: '2 E 5, Ramakrishna Puram Rd, Krishna Nagar, Katteri Chettiar Thottam, Selvapuram North', addressLocality: 'Coimbatore', addressRegion: 'Tamil Nadu', postalCode: '641001', addressCountry: 'IN' } }
    };
    let script = this.document.querySelector('script[data-service-schema]');
    if (!script) { script = this.document.createElement('script'); script.setAttribute('type', 'application/ld+json'); script.setAttribute('data-service-schema', ''); this.document.head.appendChild(script); }
    script.textContent = JSON.stringify(structuredData);
  }
}
