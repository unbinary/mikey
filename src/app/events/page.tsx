import Link from "next/link";

export default function Events() {
  return (
    <div className="bg-[var(--pub-cream)]">
      <section className="bg-[var(--pub-green-dark)] text-[var(--pub-cream)] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>Events</h1>
          <p className="text-lg text-[var(--pub-cream)]/80">There is always something happening at McLaughlin Pub</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-sm font-semibold text-[var(--pub-gold)]">Every Wednesday</span>
                <h3 className="text-xl font-bold text-[var(--pub-green)]" style={{ fontFamily: "var(--font-playfair), serif" }}>Trivia Night</h3>
                <p className="text-[var(--pub-brown)]">Test your knowledge and win prizes! Teams of up to 6.</p>
              </div>
              <div className="mt-2 md:mt-0 md:text-right">
                <span className="text-lg font-semibold text-[var(--pub-brown)]">8:00 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-sm font-semibold text-[var(--pub-gold)]">Every Friday</span>
                <h3 className="text-xl font-bold text-[var(--pub-green)]" style={{ fontFamily: "var(--font-playfair), serif" }}>Live Music</h3>
                <p className="text-[var(--pub-brown)]">Local acoustic acts performing Irish and contemporary favorites.</p>
              </div>
              <div className="mt-2 md:mt-0 md:text-right">
                <span className="text-lg font-semibold text-[var(--pub-brown)]">9:00 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-sm font-semibold text-[var(--pub-gold)]">Every Saturday</span>
                <h3 className="text-xl font-bold text-[var(--pub-green)]" style={{ fontFamily: "var(--font-playfair), serif" }}>Live Music</h3>
                <p className="text-[var(--pub-brown)]">Weekend entertainment with rotating bands.</p>
              </div>
              <div className="mt-2 md:mt-0 md:text-right">
                <span className="text-lg font-semibold text-[var(--pub-brown)]">9:00 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-sm font-semibold text-[var(--pub-gold)]">Every Sunday</span>
                <h3 className="text-xl font-bold text-[var(--pub-green)]" style={{ fontFamily: "var(--font-playfair), serif" }}>Sunday Roast</h3>
                <p className="text-[var(--pub-brown)]">Traditional roast dinner with all the trimmings.</p>
              </div>
              <div className="mt-2 md:mt-0 md:text-right">
                <span className="text-lg font-semibold text-[var(--pub-brown)]">12:00 PM - 6:00 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="text-sm font-semibold text-[var(--pub-gold)]">Game Days</span>
                <h3 className="text-xl font-bold text-[var(--pub-green)]" style={{ fontFamily: "var(--font-playfair), serif" }}>Sports Viewing</h3>
                <p className="text-[var(--pub-brown)]">All major sporting events from home and abroad on multiple screens.</p>
              </div>
              <div className="mt-2 md:mt-0 md:text-right">
                <span className="text-lg font-semibold text-[var(--pub-brown)]">Various Times</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-[var(--pub-green)] p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold text-[var(--pub-gold)] mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>Private Events</h2>
          <p className="text-[var(--pub-cream)]/90 mb-4">Looking to host a private party or corporate event? We have space for groups of all sizes.</p>
          <Link href="/contact" className="inline-block bg-[var(--pub-gold)] text-[var(--pub-green-dark)] px-6 py-2 rounded-md font-semibold hover:bg-[var(--pub-gold-light)] transition-colors">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
