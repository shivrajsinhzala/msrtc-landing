/**
 * State-level utility guides for Maharashtra — the high-intent informational cluster
 * that captures statewide queries: "msrtc bus timetable", "msrtc bus fare",
 * "msrtc online ticket booking", "msrtc helpline number", "shivshahi bus ticket price",
 * "shivneri bus booking", "msrtc bus pass", and "msrtc parcel cargo booking".
 *
 * Sourced directly from official Maharashtra State Road Transport Corporation (MSRTC) records:
 * - msrtc.maharashtra.gov.in
 * - npublic.msrtcors.com (Official Online Passenger Reservation System)
 * - MSRTC Central Helpline: 1800-22-1250 (24x7 Toll-Free)
 */

export const GUIDES = [
  {
    slug: 'msrtc-helpline-number',
    navLabel: 'MSRTC helpline & customer care',
    title: 'MSRTC Helpline Number 1800-22-1250 — Care & Complaints',
    description: 'MSRTC toll-free helpline 1800-22-1250 for Maharashtra ST bus enquiries, schedules, online booking refunds and passenger complaints, with who to call for what.',
    h1: 'MSRTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">MSRTC 24x7 Statewide Passenger Toll-Free Helpline</p>
        <div class="call-btns"><a href="tel:1800221250">Call 1800-22-1250</a></div>
      </div>
      <p>The primary statewide contact number for Maharashtra State Road Transport Corporation (MSRTC / ST Mahamandal) — covering bus timings, delays, cancellations, ticket refunds, and general grievances across Maharashtra — is the toll-free <a href="tel:1800221250">1800-22-1250</a>, available 24 hours a day, 7 days a week.</p>
      
      <h2>Which contact desk to use for what</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Desk / Channel</th></tr>
        <tr><td>Statewide 24x7 bus enquiry & complaints</td><td><a href="tel:1800221250">1800-22-1250</a> (Toll-Free)</td></tr>
        <tr><td>Online ticket booking & payment support</td><td><a href="tel:1800221250">1800-22-1250</a> or the support details on <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">the reservation portal</a></td></tr>
        <tr><td>Mumbai Central bus stand enquiry</td><td><a href="tel:02223024074">022-23024074</a></td></tr>
        <tr><td>Pune Swargate bus stand enquiry</td><td><a href="tel:02024449980">020-24449980</a></td></tr>
        <tr><td>Specific bus depot or station platform enquiry</td><td>See that station's directory page below</td></tr>
      </table>

      <h2>How to file an MSRTC bus complaint or claim refund</h2>
      <p>For service issues, conductor overcharging, bus breakdown, or ticket cancellation refunds:</p>
      <ol>
        <li><strong>Call Central Customer Care:</strong> Dial <a href="tel:1800221250">1800-22-1250</a> and keep your Ticket Number or PNR ready.</li>
        <li><strong>Official Web Portal:</strong> Submit an online grievance through the grievance portal on <a href="https://msrtc.maharashtra.gov.in" target="_blank" rel="noopener">msrtc.maharashtra.gov.in</a>.</li>
        <li><strong>Station Master Office:</strong> If you are physically at a bus terminal, record your complaint in the official Complaint Register available at the Station Master's room.</li>
      </ol>
      <p>For inquiries tied to a specific terminal, check the direct counter phone numbers in our <a href="/stations">Maharashtra ST bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the MSRTC 24x7 toll-free customer care number?', a: 'The statewide MSRTC toll-free passenger helpline is 1800-22-1250, operated 24x7 across Maharashtra for bus enquiries, refunds, and complaints.' },
      { q: 'What is the phone number of Mumbai Central MSRTC bus depot?', a: 'The inquiry phone number for Mumbai Central ST Bus Depot is 022-23024074.' },
      { q: 'What is the Pune Swargate ST bus stand phone number?', a: 'The direct inquiry desks at Swargate Bus Station are 020-24449980 and 020-24441591.' },
      { q: 'How do I request a refund for a cancelled MSRTC ticket?', a: 'Tickets booked online can be cancelled directly on npublic.msrtcors.com or the official mobile app. For payment or transaction issues, call 1800-22-1250 and keep your PNR ready.' },
    ],
  },
  {
    slug: 'msrtc-bus-fare',
    navLabel: 'MSRTC bus fare & concessions',
    title: 'MSRTC Bus Fare 2026: Revised Ticket Rates & Stage Chart',
    description: 'Check 2026 MSRTC bus fares after the July 2026 13.56% revision: Ordinary, Hirkani, Shivshahi AC & Shivneri per-stage rates, popular route fares & concessions.',
    h1: 'MSRTC Bus Fare 2026: Revised Ticket Rates, Per-Stage Chart &amp; Route Prices',
    bodyHtml: `
      <p>Maharashtra State Road Transport Corporation (MSRTC / ST Mahamandal) sets ticket prices using a regulated <strong>6 km stage-based tariff</strong> approved by the Maharashtra State Transport Authority. Your final ticket price depends on the distance stages covered, bus class (Ordinary Lal Pari, Hirkani, Shivshahi AC, Shivneri, or e-Shivneri), applicable highway tolls, and government concessions.</p>

      <h2>July 2026 MSRTC Fare Revision (13.56% Hike)</h2>
      <p>Effective <strong>18 July 2026</strong>, the State Transport Authority approved a <strong>13.56% MSRTC bus fare revision</strong> across Maharashtra, while withdrawing the earlier 10% seasonal surcharge (<a href="https://www.freepressjournal.in/mumbai/maharashtra-approves-1356-msrtc-bus-fare-hike-effective-july-18" target="_blank" rel="noopener noreferrer">PTI via Free Press Journal</a>). Stage fares are calculated per 6 km block and rounded to the nearest ₹5, plus applicable expressway or bridge tolls.</p>

      <h2>MSRTC Per-Stage Fare Chart (Effective 18 July 2026)</h2>
      <table>
        <tr><th>MSRTC Bus Class</th><th>Seating &amp; Comfort</th><th>Revised Per-Stage Rate (per 6 km)</th></tr>
        <tr><td><strong>Parivartan / Lal Pari (Ordinary)</strong></td><td>Standard 3×2 non-AC red ST bus; district, intercity &amp; rural network</td><td><strong>₹11.40 / stage</strong></td></tr>
        <tr><td><strong>Hirkani / Asiad (Semi-Luxury)</strong></td><td>Non-AC 2×2 pushback seating; faster intercity express stops</td><td><strong>₹13.65 / stage</strong></td></tr>
        <tr><td><strong>Shivshahi AC Seater</strong></td><td>Air-conditioned 2×2 luxury coach with air suspension &amp; charging ports</td><td><strong>₹14.20 / stage</strong></td></tr>
        <tr><td><strong>Shivshahi AC Sleeper</strong></td><td>Air-conditioned 2×1 overnight sleeper coach for long corridors</td><td><strong>₹15.35 / stage</strong></td></tr>
        <tr><td><strong>Shivneri &amp; e-Shivneri (AC Volvo / Electric)</strong></td><td>Flagship non-stop AC coaches on Mumbai–Pune Expressway &amp; Pune–Kolhapur</td><td><strong>₹21.25 / stage</strong> (Dadar–Swargate ₹615)</td></tr>
      </table>

      <h2>Popular Maharashtra Route 2026 Indicative Fares</h2>
      <p>Representative one-way MSRTC fares on high-demand corridors (portal-checked in December 2026 on <code>npublic.msrtcors.com</code> and updated for the July 2026 revision; confirm exact fare for your boarding stand before booking):</p>
      <table>
        <tr><th>Route Corridor</th><th>Ordinary (Lal Pari)</th><th>Semi-Luxury / Shivshahi AC</th><th>Shivneri / Sleeper</th><th>Timetable</th></tr>
        <tr><td><strong>Mumbai (Dadar) ⇄ Pune (Swargate)</strong></td><td>₹315</td><td>~₹460 (Shivshahi)</td><td>₹615 (Shivneri / e-Shivneri)</td><td><a href="/routes/mumbai-to-pune-bus-time-table">Timings</a></td></tr>
        <tr><td><strong>Pune ⇄ Kolhapur</strong></td><td>₹455</td><td>₹540 (Hirkani) / ₹570 (Shivshahi)</td><td>₹620 (Shivneri) / ₹630 (e-Shivai)</td><td><a href="/routes/pune-to-kolhapur-bus-time-table">Timings</a></td></tr>
        <tr><td><strong>Pune ⇄ Shirdi</strong></td><td>₹390–₹405</td><td>₹470 (Hirkani) / ₹485 (Shivshahi)</td><td>₹535–₹595 (Sleeper)</td><td><a href="/routes/pune-to-shirdi-bus-time-table">Timings</a></td></tr>
        <tr><td><strong>Mumbai ⇄ Nashik</strong></td><td>₹330</td><td>₹410 (Shivshahi AC)</td><td>—</td><td><a href="/routes/mumbai-to-nashik-bus-time-table">Timings</a></td></tr>
        <tr><td><strong>Solapur ⇄ Pune</strong></td><td>₹480</td><td>₹595 (Shivshahi AC)</td><td>—</td><td><a href="/routes/solapur-to-pune-bus-time-table">Timings</a></td></tr>
        <tr><td><strong>Pune ⇄ Chhatrapati Sambhajinagar</strong></td><td>₹455</td><td>₹570 (Shivshahi AC)</td><td>—</td><td><a href="/routes/pune-to-aurangabad-bus-time-table">Timings</a></td></tr>
        <tr><td><strong>Nagpur ⇄ Pune</strong></td><td>₹1,355</td><td>₹1,690 (Shivshahi Seater)</td><td>₹1,825 (Shivshahi Sleeper)</td><td><a href="/routes/nagpur-to-pune-bus-time-table">Timings</a></td></tr>
      </table>

      <h2>MSRTC Fare Concessions &amp; NCMC Smart Card Note</h2>
      <p>Eligible passengers travelling within Maharashtra receive statutory fare discounts across Parivartan Ordinary, Hirkani, and Shivshahi buses:</p>
      <ul>
        <li><strong>Women (Mahila Samman Yojana):</strong> <strong>50% fare discount</strong> on all standard MSRTC buses within Maharashtra. Note: the last date for women and senior citizens to get the MSRTC NCMC Smart Card is now <strong>31 March 2027</strong>; see our <a href="/blog/msrtc-ncmc-card-women-concession-deadline">MSRTC NCMC card deadline guide</a>.</li>
        <li><strong>Senior Citizens 75+ (Amrit Varishtha Nagrik Yojana):</strong> <strong>100% free travel</strong> across MSRTC buses within Maharashtra (with valid NCMC card / age proof).</li>
        <li><strong>Senior Citizens (65–74 Years):</strong> <strong>50% fare concession</strong> on eligible buses.</li>
        <li><strong>Students &amp; Divyangjan:</strong> Up to <strong>66.67% subsidized monthly student passes</strong> and up to <strong>75% discount</strong> for certified Divyangjan passengers.</li>
      </ul>
      <p>For the full eligibility table and application steps, read our <a href="/msrtc-bus-pass-concessions-students-senior-citizens">MSRTC Bus Pass &amp; Concessions 2026 Guide</a> or try the interactive <a href="/msrtc-bus-fare-calculator">MSRTC Bus Fare &amp; Pass Calculator</a>.</p>

      <h2>How to Check Exact Live Fares Before Travelling</h2>
      <p>Point-to-point ticket prices vary slightly by exact boarding stand (for example, Dadar East vs Thane CBS or Swargate vs Shivajinagar) and toll updates. Check live fares on <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a> or follow our <a href="/msrtc-online-ticket-booking">MSRTC online ticket booking guide</a>. For route-wise schedules, browse the <a href="/routes">Maharashtra ST route directory</a> or call the 24×7 helpline at <a href="tel:1800221250">1800-22-1250</a>.</p>`,
    faq: [
      { q: 'What are the revised MSRTC per-stage bus fare rates in 2026?', a: 'After the 13.56% fare revision effective 18 July 2026, MSRTC per-stage (6 km) rates are ₹11.40 for Ordinary (Lal Pari), ₹13.65 for Semi-Luxury (Hirkani), ₹14.20 for Shivshahi AC Seater, ₹15.35 for Shivshahi AC Sleeper, and ₹21.25 for Shivneri.' },
      { q: 'How much is a Mumbai to Pune MSRTC Shivneri and Ordinary bus ticket in 2026?', a: 'Checked on npublic.msrtcors.com in December 2026, Mumbai Dadar to Pune Swargate costs ₹315 for Ordinary Lal Pari and ₹615 for AC Shivneri / e-Shivneri. Shivshahi AC is approximately ₹460.' },
      { q: 'How does the Mahila Samman 50% discount work on MSRTC fares?', a: 'Under the Mahila Samman Yojana, women passengers pay 50% of the standard fare within Maharashtra across Parivartan, Hirkani, and Shivshahi buses. The last date to get the MSRTC NCMC Smart Card for this concession has been extended to 31 March 2027.' },
      { q: 'Is MSRTC bus travel completely free for senior citizens?', a: 'Yes, senior citizens aged 75 and above travel 100% free within Maharashtra under the Amrit Varishtha Nagrik Yojana. Senior citizens aged 65 to 74 receive a 50% fare concession.' },
      { q: 'How much more does a Shivshahi AC bus cost than a Lal Pari Ordinary bus?', a: 'At ₹14.20 per 6 km stage versus ₹11.40 for Ordinary Lal Pari, a Shivshahi AC seater ticket typically costs about 25% to 35% more than an Ordinary bus ticket for the same distance, plus applicable AC tolls.' },
      { q: 'Why does the online fare sometimes differ from an older fare table?', a: 'MSRTC revised fares by +14.95% in January 2025 and +13.56% on 18 July 2026, and exact boarding stands (such as Dadar East vs Thane CBS) change stage counts and tolls. Always check npublic.msrtcors.com for live fares.' },
    ],
  },
  {
    slug: 'msrtc-online-ticket-booking',
    navLabel: 'MSRTC online ticket booking',
    title: 'MSRTC Online Ticket Booking 2026: npublic.msrtcors.com & App',
    description: 'Step-by-step MSRTC online ticket booking on npublic.msrtcors.com & mobile app: station codes, seat selection, Mahila Samman 50% discount & cancellation slabs.',
    h1: 'MSRTC Online Ticket Booking 2026: Official Portal, Mobile App &amp; Cancellation Guide',
    bodyHtml: `
      <p>Maharashtra State Road Transport Corporation (MSRTC) provides advance online seat reservation for Ordinary Express, Hirkani, Shivshahi AC (Seater &amp; Sleeper), Shivneri Volvo, e-Shivneri, and e-Shivai buses through its official portal <strong>npublic.msrtcors.com</strong> and the <strong>MSRTC Bus Reservation</strong> mobile app.</p>

      <h2>Official MSRTC Booking Channels</h2>
      <ul>
        <li><strong>Official Reservation Portal:</strong> Book directly on <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a> (also linked from <a href="https://msrtc.maharashtra.gov.in" target="_blank" rel="noopener">msrtc.maharashtra.gov.in</a>).</li>
        <li><strong>Official Mobile App:</strong> Download the <em>MSRTC Bus Reservation</em> app on Google Play Store (Android) or Apple App Store (iOS).</li>
        <li><strong>Bus Stand Reservation Counters:</strong> Advance and current counter tickets are issued at all major depots — find your local counter phone number in our <a href="/stations">Maharashtra ST bus station directory</a>.</li>
      </ul>

      <h2>Step-by-Step MSRTC Online Ticket Booking Process</h2>
      <ol>
        <li><strong>Open the Official Portal or App:</strong> Go to <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a> or launch the MSRTC Bus Reservation app. Avoid searching between 12:00 AM and 12:10 AM when daily server maintenance briefly pauses lookups.</li>
        <li><strong>Enter Exact Station Names / Codes:</strong> Type the official MSRTC stand name rather than just the city name — for example, use <code>DADAR EAST</code> (Mumbai), <code>SWARGATE</code> or <code>NEW SHIVAJI NAGAR PUNE</code> (<code>SNGR</code>), <code>THANE CBS</code>, <code>NASIK</code>, or <code>SRDI</code> (Shirdi).</li>
        <li><strong>Choose Date &amp; Filter Bus Class:</strong> Select your travel date and filter by Ordinary, Semi-Luxury (Hirkani), AC Shivshahi, Shivshahi Sleeper, or AC Shivneri / e-Shivneri. <em>Tip:</em> Short-distance corridors (such as Nashik–Shirdi or Mumbai Central–Nashik) often show zero reservable buses online and are boarded via current stand tickets.</li>
        <li><strong>Select Seats &amp; Concession Option:</strong> Pick seats from the live layout (ladies quota seats are highlighted). Select the <strong>Mahila Samman (50%)</strong> or <strong>Senior Citizen</strong> concession if eligible — remember to carry your <a href="/blog/msrtc-ncmc-card-women-concession-deadline">MSRTC NCMC Smart Card</a> or QR receipt on board for conductor verification.</li>
        <li><strong>Pay Online Securely:</strong> Complete payment via UPI (PhonePe, Google Pay, Paytm, BHIM), debit/credit card, or net banking.</li>
        <li><strong>Save Your PNR &amp; E-Ticket:</strong> You will receive an SMS with your PNR and a downloadable PDF e-ticket. Show the SMS or PDF on your phone along with a valid original photo ID (Aadhaar, Voter ID, Driving Licence, or Passport) — no paper printout is needed.</li>
      </ol>

      <h2>MSRTC E-Ticket Cancellation &amp; Refund Charge Slabs</h2>
      <p>Online tickets booked on <code>npublic.msrtcors.com</code> or the MSRTC app can be cancelled online before departure. Standard MSRTC cancellation deduction slabs (verify the live policy shown on the portal before confirming cancellation):</p>
      <table>
        <tr><th>Cancellation Time Before Departure</th><th>Standard Deduction</th><th>Approximate Base Fare Refund</th></tr>
        <tr><td><strong>24 hours or more before departure</strong></td><td>10% of base fare</td><td>~90% refunded</td></tr>
        <tr><td><strong>12 to 24 hours before departure</strong></td><td>25% of base fare</td><td>~75% refunded</td></tr>
        <tr><td><strong>4 to 12 hours before departure</strong></td><td>50% of base fare</td><td>~50% refunded</td></tr>
        <tr><td><strong>Less than 4 hours before departure / No-show</strong></td><td>100% (No refund)</td><td>No refund</td></tr>
      </table>
      <p><em>Note:</em> Online reservation / convenience charges and applicable GST are non-refundable. Approved refunds are credited back to the original UPI ID, card, or bank account within 5–7 working days. For stuck payments or failed transactions, call the 24×7 MSRTC helpline at <a href="tel:1800221250">1800-22-1250</a> with your PNR or transaction ID.</p>

      <h2>Related Guides for Booking &amp; Fares</h2>
      <ul>
        <li><a href="/msrtc-bus-fare">MSRTC Bus Fare 2026 Chart</a> — per-stage rates &amp; popular route ticket prices.</li>
        <li><a href="/shivneri-volvo-bus-timings-booking-fare">Shivneri &amp; e-Shivneri Booking Guide</a> — 24×7 Mumbai–Pune Expressway AC buses.</li>
        <li><a href="/shivshahi-bus-ticket-price-time-table">Shivshahi AC Seater &amp; Sleeper Guide</a> — timings, fares &amp; route schedules.</li>
        <li><a href="/msrtc-bus-pass-concessions-students-senior-citizens">MSRTC Bus Pass &amp; Concessions</a> — Women 50%, 75+ free travel &amp; NCMC card rules.</li>
      </ul>`,
    faq: [
      { q: 'What is the official website for MSRTC online ticket booking?', a: 'The official MSRTC online reservation engine is npublic.msrtcors.com, also accessible from msrtc.maharashtra.gov.in and the official MSRTC Bus Reservation app on Android and iOS.' },
      { q: 'Why does npublic.msrtcors.com show "No buses found" for my route?', a: 'Two common reasons: either the stand name did not match MSRTC codes (try DADAR EAST, SWARGATE, NEW SHIVAJI NAGAR PUNE, THANE CBS, NASIK, or SRDI), or the route is a short-distance corridor that only sells current counter tickets at the bus stand. Also avoid searching between 12:00 AM and 12:10 AM.' },
      { q: 'What are the MSRTC online ticket cancellation charges?', a: 'Under standard MSRTC e-ticket rules, cancelling 24+ hours before departure deducts 10%, 12–24 hours deducts 25%, 4–12 hours deducts 50%, and under 4 hours before departure is non-refundable. Always check the live slab on npublic.msrtcors.com when cancelling.' },
      { q: 'Can I book a 50% Mahila Samman women concession ticket online?', a: 'Yes, you can select the Mahila Samman concession while booking on npublic.msrtcors.com or the MSRTC app. Carry your MSRTC NCMC Smart Card (or QR registration receipt) and Aadhaar on board, because conductors verify eligibility on the bus.' },
      { q: 'Is a printed ticket mandatory for MSRTC online bookings?', a: 'No. The official SMS containing your PNR or the PDF e-ticket on your smartphone, shown together with an original government photo ID (Aadhaar, Driving Licence, Voter ID, or Passport), is accepted by MSRTC conductors.' },
      { q: 'What if money is deducted during MSRTC booking but no ticket is generated?', a: 'Wait 15–30 minutes and check your booking history or SMS. If no PNR is generated, failed transactions typically auto-refund within 5–7 working days; keep your payment reference and call 1800-22-1250 if it does not credit back.' },
    ],
  },
  {
    slug: 'msrtc-bus-timetable',
    navLabel: 'MSRTC bus timetable & schedules',
    title: 'MSRTC Bus Timetable: Maharashtra ST Schedule & Timings',
    description: 'MSRTC bus timetable guide: indicative departure frequencies for Shivneri, Shivshahi and Ordinary buses from Mumbai, Pune, Nashik, Shirdi and Nagpur.',
    h1: 'MSRTC bus timetable & Maharashtra ST bus schedule guide',
    bodyHtml: `
      <p>Maharashtra State Road Transport Corporation (MSRTC) is one of the largest public road transport undertakings in India, with over 14,000 buses and more than 55 lakh daily passengers (<a href="https://www.freepressjournal.in/mumbai/maharashtra-approves-1356-msrtc-bus-fare-hike-effective-july-18" target="_blank" rel="noopener noreferrer">PTI, July 2026</a>). This guide gives indicative frequencies on major corridors for planning. For exact departures, search your date on the official portal.</p>
      <p>Already waiting? See <a href="/msrtc-bus-tracking">how to track the bus live</a>.</p>

      <h2>Key Intercity Travel Corridors & Schedules</h2>
      <table>
        <tr><th>Corridor</th><th>Primary Service Type</th><th>Indicative Frequency</th><th>Average Travel Time</th></tr>
        <tr><td><strong>Pune ⇄ Mumbai</strong></td><td>Shivneri Volvo &amp; E-Shivneri</td><td>Every 15 to 20 minutes (24x7)</td><td>3 to 3.5 hrs via Expressway</td></tr>
        <tr><td><strong>Pune ⇄ Nashik</strong></td><td>Shivshahi AC &amp; Hirkani</td><td>Every 30 to 45 minutes</td><td>4.5 to 5 hrs via NH-60</td></tr>
        <tr><td><strong>Mumbai ⇄ Shirdi</strong></td><td>Shivshahi AC &amp; Ordinary</td><td>Hourly departures (morning &amp; night)</td><td>5 to 6 hrs via Samruddhi / Kasara</td></tr>
        <tr><td><strong>Pune ⇄ Shirdi</strong></td><td>Ordinary Express &amp; Shivshahi</td><td>Every 30 to 40 minutes</td><td>4 to 4.5 hrs via Ahmednagar</td></tr>
        <tr><td><strong>Pune ⇄ Kolhapur</strong></td><td>Shivneri &amp; Shivshahi AC</td><td>Every 20 to 30 minutes</td><td>4.5 to 5.5 hrs via NH-48</td></tr>
        <tr><td><strong>Nagpur ⇄ Amravati</strong></td><td>Ordinary &amp; Shivshahi AC</td><td>Every 15 to 20 minutes</td><td>2.5 to 3.5 hrs via NH-53</td></tr>
        <tr><td><strong>Pune ⇄ Solapur</strong></td><td>Parivartan Ordinary &amp; Shivshahi</td><td>Every 30 minutes</td><td>4.5 to 5.5 hrs via NH-65</td></tr>
      </table>

      <h2>How MSRTC Bus Timetables Are Organized</h2>
      <p>MSRTC schedules are arranged into three operational tiers:</p>
      <ul>
        <li><strong>Non-Stop Point-to-Point Express (Point-to-Point):</strong> High-speed direct services like the Dadar–Swargate Shivneri that do not pick up local passengers en route.</li>
        <li><strong>Rapid Intercity Ordinary (जलद / Express):</strong> Inter-district buses connecting major taluka and district headquarters with designated stops at division depots.</li>
        <li><strong>Rural & Village Services (मुक्कामी / Ordinary):</strong> Essential passenger services providing connectivity to remote rural villages and farming centers.</li>
      </ul>

      <h2>Check Specific Route Timetables</h2>
      <p>For indicative first and last departures, fares and counter enquiry numbers on any corridor, explore our <a href="/routes">Maharashtra Route Timetables Directory</a>.</p>`,
    faq: [
      { q: 'How frequent are Shivneri buses between Pune and Mumbai?', a: 'Shivneri and E-Shivneri buses run round-the-clock every 15 to 20 minutes between Pune (Swargate, Railway Station, Wakad) and Mumbai (Dadar, Borivali, Thane).' },
      { q: 'What time is the first MSRTC bus from Pune to Shirdi?', a: 'Our indicative listing shows the first Pune to Shirdi departure around 05:00 AM. Confirm the exact time and departure stand on the MSRTC portal or helpline.' },
      { q: 'Where can I find Marathi ST bus timetable (एसटी बस वेळापत्रक)?', a: 'Detailed schedules in both English and Marathi keywords are cataloged on our Maharashtra routes directory and the official MSRTC mobile app.' },
      { q: 'Do MSRTC night buses run between major cities?', a: 'Yes, overnight ordinary express, Shivshahi, and sleeper buses operate continuously on routes such as Mumbai to Kolhapur, Pune to Nagpur, and Mumbai to Ratnagiri.' },
    ],
  },
  {
    slug: 'shivshahi-bus-ticket-price-time-table',
    navLabel: 'Shivshahi bus timings, ticket price & PDF',
    title: 'Shivshahi Bus Timings MSRTC, 2026 Ticket Price & PDF Guide',
    description: 'Check MSRTC Shivshahi AC bus timings, 2026 seater & sleeper ticket prices, depot timetable PDF access, online booking steps & 50% Mahila Samman discount.',
    h1: 'MSRTC Shivshahi Bus Timings, 2026 Ticket Price & Timetable PDF Guide',
    bodyHtml: `
      <p><strong>MSRTC Shivshahi</strong> (शिवशाही बस) is Maharashtra State Transport's air-conditioned intercity bus service connecting Pune, Mumbai, Nagpur, Solapur, Kolhapur, Nashik, and Chhatrapati Sambhajinagar. Below you will find quick-answer Shivshahi bus timings, 2026 revised seater and sleeper fares, how to access MSRTC timetable PDFs, and step-by-step online booking instructions.</p>

      <h2>Quick Answer: MSRTC Shivshahi Bus Timings &amp; 2026 Fares</h2>
      <p>Most intercity Shivshahi AC buses run from <strong>05:00 AM to 11:30 PM</strong> (with overnight sleepers departing between <strong>06:00 PM and 10:30 PM</strong>). Under the 18 July 2026 MSRTC fare revision, Shivshahi seater tariffs are calculated at ₹14.20 per 6 km stage and Shivshahi sleeper at ₹15.35 per stage.</p>
      <table>
        <tr><th>Corridor</th><th>First / Last Bus</th><th>Frequency</th><th>Indicative 2026 Fare</th><th>Duration</th></tr>
        <tr><td><strong><a href="/routes/pune-to-solapur-bus-time-table">Pune ⇄ Solapur</a></strong></td><td>05:30 AM – 11:00 PM</td><td>Every 45–60 mins</td><td>₹595</td><td>~5 hrs</td></tr>
        <tr><td><strong><a href="/routes/pune-to-nagpur-bus-time-table">Pune ⇄ Nagpur</a></strong></td><td>04:30 PM – 09:30 PM</td><td>Evening departures</td><td>₹1,690 (Seater) / ₹1,825 (Sleeper)</td><td>~13–14 hrs</td></tr>
        <tr><td><strong><a href="/routes/mumbai-to-nashik-bus-time-table">Mumbai ⇄ Nashik</a></strong></td><td>05:00 AM – 11:00 PM</td><td>Every 30–45 mins</td><td>₹410</td><td>~4.5 hrs</td></tr>
        <tr><td><strong><a href="/routes/pune-to-kolhapur-bus-time-table">Pune ⇄ Kolhapur</a></strong></td><td>05:00 AM – 11:30 PM</td><td>Every 30 mins</td><td>₹570</td><td>~5 hrs</td></tr>
        <tr><td><strong><a href="/routes/mumbai-to-shirdi-bus-time-table">Mumbai ⇄ Shirdi</a></strong></td><td>05:30 AM – 10:30 PM</td><td>Hourly (check live slots)</td><td>₹580</td><td>~5.5 hrs</td></tr>
        <tr><td><strong><a href="/routes/pune-to-aurangabad-bus-time-table">Pune ⇄ Chhatrapati Sambhajinagar</a></strong></td><td>05:00 AM – 11:45 PM</td><td>Every 45 mins</td><td>₹570</td><td>~5 hrs</td></tr>
      </table>

      <h2>MSRTC Shivshahi Bus Timings PDF &amp; Live Timetable</h2>
      <p>MSRTC does not publish a single statewide <strong>Shivshahi bus timings PDF</strong> because AC coach schedules change by depot roster and season. To get an up-to-date timetable or printable PDF for your route:</p>
      <ol>
        <li><strong>Live Departure List (Most Accurate):</strong> Open <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a>, enter your origin stand (e.g., <em>SWARGATE</em>, <em>NEW SHIVAJI NAGAR PUNE</em>, <em>DADAR EAST</em>), destination, and date, then filter by <strong>AC Shivshahi</strong> or <strong>Shivshahi Sleeper</strong>.</li>
        <li><strong>Save as PDF:</strong> On mobile or desktop, use your browser's <em>Print → Save as PDF</em> option on the search results or on our <a href="/routes">MSRTC route timetable pages</a> to keep an offline copy.</li>
        <li><strong>Official Division Notices:</strong> Seasonal festival and depot timetable circulars are posted on <a href="https://msrtc.maharashtra.gov.in" target="_blank" rel="noopener">msrtc.maharashtra.gov.in</a>. You can also verify today's platform departure by calling the 24×7 helpline <strong>1800-22-1250</strong>.</li>
      </ol>

      <h2>Shivshahi Bus Features &amp; Amenities</h2>
      <ul>
        <li><strong>Seating Configuration:</strong> 2×2 luxury reclining pushback seats with ample legroom.</li>
        <li><strong>Air Suspension:</strong> Smooth, vibration-free ride on national and state highways.</li>
        <li><strong>Passenger Utilities:</strong> Individual mobile charging sockets, reading lamps, and digital route displays.</li>
        <li><strong>Shivshahi Sleeper Coaches:</strong> 2×1 AC sleeper layout available on long-distance overnight routes (e.g., Pune–Nagpur, Mumbai–Kolhapur).</li>
      </ul>

      <h2>Shivshahi Bus Booking Online Step-by-Step</h2>
      <ol>
        <li>Visit the official booking portal <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a> or the MSRTC Bus Reservation app.</li>
        <li>Select origin, destination, and travel date. Filter bus type by selecting <strong>AC Shivshahi</strong>.</li>
        <li>Choose preferred seats or sleeper berths on the interactive seat chart.</li>
        <li>Enter passenger details. Female passengers can avail the <strong>50% Mahila Samman concession</strong> on eligible Maharashtra routes.</li>
        <li>Pay via UPI, credit/debit card, or net banking and receive your instant digital SMS/PDF ticket.</li>
      </ol>`,
    faq: [
      { q: 'Where can I download the MSRTC Shivshahi bus timings PDF?', a: 'MSRTC updates Shivshahi schedules by depot roster rather than issuing one statewide PDF. Check live daily timings on npublic.msrtcors.com by filtering for AC Shivshahi, or save any route timetable page on this site as a PDF via your browser print menu.' },
      { q: 'How do I complete Shivshahi bus booking online?', a: 'Visit npublic.msrtcors.com or the MSRTC Bus Reservation mobile app, enter your origin, destination, and date, filter by AC Shivshahi or Shivshahi Sleeper, select seats, and pay via UPI or card.' },
      { q: 'How much is a Shivshahi bus ticket from Nagpur to Pune?', a: 'Shivshahi seater ticket price from Nagpur to Pune is approximately ₹1,690, while Shivshahi AC Sleeper fare is around ₹1,825 under the 18 July 2026 fare revision. Fares vary depending on route stages and toll revisions.' },
      { q: 'Is Mahila Samman 50% discount applicable on Shivshahi buses?', a: 'Yes, female passengers travelling within Maharashtra state borders receive a 50% fare concession on MSRTC Shivshahi AC buses under the Mahila Samman Yojana.' },
      { q: 'What is the ticket price for Solapur to Pune Shivshahi bus?', a: 'The indicative ticket price for an AC Shivshahi bus from Solapur to Pune is approximately ₹595 under the 18 July 2026 fare revision.' },
      { q: 'Can I book Shivshahi sleeper seats online?', a: 'Yes, advance reservation for both Shivshahi 2x2 seater and 2x1 sleeper coaches is available on npublic.msrtcors.com and the MSRTC Bus Reservation mobile app.' },
    ],
  },
  {
    slug: 'shivneri-volvo-bus-timings-booking-fare',
    updated: '2027-01-02',
    navLabel: 'Shivneri bus booking, timings & fares',
    title: 'Shivneri Bus Booking: Fare, Timings & Bus Stops (2027)',
    description: 'Shivneri bus booking online: Dadar–Pune ₹590 or ₹615, Thane from ₹590, Borivali ₹705, Kolhapur ₹620. Timings, the right stand names and booking steps.',
    h1: 'Shivneri bus booking: fares, timings and the right stand to choose',
    bodyHtml: `
      <p>You can book a <strong>Shivneri</strong> (शिवनेरी) seat on MSRTC's own site, <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a>. A seat between Mumbai and Pune costs <strong>₹590 to ₹705</strong>, depending on which stand you use. We checked every fare and time below on that site on 2 January 2027, for travel on Wednesday 6 January 2027.</p>

      <h2>Shivneri fares and first and last bus</h2>
      <table>
        <tr><th>Route</th><th>Fare</th><th>First and last</th><th>Buses</th></tr>
        <tr><td><strong><a href="/routes/dadar-to-pune-bus-time-table">Dadar → Swargate</a></strong></td><td>₹615</td><td>5:00&nbsp;AM<br>10:30&nbsp;PM</td><td>33</td></tr>
        <tr><td><strong>Swargate → Dadar</strong></td><td>₹615</td><td>5:00&nbsp;AM<br>10:30&nbsp;PM</td><td>37</td></tr>
        <tr><td><strong>Dadar → Pune Station</strong></td><td>₹590</td><td>5:15&nbsp;AM<br>11:01&nbsp;PM</td><td>52</td></tr>
        <tr><td><strong>Pune Station → Dadar</strong></td><td>₹590</td><td>5:15&nbsp;AM<br>11:01&nbsp;PM</td><td>50+</td></tr>
        <tr><td><strong><a href="/routes/thane-to-pune-bus-time-table">Thane → Swargate</a></strong></td><td>₹615</td><td>5:00&nbsp;AM<br>10:30&nbsp;PM</td><td>43</td></tr>
        <tr><td><strong>Swargate → Thane</strong></td><td>₹590</td><td>5:00&nbsp;AM<br>10:30&nbsp;PM</td><td>43</td></tr>
        <tr><td><strong>Borivali → Swargate</strong></td><td>₹705</td><td>5:00&nbsp;AM<br>7:45&nbsp;PM</td><td>33</td></tr>
        <tr><td><strong>Swargate → Borivali</strong></td><td>₹705</td><td>5:00&nbsp;AM<br>7:45&nbsp;PM</td><td>30</td></tr>
        <tr><td><strong><a href="/routes/pune-to-kolhapur-bus-time-table">Swargate → Kolhapur</a></strong></td><td>₹620</td><td>5:00&nbsp;AM<br>11:30&nbsp;PM</td><td>13</td></tr>
        <tr><td><strong>Kolhapur → Swargate</strong></td><td>₹620</td><td>5:30&nbsp;AM<br>4:00&nbsp;PM</td><td>13</td></tr>
      </table>
      <p>These are the buses open for online booking on one weekday. Times change by date, so search your own day before you travel. Women pay half on Shivneri within Maharashtra; see the <a href="/msrtc-bus-pass-concessions-students-senior-citizens">concession and card rules</a>.</p>

      <h2>Going to Pune? Station or Swargate</h2>
      <p>From Dadar you can choose either. <strong>Pune Station</strong> is ₹25 cheaper, has more buses (52 against 33) and is listed 15 minutes quicker, at 3 h 15 min. Choose <strong>Swargate</strong> if you are going to the south side of the city or changing to a Satara or Kolhapur bus.</p>

      <h2>How to book a Shivneri bus online</h2>
      <ol>
        <li>Open <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a>. Type the stand name and pick it from the list that drops down. If you only type it, the search will not run.</li>
        <li>Choose the travel date and press <strong>Search</strong>.</li>
        <li>Look for <strong>AC-SHIVNERI</strong> in the results. On the Kolhapur route the same service is listed as <strong>AJ-SHIVNERI</strong>. Cheaper Ordinary and Semi Luxury buses are mixed into the same list.</li>
        <li>Press <strong>Select Trip</strong>, choose your seat, then fill in the passenger details and pay.</li>
        <li>Keep the ticket message and a photo ID with you for the journey.</li>
      </ol>
      <p>New to the site, or did a payment fail? Our <a href="/msrtc-online-ticket-booking">MSRTC online booking guide</a> covers login, cancellation and refunds.</p>

      <h2>Stand names that work on the booking site</h2>
      <p>Choosing a similar name is the usual reason for an empty result.</p>
      <table>
        <tr><th>You want</th><th>Choose this</th><th>Code</th></tr>
        <tr><td><strong>Dadar</strong></td><td>DADAR EAST, MUMBAI (not Dadar West)</td><td>DDRE</td></tr>
        <tr><td><strong>Thane</strong></td><td>THANE VANDANA (Thane CBS showed no Pune buses)</td><td>THNVND</td></tr>
        <tr><td><strong>Borivali</strong></td><td>BORIVALI NANCY COLONY</td><td>BVINC</td></tr>
        <tr><td><strong>Swargate</strong></td><td>SWARGATE, PUNE</td><td>SWR</td></tr>
        <tr><td><strong>Pune Station</strong></td><td>PUNE RLY. STN.</td><td>PNESTN</td></tr>
        <tr><td><strong>Kolhapur</strong></td><td>KOLHAPUR, KARVIR</td><td>KLPCBS</td></tr>
      </table>
      <p>You can type the code instead of the name. It is quicker, and it brings up only the stand you want.</p>

      <h2>Dadar to Pune Shivneri timings</h2>
      <p><strong>Dadar to Pune Station (₹590):</strong> from 5:15 AM to 11:01 PM, with two or three buses in most hours. They usually leave at about :01, :15 and :31 past the hour. After 7:30 PM there is one every 30 minutes.</p>
      <p><strong>Dadar to Swargate (₹615):</strong> 5:00 AM, 5:30 AM, 6:00 AM, 6:15 AM, 6:30 AM, 7:00 AM, 8:00 AM, 8:30 AM, 9:00 AM, 9:30 AM, 10:00 AM, 10:30 AM, 11:00 AM, 11:45 AM, 12:00 PM, 12:30 PM, 12:45 PM, 1:00 PM, 1:45 PM, 2:00 PM, 2:30 PM, 2:45 PM, 3:00 PM, 4:00 PM, 4:30 PM, 5:00 PM, 5:30 PM, 6:00 PM, 6:30 PM, 7:30 PM, 8:30 PM, 9:30 PM, 10:30 PM.</p>
      <p><strong>Swargate to Dadar (₹615):</strong> 5:00 AM, 5:30 AM, 6:00 AM, 6:15 AM, 6:30 AM, 7:00 AM, 7:15 AM, 7:30 AM, 8:00 AM, 8:15 AM, 8:30 AM, 9:00 AM, 9:15 AM, 9:30 AM, 10:00 AM, 11:00 AM, 11:30 AM, 11:45 AM, 12:30 PM, 12:45 PM, 1:30 PM, 1:45 PM, 2:00 PM, 2:30 PM, 2:45 PM, 3:00 PM, 3:30 PM, 4:30 PM, 5:00 PM, 6:00 PM, 6:30 PM, 7:00 PM, 7:30 PM, 8:00 PM, 9:00 PM, 10:00 PM, 10:30 PM.</p>

      <h2>Thane to Pune Shivneri timings</h2>
      <p>Buses leave Thane Vandana for Swargate at least every 30 minutes from 5:00 AM to 10:30 PM, apart from one 45-minute gap after 3:45 PM. Extra buses run at 6:15 and 6:45 AM, 12:15 and 12:45 PM, and 4:45, 6:15 and 6:45 PM. The trip is listed at 3 h 15 min. From Swargate to Thane the pattern is similar, and the site charged ₹25 less in that direction on the day we checked.</p>

      <h2>Borivali to Pune Shivneri timings</h2>
      <p>Borivali buses stop earlier in the evening than Dadar or Thane ones. The last Shivneri leaves at 7:45 PM from both ends, and the trip takes about 3 h 45 min.</p>
      <p><strong>Borivali to Swargate (₹705):</strong> 5:00 AM, 5:30 AM, 6:00 AM, 6:15 AM, 6:30 AM, 7:00 AM, 7:30 AM, 7:45 AM, 8:00 AM, 8:30 AM, 9:00 AM, 9:30 AM, 10:00 AM, 10:30 AM, 11:00 AM, 11:15 AM, 11:30 AM, 12:00 PM, 12:15 PM, 12:30 PM, 1:00 PM, 1:15 PM, 1:30 PM, 2:00 PM, 3:00 PM, 3:30 PM, 4:00 PM, 5:00 PM, 5:30 PM, 6:00 PM, 6:30 PM, 6:45 PM, 7:45 PM.</p>
      <p><strong>Swargate to Borivali (₹705):</strong> 5:00 AM, 5:30 AM, 6:00 AM, 6:30 AM, 7:00 AM, 7:30 AM, 8:00 AM, 9:00 AM, 10:00 AM, 11:00 AM, 11:30 AM, 12:00 PM, 12:30 PM, 12:45 PM, 1:00 PM, 1:15 PM, 1:30 PM, 2:00 PM, 2:30 PM, 3:00 PM, 3:30 PM, 4:00 PM, 4:30 PM, 5:00 PM, 5:30 PM, 6:00 PM, 6:15 PM, 6:30 PM, 7:30 PM, 7:45 PM.</p>
      <p>A Semi Luxury bus covers the same route for ₹430, twelve times a day each way.</p>

      <h2>Pune to Kolhapur Shivneri timings</h2>
      <p>The timetable suits one direction at a time. From Pune there are three early buses and then none until 3:30 PM. From Kolhapur, the last one leaves at 4:00 PM.</p>
      <p><strong>Swargate to Kolhapur (₹620):</strong> 5:00 AM, 6:00 AM, 7:00 AM, 3:30 PM, 4:30 PM, 5:30 PM, 6:30 PM, 7:30 PM, 8:00 PM, 8:30 PM, 9:30 PM, 10:30 PM, 11:30 PM.</p>
      <p><strong>Kolhapur to Swargate (₹620):</strong> 5:30 AM, 6:30 AM, 7:30 AM, 8:30 AM, 9:30 AM, 10:30 AM, 11:30 AM, 12:30 PM, 1:00 PM, 1:30 PM, 2:00 PM, 3:00 PM, 4:00 PM.</p>
      <p>When there is no Shivneri, look for <strong>Electric Shivai</strong> or <strong>Electric Bus 12</strong>. They are AC electric buses at ₹630, and they fill most of those gaps. The Ordinary bus is about ₹455.</p>

      <h2>Is there a Shivneri between Pune and Nashik?</h2>
      <p>We found none to book. For 6 January 2027, Pune Shivajinagar to Nashik showed two reserved buses, both Ordinary at ₹430, at 9:00 and 10:00 AM. Other buses may be sold only at the stand. See the <a href="/routes/pune-to-nashik-bus-time-table">Pune to Nashik bus page</a> for the other options.</p>

      <h2>Shivneri or e-Shivneri?</h2>
      <p>The booking site does not list e-Shivneri as a separate class. Diesel and electric buses both appear as AC-SHIVNERI, at the same fare. On the Thane and Borivali routes, a trip number that starts with <strong>EVM</strong> is an electric one. Our <a href="/e-shivneri-bus-timings-fare-booking">e-Shivneri guide</a> lists those trips. For traffic, food stops and what the journey is like, read <a href="/blog/mumbai-pune-shivneri-shivshahi-bus-guide">Mumbai to Pune by Shivneri and Shivshahi</a>.</p>

      <div lang="mr">
      <h2>शिवनेरी बस बुकिंग: भाडे आणि वेळ</h2>
      <p>शिवनेरी बसचे बुकिंग <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a> या एसटीच्या अधिकृत संकेतस्थळावर करता येते. दादर ते पुणे स्टेशन भाडे ₹590, दादर ते स्वारगेट ₹615, ठाणे ते स्वारगेट ₹615, बोरीवली ते स्वारगेट ₹705 आणि स्वारगेट ते कोल्हापूर ₹620 आहे. दादरहून पुणे स्टेशनसाठी पहिली बस पहाटे 5:15 वाजता आणि शेवटची रात्री 11:01 वाजता आहे. हे भाडे आणि वेळ 2 जानेवारी 2027 रोजी तपासले आहेत. प्रवासापूर्वी तुमच्या तारखेची वेळ पुन्हा पाहा.</p>
      </div>`,
    faq: [
      { q: 'How do I book a Shivneri bus online?', a: 'Go to npublic.msrtcors.com, pick your two stands from the drop-down list, choose the date and search. Shivneri buses are marked AC-SHIVNERI, or AJ-SHIVNERI on the Pune to Kolhapur route. Press Select Trip, choose a seat and pay.' },
      { q: 'What is the Shivneri bus fare from Mumbai to Pune?', a: 'From Dadar it is ₹590 to Pune Station and ₹615 to Swargate. Thane to Swargate is ₹615 and Borivali to Swargate is ₹705. These fares were on the MSRTC booking site on 2 January 2027.' },
      { q: 'What time is the last Shivneri from Dadar to Pune?', a: 'The last one open for online booking leaves Dadar at 11:01 PM for Pune Station. For Swargate, the last is at 10:30 PM.' },
      { q: 'Do Shivneri buses run all night?', a: 'The online list we checked had no Shivneri between 11:01 PM and 5:00 AM on the Mumbai to Pune routes. Ask at the stand or call MSRTC on 1800-22-1250 about late-night buses.' },
      { q: 'Why does the booking site show no buses from Thane to Pune?', a: 'You may have picked Thane CBS. Shivneri buses for Pune are listed from Thane Vandana, so choose THANE VANDANA (code THNVND) instead.' },
      { q: 'What is AJ-Shivneri?', a: 'AJ-SHIVNERI is the name the booking site uses for the Shivneri between Pune and Kolhapur. On the Mumbai, Thane and Borivali routes it is called AC-SHIVNERI.' },
      { q: 'Can I get a Shivneri ticket without booking online?', a: 'Yes, tickets are also sold at the stand if seats are left. Book ahead for Friday evenings, weekends and holidays.' },
    ],
  },
  {
    slug: 'msrtc-bus-pass-concessions-students-senior-citizens',
    navLabel: 'MSRTC bus pass & travel concessions',
    title: 'MSRTC Concessions 2026: Women 50%, 75+ Free & NCMC Card',
    description: 'MSRTC 2026 bus pass & concessions: Mahila Samman 50% for women, Amrit 75+ 100% free, 65–74 50% off, 66.67% student pass & NCMC Smart Card rules & deadline.',
    h1: 'MSRTC Bus Pass &amp; Concessions 2026: Women 50%, Amrit Senior Citizen, Student Pass &amp; NCMC Card',
    bodyHtml: `
      <p>Maharashtra State Road Transport Corporation (MSRTC) provides statutory fare concessions and subsidized bus passes for women commuters, senior citizens, school and college students, persons with disabilities (Divyangjan), and state awardees. In 2026, MSRTC also rolled out the Aadhaar-linked <strong>National Common Mobility Card (NCMC) Smart Card</strong> to verify concession eligibility directly on the conductor's ETIM ticket machine.</p>

      <div class="card" style="border-left:4px solid var(--primary-blue);margin:1.25rem 0;">
        <p style="margin:0 0 .35rem;font-weight:700;color:var(--ink);">Important 2026–2027 NCMC Smart Card Rule for Women &amp; Senior Citizens</p>
        <p style="margin:0 0 .5rem;font-size:0.93rem;color:var(--slate);">The last date to get the NCMC Smart Card is now <strong>31 March 2027</strong> for women and senior citizens. The transport minister announced the extension on 17 December 2026; the earlier date was 31 December 2026. Official fee: <strong>₹199</strong> new card (<strong>₹149</strong> when handing in an old ST smart card).</p>
        <p style="margin:0;font-size:0.92rem;"><a href="/blog/msrtc-ncmc-card-women-concession-deadline" style="font-weight:700;">Read our complete MSRTC NCMC Card &amp; Women Concession Deadline Guide →</a></p>
      </div>

      <h2>MSRTC 2026 Concession Comparison Table</h2>
      <table>
        <tr><th>Scheme / Category</th><th>Eligibility</th><th>Discount %</th><th>Required Documents</th><th>NCMC Smart Card Rule</th></tr>
        <tr><td><strong>Mahila Samman Yojana</strong></td><td>All female passengers travelling within Maharashtra</td><td><strong>50% Off</strong> (Ordinary, Hirkani, Shivshahi, Shivneri within MH)</td><td>Aadhaar card &amp; linked mobile number</td><td>Get the NCMC card by <strong>31 March 2027</strong> (extended from 31 Dec 2026)</td></tr>
        <tr><td><strong>Amrit Varishtha Nagrik Yojana</strong></td><td>Senior citizens aged <strong>75 years &amp; above</strong></td><td><strong>100% Free Travel</strong> (within Maharashtra)</td><td>Aadhaar card &amp; valid government age proof</td><td>Get the NCMC card by <strong>31 March 2027</strong> (register at depot and confirm there; OTP option if fingerprint fails)</td></tr>
        <tr><td><strong>Senior Citizens (65–74 Yrs)</strong></td><td>Senior citizens aged 65 to 74 years</td><td><strong>50% Off</strong> (Parivartan, Hirkani, Shivshahi)</td><td>Aadhaar card / government age proof</td><td>Get the NCMC card by <strong>31 March 2027</strong> (extended from 31 Dec 2026)</td></tr>
        <tr><td><strong>Ahilyabai Holkar Scheme</strong></td><td>Girl students up to 12th standard</td><td><strong>100% Free Travel</strong> (home–school ordinary buses)</td><td>School-verified form, Aadhaar, 2 photos</td><td>Issued via school/depot pass counter (NCMC rollout via schools)</td></tr>
        <tr><td><strong>Monthly Student Pass</strong></td><td>School, junior college &amp; university students</td><td><strong>66.67% Subsidized</strong> (Ordinary district &amp; rural routes)</td><td>Institution-stamped form, bona fide certificate, Aadhaar, 2 photos</td><td>Computerized ST / NCMC student smart pass issued at depot</td></tr>
        <tr><td><strong>Divyangjan Concession</strong></td><td>Persons with 40%+ benchmark disability (plus escort where eligible)</td><td><strong>Up to 75% Off</strong> (standard MSRTC buses)</td><td>UDID card / disability certificate &amp; Aadhaar</td><td>Linked to UDID card; NCMC smart card being issued at depots</td></tr>
      </table>

      <h2>How to Register for the MSRTC NCMC Smart Card</h2>
      <ol>
        <li><strong>Visit Your Nearest ST Depot or Appointed Agent:</strong> Registration counters at major bus stands generally operate 07:00 AM to 07:00 PM. You can optionally generate a free priority <em>NCMC Registry Token</em> on <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener">npublic.msrtcors.com</a> to save queue time.</li>
        <li><strong>Carry Aadhaar &amp; Linked Phone:</strong> Complete biometric fingerprint scan — or request <strong>Aadhaar mobile OTP verification</strong> if fingerprints do not scan cleanly.</li>
        <li><strong>Pay Official Fee Only:</strong> Pay <strong>₹199</strong> (including GST) for a new card, or <strong>₹149</strong> if surrendering an old ST smart card. If any agent demands more, report it on <a href="tel:1800221250">1800-22-1250</a>.</li>
        <li><strong>Keep the QR Receipt Safe:</strong> While waiting for the physical card, the printed QR registration receipt (reported as valid for 30 days) allows conductors to scan and issue concession tickets.</li>
      </ol>
      <p>For worked fare-savings examples, wallet top-up steps, and troubleshooting tips, see our dedicated <a href="/blog/msrtc-ncmc-card-women-concession-deadline">MSRTC NCMC Card for Women &amp; Seniors Guide</a>.</p>

      <h2>How to Apply for an MSRTC Monthly Student Bus Pass</h2>
      <ol>
        <li><strong>Collect the Pass Form:</strong> Download from <a href="https://msrtc.maharashtra.gov.in" target="_blank" rel="noopener">msrtc.maharashtra.gov.in</a> or collect it at your local MSRTC bus depot pass counter.</li>
        <li><strong>School / College Verification:</strong> Have the form signed and stamped by your school headmaster or college principal confirming route and academic term.</li>
        <li><strong>Attach Documents:</strong> Include Aadhaar photocopy, bona fide student certificate / school ID, and two passport-size photographs.</li>
        <li><strong>Submit &amp; Collect Smart Pass:</strong> Deposit the verified form and subsidized monthly or quarterly fee at the depot pass window to receive your MSRTC Student Pass.</li>
      </ol>
      <p>Want to calculate what 50% off saves on your corridor? Try the <a href="/msrtc-bus-fare-calculator">MSRTC Bus Fare &amp; Pass Calculator</a>, check our <a href="/msrtc-bus-fare">MSRTC Bus Fare 2026 Chart</a>, or find your local depot counter phone in the <a href="/stations">Maharashtra Bus Station Directory</a>.</p>`,
    faq: [
      { q: 'Is the MSRTC NCMC Smart Card mandatory for the 50% Mahila Samman women concession?', a: 'Not yet. The last date for women and senior citizens to get the card was extended to 31 March 2027 on 17 December 2026. The announcement does not say how conductors will treat passengers without a card from 1 April 2027, so register before then.' },
      { q: 'How much does the MSRTC NCMC Smart Card cost?', a: 'The official fee is ₹199 (including GST) for a new NCMC Smart Card, or ₹149 if you surrender an old ST smart card. There is no separate activation fee; report overcharging on 1800-22-1250.' },
      { q: 'What is the age limit for 100% free senior citizen travel on MSRTC buses?', a: 'Senior citizens aged 75 years and above travel 100% free within Maharashtra under the Amrit Varishtha Nagrik Yojana. Senior citizens aged 65 to 74 receive a 50% fare concession.' },
      { q: 'How do students get a 66.67% subsidized monthly MSRTC bus pass?', a: 'Students collect the pass form from their local ST depot (or msrtc.maharashtra.gov.in), have it signed and stamped by their school or college principal, attach Aadhaar and 2 photos, and submit it at the depot pass counter. Girl students up to Class 12 travel 100% free under the Ahilyabai Holkar scheme.' },
      { q: 'Does the 50% Mahila Samman discount apply on interstate MSRTC buses?', a: 'The 50% Mahila Samman concession applies only to the portion of the journey inside Maharashtra state borders. On interstate buses to Goa, Karnataka, or Gujarat, full fare is charged for the stretch outside Maharashtra.' },
      { q: 'If I book a concession ticket online, do I still need to carry my NCMC card?', a: 'Yes. Always carry your NCMC Smart Card (or QR registration receipt) and Aadhaar on board, because conductors verify concession eligibility on the bus and may charge the full fare difference if you cannot show it.' },
    ],
  },
  {
    slug: 'msrtc-parcel-cargo-courier-booking',
    navLabel: 'MSRTC parcel & cargo booking',
    title: 'MSRTC Parcel & Cargo Service: Booking, Rates & Tracking Guide',
    description: 'How to send parcels via MSRTC bus cargo courier service across Maharashtra: booking counters, weight tariff slabs, delivery timelines and tracking.',
    h1: 'MSRTC Parcel & Goods Cargo Courier Booking Guide',
    bodyHtml: `
      <p>Maharashtra State Road Transport Corporation operates an extensive statewide parcel and courier network utilizing the luggage compartments of its 14,000+ daily buses. The <strong>MSRTC Parcel and Cargo Service</strong> provides affordable same-day and next-day point-to-point courier delivery connecting over 250 bus depots across Maharashtra.</p>

      <h2>Why Use MSRTC Cargo Service?</h2>
      <ul>
        <li><strong>Widespread Reach:</strong> Reaches remote talukas and rural villages where private courier companies have no distribution presence.</li>
        <li><strong>High Frequency:</strong> Consignments travel on the next scheduled express departure, ensuring rapid inter-district delivery.</li>
        <li><strong>Affordable Tariffs:</strong> Highly competitive government-regulated weight and volume slab rates compared to commercial air or surface couriers.</li>
        <li><strong>Safety & Reliability:</strong> Registered parcel booking with printed consignment notes and station master custody.</li>
      </ul>

      <h2>Step-by-Step Parcel Booking Process</h2>
      <ol>
        <li><strong>Package Securely:</strong> Pack your items in sturdy cartons or gunny bags with recipient details, contact phone number, and destination depot clearly marked.</li>
        <li><strong>Visit the Parcel Counter:</strong> Take your package to the official MSRTC Parcel Booking Office at the origin bus station (usually located adjacent to the parcel godown).</li>
        <li><strong>Weighing & Documentation:</strong> The parcel clerk inspects, weighs, and measures the consignment to determine the applicable rate slab.</li>
        <li><strong>Receive Consignment Note:</strong> Pay the freight charges and collect the stamped Parcel Booking Receipt (LR / Lorry Receipt) containing your tracking number.</li>
        <li><strong>Recipient Collection:</strong> The receiver visits the destination depot parcel godown with the LR number and valid photo identity card to claim the parcel.</li>
      </ol>`,
    faq: [
      { q: 'How long does an MSRTC parcel take to reach another city?', a: 'Parcels dispatched on direct intercity buses typically arrive on the same day (within 4 to 8 hours for routes like Mumbai-Pune or Pune-Nashik) or early next morning for overnight long-distance routes.' },
      { q: 'Where do I collect parcels sent via MSRTC ST bus?', a: 'Parcels must be collected from the official MSRTC Parcel Office / Godown located inside the destination bus stand upon presenting the consignment receipt number and photo ID.' },
      { q: 'Are perishable items or liquids permitted in MSRTC cargo?', a: 'Standard commercial items, spare parts, documents, dry goods, and luggage are accepted. Perishable goods must be booked on direct non-stop routes. Hazardous or inflammable materials are strictly prohibited.' },
      { q: 'Who do I contact for MSRTC parcel delivery inquiries?', a: 'Contact the Parcel Supervisor at the respective bus depot or call the statewide MSRTC helpline at 1800-22-1250.' },
    ],
  },
  {
    "slug": "msrtc-bus-tracking",
    "navLabel": "MSRTC live bus tracking",
    "title": "MSRTC Bus Tracking: ST Bus Live Location by Number",
    "description": "MSRTC bus tracking with the official Aapli ST app: see ST bus live location by bus or service number, Shivneri and Shivshahi tips, and what to do if it fails.",
    "h1": "MSRTC bus tracking: ST bus live location",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">Official MSRTC passenger app</p><div class=\"call-btns\"><a href=\"https://play.google.com/store/apps/details?id=com.app.commuter\" target=\"_blank\" rel=\"noopener\">Get MSRTC Aapli ST for Android</a></div></div>\n<p><strong>Quick answer:</strong> install <strong>MSRTC Aapli ST (आपली एसटी)</strong> for <a href=\"https://play.google.com/store/apps/details?id=com.app.commuter\" target=\"_blank\" rel=\"noopener\">Android</a> or <a href=\"https://apps.apple.com/in/app/id6748431016\" target=\"_blank\" rel=\"noopener\">iPhone</a>, open Track Your Bus and enter the bus number. Tap <strong>More</strong> on the result to see the bus on the map with its route. Some 2025 news reports call it the MSRTC Commuter App; it is the same official tracker.</p>\n<h2>Pick the right tool in Aapli ST</h2>\n<table><tr><th>Your situation</th><th>Use this in the app</th></tr><tr><td>You know the bus number (MH plate)</td><td>Track Your Bus</td></tr><tr><td>You are at a stop and want to see what is nearby</td><td>The home map: allow location or choose a stop, then tap a bus icon</td></tr><tr><td>You are waiting at a bus stand</td><td>Passenger Information System: expected arrival (ETA) and scheduled departure (STD)</td></tr><tr><td>You know only From and To</td><td>Time Table, for example Dadar East to Swargate, Pune</td></tr><tr><td>You need a bus stand near you</td><td>Bus Stand Near Me, with upcoming buses</td></tr><tr><td>You take the same bus every day</td><td>My Favourite, to save routes, stands and buses</td></tr></table>\n<h2>How to track an MSRTC bus by bus number</h2>\n<ol><li>Open Aapli ST and choose Track Your Bus.</li><li>Enter the full number plate, starting with MH.</li><li>When the bus appears, tap More.</li><li>Look at the current location and the route line, then compare it with your stop.</li></ol>\n<h2>Tracking by service number, ticket number or PNR</h2>\n<p>When the app was launched in 2025, it was <a href=\"https://www.freepressjournal.in/mumbai/maharashtra-news-msrtc-launches-aapli-st-app-for-real-time-bus-tracking\" target=\"_blank\" rel=\"noopener\">reported</a> that a bus could be found by its service or ticket number, and a November 2026 review also mentions the ticket number. The app listing itself describes only the bus number. So try the number on your ticket first; if nothing comes up, use the number plate. The stand enquiry desk can tell you which bus is running your service.</p>\n<h2>Shivshahi bus tracking</h2>\n<p>Shivshahi runs under MSRTC, so use Aapli ST and the number plate. Before the bus reaches you, the arrivals board for your stand is easier than searching for one bus. Timings and boarding points are in our <a href=\"/shivshahi-bus-ticket-price-time-table\">Shivshahi guide</a>.</p>\n<h2>How to track a Shivneri bus</h2>\n<p>Shivneri and e-Shivneri buses on the Mumbai to Pune route leave close together, so the map can show several at once. Match the number plate, not only the bus type. If you are meeting someone, ask for the plate when they board. See our <a href=\"/shivneri-volvo-bus-timings-booking-fare\">Shivneri guide</a> for boarding points.</p>\n<h2>Are all ST buses on the live map?</h2>\n<p>Not necessarily. At launch in October 2025 the app was said to cover <a href=\"https://www.mypunepulse.com/?p=171012\" target=\"_blank\" rel=\"noopener\">more than 12,000 buses and one lakh routes</a>. A bus that is missing from the map may still be running.</p>\n<h2>ST bus not showing? Try this</h2>\n<ol><li>Check the number again, including the letters in the middle.</li><li>Open the arrivals board for your stand instead of the single bus.</li><li>Check that the bus should have left by now, using the times below.</li><li>Do not confuse it with the MSRTC booking app, which is separate.</li><li>Call the MSRTC helpline on <a href=\"tel:1800221250\">1800-22-1250</a> (toll free), or your bus stand from the list below.</li></ol><p>Sending a parcel? That is tracked separately; see <a href=\"/msrtc-parcel-cargo-courier-booking\">MSRTC parcel booking and tracking</a>. For a night journey, note that the app also has an Emergency section for breakdowns, medical help and women passengers.</p><div lang=\"mr\"><h2>एसटी बस लाईव्ह लोकेशन कसे पाहावे (मराठीत)</h2><ol><li>MSRTC Aapli ST (आपली एसटी) ॲप उघडा.</li><li>Track Your Bus निवडा आणि बस क्रमांक टाका.</li><li>More वर टॅप करा. नकाशावर बस दिसेल.</li><li>बस क्रमांक माहीत नसेल तर जवळचा थांबा निवडून येणाऱ्या बस पाहा.</li><li>बस दिसत नसेल तर 1800-22-1250 वर कॉल करा.</li></ol></div><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for MSRTC. Live positions come only from the official apps and websites linked above. App steps follow the official listings, so a button may be named slightly differently on your phone. Details, ratings and links were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "How do I track an MSRTC bus live?",
        "a": "Open the MSRTC Aapli ST app, choose Track Your Bus, enter the bus number and tap More to see the bus on the map."
      },
      {
        "q": "Can I track an ST bus by ticket number or PNR?",
        "a": "News reports and a recent review mention service and ticket numbers, but the app listing describes only the bus number. Try your ticket number first, then the number plate."
      },
      {
        "q": "How can I track a Shivneri bus?",
        "a": "Use Aapli ST with the number plate of your bus. Several Shivneri buses run close together, so match the plate and not only the bus type."
      },
      {
        "q": "How can I track a Shivshahi bus?",
        "a": "Shivshahi is an MSRTC service, so use Aapli ST by bus number, or open the arrivals board for your bus stand."
      },
      {
        "q": "Is Aapli ST available on iPhone?",
        "a": "Yes, MSRTC Aapli ST is on both the App Store and Google Play."
      },
      {
        "q": "Is Aapli ST the same as the MSRTC booking app?",
        "a": "No. Aapli ST is for live location, stand arrivals and timetables. Tickets are booked in the separate MSRTC reservation app or on npublic.msrtcors.com."
      },
      {
        "q": "What if my ST bus is not on the map?",
        "a": "It may not be covered or may not have started. Check the arrivals board, then call 1800-22-1250 or your bus stand."
      }
    ]
  },
  {
    slug: 'e-shivneri-bus-timings-fare-booking',
    navLabel: 'MSRTC e-Shivneri electric bus timings & fares',
    title: 'MSRTC e-Shivneri Bus Timings, Fares & Online Booking Guide',
    description: 'Check MSRTC e-Shivneri electric AC bus routes, portal fares (₹590–₹705), Dadar, Thane & Borivali to Pune schedules, EVM trip codes & npublic.msrtcors.com booking tips.',
    h1: 'MSRTC e-Shivneri Electric Bus: Timings, Fares &amp; Online Booking Guide',
    bodyHtml: `
      <p><strong>e-Shivneri</strong> is MSRTC's 12-metre zero-emission electric AC luxury bus service running on the Mumbai Metropolitan Region–Pune Expressway network. Launched on 1 May 2023 on the Pune–Dadar corridor, e-Shivneri runs under the <code>AC-SHIVNERI</code> booking category at the same posted portal fare as diesel Shivneri on the Mumbai/Thane–Pune corridors checked below.</p>

      <div class="card" style="border-left:4px solid var(--primary-blue);margin:1.25rem 0;">
        <p style="margin:0 0 .35rem;font-weight:700;color:var(--ink);">How to spot e-Shivneri on npublic.msrtcors.com</p>
        <p style="margin:0;font-size:0.93rem;color:var(--slate);">The official reservation portal <strong>does not list a separate "E-SHIVNERI" bus class</strong>. Instead, electric Shivneri departures appear under the <strong>AC-SHIVNERI</strong> category—several explicitly carry <strong><code>EVM*</code></strong> trip numbers (for example <code>EVM6001/0</code> or <code>EVM6011/0</code>). Other electric 12m buses outside Shivneri corridors appear as <strong>ELECTRIC BUS 12</strong>.</p>
      </div>

      <h2>Verified Mumbai/Thane–Pune AC-Shivneri &amp; e-Shivneri Timings &amp; Fares</h2>
      <p>Sample checked on <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener noreferrer">npublic.msrtcors.com</a> on <strong>31 December 2026 for Saturday, 2 January 2027 travel</strong> (counts and times can vary by date; in that sample, e-Shivneri and diesel Shivneri shared the same <code>AC-SHIVNERI</code> fare on each corridor listed below):</p>
      <table>
        <thead>
          <tr><th>Corridor (Portal Stand Codes)</th><th>AC-Shivneri Trips</th><th>First – Last Bus</th><th>Portal Fare</th><th>Explicit <code>EVM*</code> Electric Trips</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong><a href="/routes/dadar-to-pune-bus-time-table">Dadar East (<code>DDRE</code>) → Swargate (<code>SWR</code>)</a></strong></td>
            <td>47 buses</td>
            <td>05:00 – 22:30</td>
            <td><strong>₹615</strong></td>
            <td>Combined under <code>AC-SHIVNERI</code> (same ₹615 fare)</td>
          </tr>
          <tr>
            <td><strong>Dadar East (<code>DDRE</code>) → Pune Rly. Stn. (<code>PNESTN</code>)</strong></td>
            <td>58 buses</td>
            <td>05:15 – 23:01</td>
            <td><strong>₹590</strong></td>
            <td>Combined under <code>AC-SHIVNERI</code> (same ₹590 fare)</td>
          </tr>
          <tr>
            <td><strong><a href="/routes/thane-to-pune-bus-time-table">Thane Vandana (<code>THNVND</code>) → Swargate (<code>SWR</code>)</a></strong></td>
            <td>43 buses</td>
            <td>05:00 – 22:30</td>
            <td><strong>₹615</strong></td>
            <td>3 explicit <code>EVM*</code> trips: 06:15 (<code>EVM6011/0</code>), 12:15 (<code>EVM6015/0</code>), 18:15 (<code>EVM6013/0</code>) via Capgemini Knowledge Park</td>
          </tr>
          <tr>
            <td><strong>Thane Vandana (<code>THNVND</code>) → Pune Rly. Stn. (<code>PNESTN</code>)</strong></td>
            <td>6 buses</td>
            <td>06:15 – 19:15</td>
            <td><strong>₹590</strong></td>
            <td>Combined under <code>AC-SHIVNERI</code></td>
          </tr>
          <tr>
            <td><strong>Borivali Nancy Colony (<code>BVINC</code>) → Swargate (<code>SWR</code>)</strong></td>
            <td>33 buses</td>
            <td>05:00 – 19:45</td>
            <td><strong>₹705</strong></td>
            <td>5 explicit <code>EVM*</code> trips: 07:30 (<code>EVM6001/0</code>), 08:30 (<code>EVM6003/0</code>), 09:30 (<code>EVM6005/0</code>), 10:30 (<code>EVM6007/0</code>), 13:15 (<code>EVM6009/1</code>) via Sion</td>
          </tr>
        </tbody>
      </table>
      <p style="font-size:0.88rem;color:var(--slate-muted);"><strong>Portal search notes:</strong> Searching <em>Thane CBS</em> (<code>THNCBS</code>) to Pune, <em>Thane Vandana</em> to <em>Shivajinagar</em> (<code>SNGR</code>), or <em>Borivali</em> to <em>Pune Railway Station</em> (<code>PNESTN</code>) returned no reservable buses on 2 January 2027. For Wakad directly from Borivali, <code>BVINC → WKD</code> listed 6 <code>ELECTRIC BUS 12</code> Satara-bound services (05:00–21:00) at ₹475.</p>

      <h2>e-Shivneri vs Diesel Shivneri vs e-Shivai</h2>
      <table>
        <thead><tr><th>Feature</th><th>e-Shivneri (Electric AC)</th><th>Shivneri (Diesel Volvo / Scania)</th><th>e-Shivai / Electric Bus 12</th></tr></thead>
        <tbody>
          <tr><td><strong>Routes</strong></td><td>Mumbai Dadar, Thane Vandana &amp; Borivali ↔ Pune</td><td>Mumbai Dadar, Thane, Borivali ↔ Pune; Pune ↔ Kolhapur</td><td>Intercity corridors (e.g., Sambhajinagar–Nashik, Pune–Mahabaleshwar, Borivali–Satara)</td></tr>
          <tr><td><strong>Coach &amp; Comfort</strong></td><td>12m electric AC bus, quieter cabin, 2×2 reclining seats, USB-C ports, CCTV, SOS buttons</td><td>Multi-axle diesel AC coach, 2×2 reclining seats, charging ports, CCTV</td><td>12m electric AC coach, 2×2 pushback seating</td></tr>
          <tr><td><strong>Pricing</strong></td><td>Shivneri tariff (₹590–₹705 on MMR–Pune in 2 Jan 2027 sample)</td><td>Same <code>AC-SHIVNERI</code> portal tariff on the Mumbai–Pune corridors checked</td><td>Lower stage tariff (~₹15.15/stage reported vs ₹21.25 for Shivneri)</td></tr>
        </tbody>
      </table>

      <h2>How to Book an e-Shivneri Ticket Online</h2>
      <ol>
        <li>Open <a href="https://npublic.msrtcors.com" target="_blank" rel="noopener noreferrer">npublic.msrtcors.com</a> or the MSRTC Bus Reservation app.</li>
        <li>Select exact stand codes: <strong><code>DDRE</code> (Dadar East)</strong>, <strong><code>THNVND</code> (Thane Vandana)</strong>, or <strong><code>BVINC</code> (Borivali Nancy Colony)</strong> to <strong><code>SWR</code> (Swargate)</strong> or <strong><code>PNESTN</code> (Pune Railway Station)</strong>.</li>
        <li>Filter results by <strong><code>AC-SHIVNERI</code></strong>. Look for <strong><code>EVM*</code></strong> trip IDs where listed for confirmed electric coaches on Thane and Borivali runs.</li>
        <li>Select your seat, apply any eligible concession (women get 50% off within Maharashtra; NCMC Smart Card deadline extended to <strong>31 March 2027</strong>), and pay via UPI or card.</li>
      </ol>
      <p>Also see our main <a href="/shivneri-volvo-bus-timings-booking-fare">Shivneri booking &amp; timings guide</a>, <a href="/routes/mumbai-to-pune-bus-time-table">Mumbai to Pune timetable</a>, and <a href="/msrtc-bus-tracking">MSRTC Aapli ST live tracking guide</a>, or call <strong><a href="tel:1800221250">1800-22-1250</a></strong>.</p>`,
    faq: [
      { q: 'How do I identify an e-Shivneri bus on npublic.msrtcors.com?', a: 'The official MSRTC portal lists electric Shivneri buses under the AC-SHIVNERI class rather than a separate E-SHIVNERI filter. On Thane Vandana and Borivali Nancy Colony to Swargate routes, explicit electric coaches carry EVM* trip numbers (such as EVM6001/0 or EVM6011/0).' },
      { q: 'What is the e-Shivneri ticket fare from Mumbai and Thane to Pune?', a: 'Checked on npublic.msrtcors.com for 2 January 2027, AC-Shivneri (including e-Shivneri) costs ₹590 to Pune Railway Station and ₹615 to Swargate from Dadar East or Thane Vandana, and ₹705 from Borivali Nancy Colony to Swargate.' },
      { q: 'Is e-Shivneri cheaper than the diesel Volvo Shivneri?', a: 'No. On the Mumbai/Thane–Pune corridors checked on npublic.msrtcors.com for 2 January 2027, both electric e-Shivneri and diesel Volvo/Scania Shivneri coaches carried the same AC-SHIVNERI fare.' },
      { q: 'Which Thane stand do e-Shivneri buses depart from?', a: 'Departures run from Thane Vandana Bus Station (THNVND), not Thane CBS (THNCBS). On 2 January 2027, the portal listed 43 AC-Shivneri buses to Swargate (including 3 explicit EVM* trips at 06:15, 12:15, and 18:15) and 6 to Pune Railway Station.' },
      { q: 'Can women use the 50% Mahila Samman discount on e-Shivneri?', a: 'Yes, women travelling within Maharashtra get 50% off MSRTC fares including Shivneri and e-Shivneri. The last date to get the NCMC Smart Card for concessions has been extended to 31 March 2027.' },
      { q: 'What is the difference between e-Shivneri and e-Shivai?', a: 'Both are 12-metre electric AC buses operated by MSRTC, but e-Shivneri operates on the Mumbai–Pune Expressway at the premium Shivneri fare, while e-Shivai (or Electric Bus 12) runs on other intercity corridors at a lower stage tariff.' },
    ],
  },
];
