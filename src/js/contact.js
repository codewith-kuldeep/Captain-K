/* =============================================
   contact.js — Contact Section Component
   ✅ Form sends all details directly to WhatsApp
   ============================================= */

import { KD } from './data.js';

export function renderContact() {
    const root = document.getElementById('contact-root');
    const wa = `https://wa.me/${KD.whatsapp}?text=Hi%20Kuldeep!%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.`;
    const mail = `mailto:${KD.email}`;

    root.innerHTML = `
    <section id="contact">
      <div class="container">
        <p class="section-label">Contact</p>
        <h2 class="section-title reveal">
          Let's Build <span class="gradient-text">Together</span>
        </h2>

        <div class="contact-wrap">

          <!-- Left: Info + channels -->
          <div class="contact-info reveal">
            <p>
              Have a project in mind? Want to collaborate, or just want to say hi?
              I'd love to hear from you. I typically respond within 24 hours.
            </p>

            <div class="contact-channels">

              <!-- WhatsApp quick connect -->
              <a href="${wa}" target="_blank" rel="noopener" class="contact-channel whatsapp">
                <div class="cc-icon whatsapp">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#25d366">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.854L.057 23.882a.5.5 0 00.611.611l6.028-1.476A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.504-5.185-1.385l-.371-.221-3.879.95.971-3.779-.242-.389A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                </div>
                <div class="cc-text">
                  <div class="cc-label">Quick chat on</div>
                  <div class="cc-value">WhatsApp</div>
                </div>
                <svg class="cc-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </a>

              <!-- Email -->
              <a href="${mail}" class="contact-channel email">
                <div class="cc-icon email">
                  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#7c3aed">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="cc-text">
                  <div class="cc-label">Drop an email at</div>
                  <div class="cc-value">${KD.email}</div>
                </div>
                <svg class="cc-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </a>

                            
              <!-- Instagram quick connect -->
              <a href="https://www.instagram.com/its.k4.kuldeep" target="_blank" rel="noopener" class="contact-channel instagram">
                <div class="cc-icon instagram">
                 <svg width="22" height="22" viewBox="0 0 24 24" fill="#E1306C">
                 <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.82-2.617 6.98-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                 </svg>
                </div>
                <div class="cc-text">
                  <div class="cc-label">Find me on Socials</div>
                  <div class="cc-value">Instagram</div>
                </div>
                <svg class="cc-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </a>



            </div>
          </div>

          <!-- Right: Contact Form → sends to WhatsApp -->
          <div class="contact-form reveal">
            <h3 class="form-title">Send a Message 💬</h3>

            <div id="form-wrap">
              <form id="contact-form" novalidate>
                <div class="form-group">
                  <label for="cf-name">Your Name *</label>
                  <input type="text" id="cf-name" placeholder="Captain K" required />
                </div>
                <div class="form-group">
                  <label for="cf-email">Email Address *</label>
                  <input type="email" id="cf-email" placeholder="CaptainK@example.com" required />
                </div>
                 <div class="form-group">
                  <label for="cf-number">Phone Number *</label>
                  <input type="number" id="cf-number" placeholder="+91 9368869685" required />
                </div>
                <div class="form-group">
                  <label for="cf-subject">Subject</label>
                  <input type="text" id="cf-subject" placeholder="Project Inquiry" />
                </div>
                <div class="form-group">
                  <label for="cf-msg">Message *</label>
                  <textarea id="cf-msg" placeholder="Tell me about your project..." required></textarea>
                </div>

                <!-- WhatsApp Send Button -->
                <button type="submit" class="form-submit">
                  <svg style="display:inline;vertical-align:middle;margin-right:8px" width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.854L.057 23.882a.5.5 0 00.611.611l6.028-1.476A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.504-5.185-1.385l-.371-.221-3.879.95.971-3.779-.242-.389A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  Send on WhatsApp
                </button>
              </form>
            </div>

            <div class="form-success" id="form-success">
              <div class="form-success-icon">🎉</div>
              <h3 style="margin-bottom:.5rem">WhatsApp Opened!</h3>
              <p class="form-success-text">Your message is ready on WhatsApp. Just hit Send!</p>
              <button onclick="document.getElementById('form-wrap').style.display='block';document.getElementById('form-success').classList.remove('show');"
                style="margin-top:1rem;background:transparent;border:1px solid var(--border);color:var(--text-secondary);padding:.5rem 1.2rem;border-radius:100px;cursor:pointer;font-size:.85rem;">
                Send another message
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
    <div class="section-divider"></div>
  `;

    /* =============================================
       FORM SUBMIT — Builds WhatsApp message with
       all form details and opens WhatsApp
       ============================================= */
    document.getElementById('contact-form').addEventListener('submit', e => {
        e.preventDefault();

        const name = document.getElementById('cf-name').value.trim();
        const email = document.getElementById('cf-email').value.trim();
        const number = document.getElementById('cf-number').value.trim();
        const subject = document.getElementById('cf-subject').value.trim();
        const msg = document.getElementById('cf-msg').value.trim();

        /* Basic validation */
        if (!name || !email || !number || !msg) {
            alert('⚠️ Please fill in Name, Email, Phone Number and Message fields.');
            return;
        }

        /* Build nicely formatted WhatsApp message */
        const waMessage =
            `👋 *New Message from Portfolio!*

👤 *Name:* ${name}
📧 *Email:* ${email}
📞 *Phone:* ${number}
📌 *Subject:* ${subject || 'General Inquiry'}

💬 *Message:*
${msg}

---
_Sent via kuldeep.dev_`;

        /* Open WhatsApp with pre-filled message */
        const waUrl = `https://wa.me/${KD.whatsapp}?text=${encodeURIComponent(waMessage)}`;
        window.open(waUrl, '_blank');

        /* Show success state */
        document.getElementById('form-wrap').style.display = 'none';
        document.getElementById('form-success').classList.add('show');
    });
}