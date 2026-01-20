export default function About() {
  return (
    <div className="bg-[var(--pub-cream)]">
      <section className="bg-[var(--pub-green-dark)] text-[var(--pub-cream)] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>About Us</h1>
          <p className="text-lg text-[var(--pub-cream)]/80">A proud Irish heritage in the heart of Port Credit</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8 text-[var(--pub-brown)]">
          <div>
            <h2 className="text-2xl font-bold text-[var(--pub-green)] mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>Our Story</h2>
            <p className="text-lg mb-4">McLaughlin Pub stands at one of Port Credit&apos;s most iconic corners - the intersection of Hurontario Street and Lakeshore Road. This location has been home to Irish hospitality for decades, and we are proud to carry on that tradition.</p>
            <p className="text-lg">Named after the ancient McLaughlin clan of County Donegal, Ireland, our pub honours the rich heritage of Irish culture. The McLaughlins (Mac Lochlainn in Irish) were descendants of the powerful Northern Ui Neill dynasty, and their lineage includes High Kings of Ireland.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[var(--pub-green)] mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>The McLaughlin Legacy</h2>
            <p className="text-lg mb-4">The name McLaughlin means &ldquo;Son of Lochlann&rdquo; - a reference to the Viking lands. Despite this Norse etymology, the McLaughlins were thoroughly Irish, ruling over what is now Counties Donegal, Tyrone, and Derry for centuries.</p>
            <p className="text-lg">High King Domnall Ua Lochlainn reigned from 1083 to 1121 AD, and the clan&apos;s influence on Irish history cannot be overstated. Today, McLaughlin remains one of the most common surnames in Ireland, particularly in the northwest.</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[var(--pub-green)] mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>Port Credit&apos;s Village on the Lake</h2>
            <p className="text-lg mb-4">Port Credit is Mississauga&apos;s charming waterfront village, known for its beautiful marina, vibrant main street, and strong sense of community. We are proud to be part of this neighbourhood, serving locals and visitors alike with authentic Irish hospitality.</p>
            <p className="text-lg">Whether you&apos;re coming in for a quiet pint, a hearty meal, or a night of live music and good craic, you&apos;ll always find a warm welcome at McLaughlin Pub.</p>
          </div>

          <div className="bg-[var(--pub-green)] p-8 rounded-lg text-[var(--pub-cream)]">
            <h2 className="text-2xl font-bold text-[var(--pub-gold)] mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>Our Promise</h2>
            <ul className="space-y-2">
              <li>Authentic Irish food made fresh daily</li>
              <li>Perfectly poured pints, every time</li>
              <li>Live entertainment every weekend</li>
              <li>A warm welcome for all who enter</li>
              <li>Supporting our local Port Credit community</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
