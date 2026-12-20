import BookingForm from '../components/BookingForm.jsx'
import Support from '../components/Support.jsx'
import { CITIES, VEHICLES, FAQS, waLink } from '../data.js'

const Section = ({ id, title, sub, children, dark }) => (
  <section id={id} className={`py-16 ${dark ? 'bg-ink text-white' : ''}`}>
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="max-w-2xl text-3xl font-extrabold md:text-4xl">{title}</h2>
      {sub && <p className={`mt-3 max-w-2xl ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{sub}</p>}
      <div className="mt-8">{children}</div>
    </div>
  </section>
)

const WHY = [
  ['Transparent per-km pricing', 'Rates start at ₹12/km. You see the estimate before you book, with no hidden markups.'],
  ['One-way drops, pay only one side', 'No double fare for the empty return. Ideal for airport, railway and intercity drops.'],
  ['Verified, trained drivers', 'Licensed, police-verified drivers who know the highways of North India.'],
  ['Clean, serviced vehicles', 'Every car is sanitised and checked before each trip. AC works as promised.'],
  ['24 x 7 human support', 'Call or WhatsApp at any hour. A real person answers, not a bot.'],
  ['Instant WhatsApp confirmation', 'Your booking details reach our team on WhatsApp the moment you submit.'],
]
const STEPS = ['Choose trip type, cities, date and vehicle', 'See distance and estimated fare instantly', 'Submit the form and confirm on WhatsApp', 'Driver and car details are shared before pickup']

export default function Home() {
  return (
    <main>
      <section id="book" className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="pt-4">
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">Outstation cabs across North India, booked in a minute.</h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">One-way, round-trip and local rentals in 40 cities from Delhi NCR to Patna. Pick your car, see the fare, confirm on WhatsApp.</p>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-4 text-sm">
              {[['40', 'cities covered'], ['₹12', 'per km, from'], ['24x7', 'support']].map(([a, b]) => <div key={b}><div className="text-3xl font-extrabold text-brand">{a}</div><div className="text-slate-300">{b}</div></div>)}
            </div>
            <ul className="mt-8 space-y-2 text-slate-300">
              <li>Airport, railway station and intercity transfers</li>
              <li>Weddings, pilgrimages and family tours</li>
              <li>Business travel with corporate billing on request</li>
            </ul>
          </div>
          <BookingForm />
        </div>
      </section>

      <Section id="how" title="How Instacab works" sub="Four simple steps from search to pickup.">
        <ol className="grid gap-4 md:grid-cols-4">
          {STEPS.map((s, i) => <li key={s} className="rounded-xl border border-slate-200 p-5"><div className="text-3xl font-extrabold text-brand">{i + 1}</div><p className="mt-2 font-bold">{s}</p></li>)}
        </ol>
      </Section>

      <Section id="fleet" dark title="Our fleet and per-km rates" sub="Choose the vehicle that fits your group and luggage. Rates are per kilometre.">
        <div className="overflow-x-auto rounded-xl border border-white/15">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-white/10"><tr><th className="p-3">Vehicle</th><th>Type</th><th>Seats</th><th>Bags</th><th>Best for</th><th className="pr-3 text-right">Rate</th></tr></thead>
            <tbody>{VEHICLES.map((v) => (
              <tr key={v.name} className="border-t border-white/10"><td className="p-3 font-bold">{v.name}</td><td>{v.type}</td><td>{v.seats}</td><td>{v.bags}</td><td className="text-slate-300">{v.note}</td><td className="pr-3 text-right text-lg font-extrabold text-brand">₹{v.rate}/km</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-400">One-way minimum billing: 130 km. Round trip minimum: 250 km per day. Tolls, state tax, parking and night halt are extra.</p>
      </Section>

      <Section id="oneway" title="One-way cab booking, explained" sub="Travel intercity and pay only for the kilometres between pickup and drop.">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4 text-slate-700">
            <p>A one-way cab takes you from city A to city B without a return journey. Traditional taxis charge for both directions, so you pay for a trip you never take. Instacab bills only the one-way distance, which can cut an outstation fare by up to 40 percent.</p>
            <p>Popular one-way routes include Delhi to Agra, Delhi to Jaipur, Delhi to Haridwar, Lucknow to Varanasi, Chandigarh to Amritsar and Patna to Gaya. We also run drops to airports and railway stations across all 40 cities.</p>
            <p>Book at least 6 hours ahead for best availability. For peak seasons such as weddings and festivals, book 2 to 3 days early.</p>
          </div>
          <ul className="space-y-3 rounded-2xl bg-mist p-6 text-sm">
            <li><b>Included:</b> fuel, driver, base fare and GST.</li>
            <li><b>Extra:</b> tolls, state entry tax, parking and night halt (after 10 PM).</li>
            <li><b>Waiting:</b> first 45 minutes free at pickup; later waiting is charged hourly.</li>
            <li><b>Free cancellation:</b> up to 6 hours before pickup.</li>
            <li><b>Payment:</b> cash, UPI or card to the driver or our team.</li>
          </ul>
        </div>
      </Section>

      <Section id="why" title="Why travellers choose Instacab">
        <div className="grid gap-5 md:grid-cols-3">
          {WHY.map(([t, d]) => <div key={t} className="border-l-4 border-brand pl-4"><h3 className="font-extrabold">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}
        </div>
      </Section>

      <Section id="cities" title="40 cities in North India" sub="Pickup and drop available in every city below, and on routes between them." >
        <div className="flex flex-wrap gap-2">
          {CITIES.map((c) => <span key={c.name} className="rounded-full border border-slate-300 px-3 py-1.5 text-sm font-bold">{c.name}</span>)}
        </div>
      </Section>

      <Section id="faq" title="Frequently asked questions">
        <div className="max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map(([q, a]) => <details key={q} className="py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 text-slate-600">{a}</p></details>)}
        </div>
      </Section>

      <Support />

      <section className="bg-brand py-12 text-center text-white">
        <h2 className="text-3xl font-extrabold">Ready for your next trip?</h2>
        <div className="mt-5 flex justify-center gap-3">
          <a href="#book" className="rounded-lg bg-white px-5 py-3 font-extrabold text-brand">Book a cab</a>
          <a href={waLink('Hi Instacab, I want a quote.')} target="_blank" rel="noreferrer" className="rounded-lg border border-white px-5 py-3 font-extrabold">Get a quote on WhatsApp</a>
        </div>
      </section>
    </main>
  )
}
