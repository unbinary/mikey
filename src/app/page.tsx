import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className="relative bg-[var(--pub-green-dark)] text-[var(--pub-cream)] py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>
            <span className="text-[var(--pub-gold)]">McLaughlin</span> Pub
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-[var(--pub-cream)]/90">A Traditional Irish Pub in Port Credit</p>
          <p className="text-lg md:text-xl mb-8 text-[var(--pub-cream)]/70 max-w-2xl mx-auto">
            Where the craic is mighty and the pints are creamy. Serving authentic Irish fare in the heart of Mississauga&apos;s waterfront village.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu" className="inline-block bg-[var(--pub-gold)] text-[var(--pub-green-dark)] px-8 py-3 rounded-md font-semibold text-lg hover:bg-[var(--pub-gold-light)] transition-colors">View Menu</Link>
            <Link href="/contact" className="inline-block border-2 border-[var(--pub-gold)] text-[var(--pub-gold)] px-8 py-3 rounded-md font-semibold text-lg hover:bg-[var(--pub-gold)] hover:text-[var(--pub-green-dark)] transition-colors">Reserve a Table</Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[var(--pub-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--pub-green)] mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>Welcome to McLaughlin Pub</h2>
              <p className="text-lg text-[var(--pub-brown)] mb-4">Named after the ancient McLaughlin clan of County Donegal, Ireland, our pub carries on the proud tradition of Irish hospitality in the heart of Port Credit.</p>
              <p className="text-lg text-[var(--pub-brown)] mb-4">The McLaughlins trace their lineage to High Kings of Ireland, and we honour that heritage with every creamy pint we pour and every dish we serve.</p>
              <p className="text-lg text-[var(--pub-brown)]">Whether you&apos;re looking for a proper full Irish breakfast, classic fish and chips, or just a quiet pint by the fire, you&apos;ll find a warm welcome here.</p>
            </div>
            <div className="bg-[var(--pub-green)] p-8 rounded-lg text-[var(--pub-cream)]">
              <h3 className="text-2xl font-bold mb-4 text-[var(--pub-gold)]" style={{ fontFamily: "var(--font-playfair), serif" }}>The McLaughlin Heritage</h3>
              <p className="mb-4 text-[var(--pub-cream)]/90">&ldquo;Mac Lochlainn&rdquo; - Son of the Viking Land. The McLaughlins were part of the Northern Ui Neill dynasty, ruling over what is now Counties Donegal, Tyrone, and Derry.</p>
              <p className="text-[var(--pub-cream)]/90">High King Domnall Ua Lochlainn reigned from 1083-1121 AD, and the clan&apos;s influence shaped Irish history for centuries.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[var(--pub-brown)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[var(--pub-gold)] mb-12" style={{ fontFamily: "var(--font-playfair), serif" }}>What We Offer</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-[var(--pub-brown-light)] p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-[var(--pub-gold)] mb-2">Authentic Irish Fare</h3>
              <p className="text-[var(--pub-cream)]/80">Full Irish breakfast, fish and chips, bangers and mash, shepherds pie, and more.</p>
            </div>
            <div className="bg-[var(--pub-brown-light)] p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-[var(--pub-gold)] mb-2">Creamy Pints</h3>
              <p className="text-[var(--pub-cream)]/80">Guinness, Kilkenny, Murphys, Harp, Smithwicks - all on tap and perfectly poured.</p>
            </div>
            <div className="bg-[var(--pub-brown-light)] p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-[var(--pub-gold)] mb-2">Live Music</h3>
              <p className="text-[var(--pub-cream)]/80">Live entertainment every weekend - from traditional Irish to modern acoustic sessions.</p>
            </div>
            <div className="bg-[var(--pub-brown-light)] p-6 rounded-lg text-center">
              <h3 className="text-xl font-bold text-[var(--pub-gold)] mb-2">Sports and Trivia</h3>
              <p className="text-[var(--pub-cream)]/80">Catch all the big matches and test your knowledge at our weekly trivia nights.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[var(--pub-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--pub-green)] mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>Hours of Operation</h2>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <table className="w-full text-[var(--pub-brown)]">
                  <tbody>
                    <tr className="border-b border-[var(--pub-cream)]"><td className="py-3 font-medium">Monday - Wednesday</td><td className="py-3 text-right">11:00 AM - 1:00 AM</td></tr>
                    <tr className="border-b border-[var(--pub-cream)]"><td className="py-3 font-medium">Thursday - Friday</td><td className="py-3 text-right">11:00 AM - 2:00 AM</td></tr>
                    <tr className="border-b border-[var(--pub-cream)]"><td className="py-3 font-medium">Saturday</td><td className="py-3 text-right">9:00 AM - 2:00 AM</td></tr>
                    <tr><td className="py-3 font-medium">Sunday</td><td className="py-3 text-right">9:00 AM - 1:00 AM</td></tr>
                  </tbody>
                </table>
                <p className="mt-4 text-sm text-[var(--pub-brown)]/70">Weekend brunch served Saturday and Sunday from 9 AM</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--pub-green)] mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>Find Us</h2>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-[var(--pub-brown)] mb-4"><strong>McLaughlin Pub</strong><br />136 Lakeshore Road East<br />Port Credit, Mississauga<br />Ontario L5G 3E8</p>
                <p className="text-[var(--pub-brown)] mb-4"><a href="tel:905-274-7377" className="text-[var(--pub-green)] hover:text-[var(--pub-gold)] font-medium">(905) 274-7377</a></p>
                <p className="text-sm text-[var(--pub-brown)]/70">Located at the corner of Hurontario and Lakeshore in the heart of Port Credit.</p>
                <div className="mt-4"><a href="https://maps.google.com/?q=136+Lakeshore+Rd+E+Port+Credit+Mississauga" target="_blank" rel="noopener noreferrer" className="inline-block bg-[var(--pub-green)] text-[var(--pub-cream)] px-6 py-2 rounded-md font-medium hover:bg-[var(--pub-green-dark)] transition-colors">Get Directions</a></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[var(--pub-green)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--pub-gold)] mb-6" style={{ fontFamily: "var(--font-playfair), serif" }}>Join Us for Good Craic</h2>
          <p className="text-xl text-[var(--pub-cream)]/90 mb-8">Whether it is a casual pint after work, a weekend brunch with friends, or a night of live music and trivia - there is always something happening at McLaughlin Pub.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events" className="inline-block bg-[var(--pub-gold)] text-[var(--pub-green-dark)] px-8 py-3 rounded-md font-semibold text-lg hover:bg-[var(--pub-gold-light)] transition-colors">Upcoming Events</Link>
            <Link href="/menu" className="inline-block border-2 border-[var(--pub-cream)] text-[var(--pub-cream)] px-8 py-3 rounded-md font-semibold text-lg hover:bg-[var(--pub-cream)] hover:text-[var(--pub-green)] transition-colors">See Our Menu</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
