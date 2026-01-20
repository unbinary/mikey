export default function Menu() {
  return (
    <div className="bg-[var(--pub-cream)]">
      <section className="bg-[var(--pub-green-dark)] text-[var(--pub-cream)] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair), serif" }}>Our Menu</h1>
          <p className="text-lg text-[var(--pub-cream)]/80">Traditional Irish fare made with love</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[var(--pub-green)] mb-2 border-b-2 border-[var(--pub-gold)] pb-2" style={{ fontFamily: "var(--font-playfair), serif" }}>Breakfast</h2>
          <p className="text-sm text-[var(--pub-brown)]/70 mb-4">Served Saturday and Sunday 9 AM - 12 PM</p>
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Full Irish Breakfast</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Eggs, sausage, rashers, black and white pudding, hash browns, mushrooms, baked beans, fried tomato, toast</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$18</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Irish Eggs Benedict</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Poached eggs, rashers, hollandaise on a toasted English muffin</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$16</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Breakfast Sandwich</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Fried egg, rasher, cheese on a toasted brioche bun</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$12</span>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[var(--pub-green)] mb-2 border-b-2 border-[var(--pub-gold)] pb-2" style={{ fontFamily: "var(--font-playfair), serif" }}>Starters</h2>
          <div className="space-y-4 mt-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Irish Nachos</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Crispy potato wedges topped with cheese, bacon, sour cream, green onions</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$16</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Wings</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">1 lb of crispy wings, choice of sauce: hot, honey garlic, BBQ, salt and vinegar</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$18</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Soup of the Day</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Ask your server for today&apos;s selection</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$8</span>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[var(--pub-green)] mb-2 border-b-2 border-[var(--pub-gold)] pb-2" style={{ fontFamily: "var(--font-playfair), serif" }}>Mains</h2>
          <div className="space-y-4 mt-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Fish and Chips</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Beer-battered Atlantic cod, hand-cut chips, mushy peas, tartar sauce</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$22</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Bangers and Mash</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Irish sausages, creamy mashed potatoes, onion gravy, garden peas</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$19</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Shepherd&apos;s Pie</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Traditional lamb and vegetable filling topped with creamy mashed potatoes</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$18</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Bacon and Cabbage</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Boiled bacon, cabbage, parsley sauce, boiled potatoes</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$20</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Dublin Chicken Burger</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Grilled chicken breast, bacon, cheese, lettuce, tomato, garlic aioli</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$17</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">McLaughlin Burger</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">8 oz beef patty, aged cheddar, bacon, caramelized onions, pub sauce</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$18</span>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[var(--pub-green)] mb-2 border-b-2 border-[var(--pub-gold)] pb-2" style={{ fontFamily: "var(--font-playfair), serif" }}>On Tap</h2>
          <div className="space-y-4 mt-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Guinness</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">The black stuff, perfectly poured</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$9</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Kilkenny</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Irish cream ale</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$8</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Murphy&apos;s</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Irish stout</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$8</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Harp</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Irish lager</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$7</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Smithwick&apos;s</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Irish red ale</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$8</span>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-[var(--pub-brown)]">Strongbow</h3>
                <p className="text-sm text-[var(--pub-brown)]/70">Crisp apple cider</p>
              </div>
              <span className="font-bold text-[var(--pub-green)] ml-4">$7</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
