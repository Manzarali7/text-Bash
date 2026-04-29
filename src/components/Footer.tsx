import React from 'react';

export const Footer = () => {
  return (
    <footer className="footer-new">
      <div className="container">
        <div className="footer-top">
          <div className="footer-top-left">
            Texas Master Plumber LLC is a member of the <strong>HomeBlue Contractor Network</strong> - Plumber. Proudly serving League City, Houston, and the surrounding areas since 2007. We are dedicated to providing the highest quality plumbing services with integrity and professionalism.
          </div>
          <div className="footer-top-right" style={{ flexDirection: 'column', alignItems: 'flex-end', gap: '8px', display: 'flex' }}>
            <div style={{ fontWeight: 700, color: '#fff', fontSize: '16px', letterSpacing: '0.5px', width: '100%', textAlign: 'left' }}>Our Reviews</div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <a href="https://www.yellowpages.com/kemah-tx/mip/texas-master-plumber-llc-25793922" target="_blank" rel="noopener noreferrer" className="trust-badge-logo">
                <img src="/images/Yp_lgt_s_rgb_pos.jpg" alt="YellowPages.com" title="YellowPages.com" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} />
              </a>
              <span className="trust-badge-logo">
                <img src="/images/Enhance_facial_anatomy_202604211404.jpeg" alt="Future" title="Future" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} />
              </span>
              <a href="https://www.yelp.com/biz/texas-master-plumber-league-city?utm_medium=biz_embedded_content&utm_source=biz_badge&dd_referrer=https%3A%2F%2Fwww.texasmasterplumberllc.com%2F" target="_blank" rel="noopener noreferrer" className="trust-badge-logo">
                <img src="/images/Yelp_Logo.svg.png" alt="Yelp" title="Yelp" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <h4>NAVIGATION</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about.html">About Us</a></li>
              <li><a href="#">Customer Reviews</a></li>
              <li><a href="/vlog.html">VLOG</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>CONTACT INFORMATION</h4>
            <div className="footer-contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>203 W. League City Parkway,<br />League City, TX 77573</span>
            </div>
            <div className="footer-contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span>(832) 736-9561</span>
            </div>
            <div className="footer-contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path><rect x="14" y="2" width="4" height="6" rx="1"></rect></svg>
              <span>(832) 218-1080</span>
            </div>
            <div className="footer-contact-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>service@texasmasterplumber.net</span>
            </div>

            <div className="tsbpe-block">
              <div style={{ width: '60px', textAlign: 'center' }}>
                <img src="/images/loyalty-guarantee.png" alt="TSBPE Logo" style={{ maxWidth: '100%' }} />
              </div>
              <div className="tsbpe-text">
                Texas State Board of Plumbing<br />Examiners<br />
                P.O. Box 4200, Austin, TX 78765<br />
                (512) 936- 5200
              </div>
            </div>
            
            <div className="license-text">
              Stephen Sanders | MPL # 36502
            </div>
          </div>
          
          <div className="footer-col">
            <h4>SERVICE AREA</h4>
            <p style={{ color: '#cbd5e1', marginBottom: '16px' }}>
              Providing expert plumbing services to League City and surrounding communities:
            </p>
            <div className="service-tags">
              {["Alvin", "Baytown", "Bellaire", "Clear Lake", "Deer Park", "Friendswood", "Galveston", "Houston", "La Porte", "League City", "Missouri City", "Pasadena", "Pearland", "Santa Fe", "Seabrook", "Texas City", "Webster"].map(city => (
                <span key={city} className="service-tag">{city}</span>
              ))}
            </div>
            
            <h4 style={{ marginTop: '40px', marginBottom: '20px' }}>CONNECT WITH US</h4>
            <div className="social-icons">
              <a href="#"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
              <a href="#"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg></a>
              <a href="#"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
              <a href="#"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.13 1 12 1 12s0 3.87.46 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.87 23 12 23 12s0-3.87-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; 2014 - 2026 Texas Master Plumber, LLC. All Rights Reserved.</div>
          <div>Designed and Developed by <a href="#" style={{ textDecoration: 'underline' }}>Adwebvertising, LLC</a></div>
        </div>
      </div>
    </footer>
  );
};
