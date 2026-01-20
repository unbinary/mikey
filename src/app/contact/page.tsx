export default function Contact() {
  return (
    <div className="bg-[var(--pub-cream)]">
      <section className="bg-[var(--pub-green-dark)] text-[var(--pub-cream)] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>Contact Us</h1>
          <p className="text-lg text-[var(--pub-cream)]/80">We&apos;d love to hear from you</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-[var(--pub-green)] mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>Get In Touch</h2>
            <div className="space-y-6 text-[var(--pub-brown)]">
              <div>
                <h3 className="font-semibold text-lg">Address</h3>
                <p>136 Lakeshore Road East<br />Port Credit, Mississauga<br />Ontario L5G 3E8</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Phone</h3>
                <p><a href="tel:905-274-7377" className="text-[var(--pub-green)] hover:text-[var(--pub-gold)] text-xl font-medium">(905) 274-7377</a></p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Hours</h3>
                <p>Mon-Wed: 11 AM - 1 AM<br />Thu-Fri: 11 AM - 2 AM<br />Sat: 9 AM - 2 AM<br />Sun: 9 AM - 1 AM</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Follow Us</h3>
                <div className="flex gap-4 mt-2">
                  <a href="https://www.instagram.com/thedonegalarms/" target="_blank" rel="noopener noreferrer" className="text-[var(--pub-green)] hover:text-[var(--pub-gold)]">Instagram</a>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-[var(--pub-green)] hover:text-[var(--pub-gold)]">Facebook</a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a href="https://maps.google.com/?q=136+Lakeshore+Rd+E+Port+Credit+Mississauga" target="_blank" rel="noopener noreferrer" className="inline-block bg-[var(--pub-green)] text-[var(--pub-cream)] px-6 py-3 rounded-md font-semibold hover:bg-[var(--pub-green-dark)] transition-colors">Get Directions</a>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[var(--pub-green)] mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>Send a Message</h2>
            <p className="text-[var(--pub-brown)] mb-4">For reservations and private event inquiries, please call us directly or send us a message.</p>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--pub-brown)] mb-1">Name</label>
                <input type="text" className="w-full px-4 py-2 border border-[var(--pub-brown)]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--pub-green)]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--pub-brown)] mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-[var(--pub-brown)]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--pub-green)]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--pub-brown)] mb-1">Phone</label>
                <input type="tel" className="w-full px-4 py-2 border border-[var(--pub-brown)]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--pub-green)]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--pub-brown)] mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-[var(--pub-brown)]/20 rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--pub-green)]"></textarea>
              </div>
              <button type="submit" className="w-full bg-[var(--pub-gold)] text-[var(--pub-green-dark)] px-6 py-3 rounded-md font-semibold hover:bg-[var(--pub-gold-light)] transition-colors">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
