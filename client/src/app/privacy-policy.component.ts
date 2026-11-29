import { Component, Inject, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

const SITE_ORIGIN = 'https://pmelectricalsandelectronics.onrender.com';

@Component({
  standalone: true,
  selector: 'app-privacy-policy',
  template: `
    <main class="policy-page">
      <header class="policy-header">
        <a class="brand" href="/" aria-label="PM Electricals and Electronics home"><strong>PM<span>.</span></strong><small>ELECTRICALS &amp; ELECTRONICS</small></a>
        <a class="back-link" href="/">Back to home <span aria-hidden="true">↗</span></a>
      </header>

      <article class="policy-content">
        <p class="eyebrow">PM ELECTRICALS &amp; ELECTRONICS · COIMBATORE</p>
        <h1>Privacy <em>Policy</em></h1>
        <p class="updated">Last updated: 26 November 2026</p>
        <p>This policy explains how PM Electricals and Electronics handles personal information when you visit this website or contact us about an appliance service. We use the information you choose to provide to respond to your enquiry and coordinate a requested service.</p>

        <h2>Information you may provide</h2>
        <p>If you use the service request form, it prepares a WhatsApp message containing your name, phone number, appliance, a description of the issue, your area and preferred time. The website does not send that message automatically. WhatsApp opens so you can review it; the information is sent to us only if you choose to tap Send. You may also choose to call us directly. Where a booking request is submitted through our website booking service, these same details are received and stored so we can manage the request.</p>

        <h2>How we use information</h2>
        <p>We use the details you provide to respond to your enquiry, understand the appliance issue, check service availability, arrange a visit and follow up about that request. Please do not include passwords, payment-card details or other sensitive information in your message.</p>

        <h2>WhatsApp and other services</h2>
        <p>If you send a message through WhatsApp, it is handled by WhatsApp/Meta as well as received by our business. This website also loads fonts from Google Fonts and images hosted by Unsplash. Map, phone and WhatsApp links take you to the relevant service when you choose to open them. Those services may process technical or usage information under their own privacy policies; PM Electricals does not control their practices.</p>

        <h2>Storage, sharing and retention</h2>
        <p>We do not sell your personal information. We may share the details you provide with people helping us respond to or fulfil your service request, and with service providers where needed to operate communications or the website. We keep enquiry details for as long as reasonably needed to handle the request, provide follow-up and meet applicable record-keeping requirements, then delete or securely dispose of them where practical.</p>

        <h2>Your choices and requests</h2>
        <p>You can choose not to use the form and contact us by phone. You can ask us to correct or delete information you previously sent, or ask a question about its use, by calling <a href="tel:+918489818963">+91 84898 18963</a>. We may need to retain information where required for legitimate service records or by law.</p>

        <h2>Security and children</h2>
        <p>We take reasonable steps to limit access to enquiry information, but no internet transmission or storage method can be guaranteed completely secure. This website is intended for people seeking household appliance services and is not designed to collect information from children.</p>

        <h2>Changes to this policy</h2>
        <p>We may update this policy when our website or information practices change. The updated date at the top of this page shows when the latest version was posted.</p>

        <h2>Contact us</h2>
        <p>For privacy questions or requests, call <a href="tel:+918489818963">+91 84898 18963</a> or visit PM Electricals and Electronics at 2 E 5, Ramakrishna Puram Road, Selvapuram North, Coimbatore, Tamil Nadu 641001, India.</p>
      </article>

      <footer class="policy-footer"><span>© 2026 PM Electricals and Electronics</span><a href="/">Return to PM Electricals ↗</a></footer>
    </main>
  `,
  styles: [`
    :host{display:block;min-height:100vh;background:#f8f6f0;color:#17251f;font:16px/1.75 'DM Sans',Arial,sans-serif}*{box-sizing:border-box}a{color:#173c31}.policy-page{max-width:1000px;margin:auto;padding:0 32px}.policy-header{height:86px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e4e5dc}.brand{display:flex;flex-direction:column;text-decoration:none;gap:1px}.brand strong{font:800 25px/1.1 Manrope,Arial,sans-serif;letter-spacing:-.07em;color:#17251f}.brand strong span{color:#bd7148}.brand small{font-size:9px;letter-spacing:.11em;font-weight:700;color:#68756b}.back-link{font-size:13px;font-weight:700;text-decoration:none}.policy-content{max-width:720px;margin:0 auto;padding:64px 0 76px}.eyebrow{font-size:11px;letter-spacing:.13em;font-weight:700;color:#68776c}.policy-content h1{font:600 clamp(42px,7vw,60px)/1.1 Manrope,Arial,sans-serif;letter-spacing:-.055em;margin:15px 0 6px}.policy-content h1 em{font-family:Georgia,serif;font-weight:400;color:#bd7148}.updated{font-size:13px;color:#68756b;margin:0 0 30px}.policy-content>p:not(.eyebrow):not(.updated){color:#4f5f55}.policy-content h2{font:700 20px/1.3 Manrope,Arial,sans-serif;letter-spacing:-.02em;margin:34px 0 8px}.policy-content a{font-weight:600}.policy-footer{border-top:1px solid #e4e5dc;padding:20px 0 28px;display:flex;justify-content:space-between;gap:18px;font-size:12px;color:#68756b}.policy-footer a{font-weight:700}@media(max-width:600px){.policy-page{padding:0 20px}.policy-header{height:72px}.policy-content{padding:45px 0 55px}.policy-content h1{font-size:43px}.policy-content h2{font-size:18px;margin-top:29px}.policy-content{font-size:15px}.policy-footer{flex-direction:column;gap:7px}}
  `]
})
export class PrivacyPolicyComponent implements OnInit {
  constructor(private title: Title, private meta: Meta, @Inject(DOCUMENT) private document: Document) {}

  ngOnInit(): void {
    this.title.setTitle('Privacy Policy | PM Electricals & Electronics, Coimbatore');
    this.meta.updateTag({ name: 'description', content: 'Read how PM Electricals and Electronics handles service enquiries, WhatsApp requests and personal information.' });
    let canonical = this.document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = this.document.createElement('link'); canonical.setAttribute('rel', 'canonical'); this.document.head.appendChild(canonical); }
    canonical.setAttribute('href', `${SITE_ORIGIN}/privacy-policy`);
  }
}
