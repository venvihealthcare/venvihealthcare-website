/*
 * Venvi Healthcare — all site copy lives in this file.
 * Copy follows the consultant's "Website Copy & Content Architecture" document.
 */
import { TextLink } from "@/components/base/text-link";
import type { ReactNode } from "react";

import { Reveal } from "@/lib/animations/reveal";
import { ContactDetails } from "@/components/contact-details/contact-details";
import { ContactDetailsForm } from "@/components/contact-details/contact-details-form";
import { EmblemBand } from "@/components/emblem-band/emblem-band";
import { MenuList } from "@/components/menu-list/menu-list";
import { SplitBlock } from "@/components/split-block/split-block";
import { ValueColumns } from "@/components/value-columns/value-columns";
import { wideRoom } from "@/style-packs/wide-room";

import { logos } from "./media";
import type { SiteContent } from "./types";

const FOREST = "#04341d";
const GREEN = "#13693b";
const WHITE = "#ffffff";
const MIST = "#e3edd3";
const LIME = "#e9ec9a";
const SOFT = "#edf2e4";

const logoClass = "block h-11 w-auto max-w-none md:h-14";
const logo = <img src={ logos.light.src } alt="" className={ logoClass } />;
const logoOnDark = <img src={ logos.dark.src } alt="" className={ logoClass } />;

function TextHero( { eyebrow = "Venvi Healthcare", title, lede, action, size = "home" }: { eyebrow?: ReactNode; title: ReactNode; lede?: ReactNode; action?: ReactNode; size?: "home" | "page" } ) {
  return (
    <section data-header="solid" className={ `bg-background px-[var(--grid-margin)] pt-[calc(var(--site-header-height)_+_6rem)] ${ size === "home" ? "pb-28 lg:pt-[calc(var(--site-header-height)_+_10rem)] lg:pb-40" : "pb-20 lg:pb-28" }` }>
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 text-center">
        <Reveal as="p" variant="rise" className="text-meta m-0 text-primary">{ eyebrow }</Reveal>
        <Reveal as="h1" variant="rise" className={ `m-0 text-balance ${ size === "home" ? "text-h1 max-sm:text-h2" : "text-h2" }` }>{ title }</Reveal>
        { lede && <Reveal as="p" order={ 1 } variant="rise" className="m-0 max-w-[60ch] text-large text-muted-foreground">{ lede }</Reveal> }
        { action && <Reveal order={ 2 } variant="rise">{ action }</Reveal> }
      </div>
    </section>
  );
}

const mail = ( a: string ) => <TextLink href={ `mailto:${ a }` }>{ a }</TextLink>;
const tel = ( n: string ) => <TextLink href={ `tel:${ n.replace( /\s/g, "" ) }` }>{ n }</TextLink>;
const ADDRESS = "8-4-759/76, Karimnagar, Telangana – 505001, India";
const EMAIL_GENERAL = "contact@venvihealthcare.com";
const EMAIL_TOURISM = "consultant@venvihealthcare.com";

type Row = [ string, ReactNode ];
const g = ( id: string, label: string, items: Row[], extra: { intro?: ReactNode; after?: ReactNode } = {} ) => ( {
  id,
  label,
  ...extra,
  items: items.map( ( [ name, text ], i ) => ( { id: `${ id }-${ i }`, name, text } ) )
} );

const actions = ( ...links: [ string, string ][] ) => (
  <span className="flex flex-wrap justify-center gap-x-6 gap-y-2">
    { links.map( ( [ label, href ] ) => <TextLink key={ href } href={ href }>{ label } →</TextLink> ) }
  </span>
);

/* ---------- Navigation ---------- */

const productNav = [
  { label: "Medical Tourism", href: "/medical-tourism" },
  { label: "Critical Care", href: "/products#critical-care" },
  { label: "Biosimilars", href: "/products#biosimilars" },
  { label: "Oncology", href: "/products#oncology" },
  { label: "Medical Devices", href: "/products#medical-devices" },
  { label: "Hospital Supplies", href: "/products#hospital-supplies" }
];

/* ---------- Home ---------- */

const motto = [
  { id: "afford", title: "Affordability", text: <p>Direct procurement and streamlined distribution that reduce treatment and institutional costs.</p>, ground: MIST },
  { id: "punctual", title: "Punctuality in Supply", text: <p>Agile inventory management and rapid dispatch protocols to eliminate critical stockouts.</p>, ground: SOFT },
  { id: "pack", title: "High-Class Packaging", text: <p>Tamper-evident, moisture-barrier, export-grade packaging engineered to safeguard sensitive formulations.</p>, ground: LIME },
  { id: "logistics", title: "Uncompromised Logistics", text: <p>Validated 2°C–8°C cold-chain and ambient transport with real-time tracking from warehouse to bedside.</p>, ground: MIST },
  { id: "quality", title: "Uncompromising Quality", text: <p>Sourced strictly from WHO-GMP, USFDA, and EU-GMP certified manufacturing partners.</p>, ground: SOFT }
];

const more = ( href: string, label = "Learn more" ) => <p className="m-0 mt-3"><TextLink href={ href }>{ label } →</TextLink></p>;

const verticals = g( "portfolio", "Our six core verticals", [
  [ "Medical Tourism", <><p className="m-0">Seamless cross-border clinical coordination connecting international patients with JCI- and NABH-accredited hospitals in India.</p>{ more( "/medical-tourism" ) }</> ],
  [ "Critical Care Products", <><p className="m-0">High-potency ICU injectables, broad-spectrum anti-infectives, hemodynamic agents, and parenteral nutrition.</p>{ more( "/products#critical-care" ) }</> ],
  [ "Biosimilars", <><p className="m-0">Clinically equivalent recombinant biologics in oncology, rheumatology, and nephrology at accessible price points.</p>{ more( "/products#biosimilars" ) }</> ],
  [ "Oncology Products", <><p className="m-0">Comprehensive cytotoxic chemotherapy, targeted small-molecule therapies, hormonal agents, and supportive oncology care.</p>{ more( "/products#oncology" ) }</> ],
  [ "Medical Devices", <><p className="m-0">Precision diagnostic, surgical, and critical care monitoring equipment built to ISO 13485 and CE/FDA standards.</p>{ more( "/products#medical-devices" ) }</> ],
  [ "Hospital Supplies", <><p className="m-0">Sterile, single-use surgical consumables, vascular access devices, and infection control essentials.</p>{ more( "/products#hospital-supplies" ) }</> ]
] );

/* ---------- Products & Services ---------- */

const products = [
  g( "medical-tourism", "Medical Tourism & Global Patient Facilitation", [
    [ "Pre-Arrival Clinical Triage", "Multi-hospital specialist opinions, transparent itemized cost estimates, and tele-consultations prior to travel." ],
    [ "Specialty Treatment Pathways", "Dedicated coordination for Oncology, Organ Transplants, Cardiac Surgery, Orthopedics, Neurosurgery, and Fertility treatments." ],
    [ "Visa & Travel Concierge", "Official hospital Medical Visa (MED) and Attendant Visa (MED-X) invitation letters, airport transfers, multilingual interpreters, and vetted accommodations near treating hospitals." ],
    [ "Post-Treatment Continuity", "Complete discharge documentation, remote follow-up consultations, and compliant international dispatch of prescribed maintenance medications." ]
  ], {
    intro: "End-to-end healthcare travel management connecting international patients with JCI- and NABH-accredited hospitals across India.",
    after: <TextLink href="/medical-tourism">Explore our medical tourism program →</TextLink>
  } ),
  g( "critical-care", "Critical Care Products", [
    [ "Broad-Spectrum Anti-Infectives", "Carbapenems (Meropenem, Imipenem/Cilastatin), Polymyxins (Colistimethate Sodium), Glycopeptides (Vancomycin, Teicoplanin), and advanced Cephalosporins." ],
    [ "Hemodynamic & Cardiovascular Support", "Vasopressors, inotropes (Noradrenaline, Dopamine, Dobutamine), anti-arrhythmics, and emergency antihypertensives." ],
    [ "Anesthesia & Sedation", "Intravenous anesthetics (Propofol), neuromuscular blocking agents, and critical care analgesics." ],
    [ "Volume Expanders & Clinical Nutrition", "Human Albumin, amino acid infusions, lipid emulsions, and electrolyte concentrates." ]
  ], { intro: "Rapid-action, high-potency formulations engineered for Intensive Care Units (ICUs), emergency trauma centers, and surgical suites." } ),
  g( "biosimilars", "Biosimilars", [
    [ "Oncology Biosimilars", "Trastuzumab, Bevacizumab, Rituximab, and Filgrastim / Pegfilgrastim for chemotherapy-induced neutropenia." ],
    [ "Immunology & Rheumatology Biologics", "Adalimumab, Infliximab, and Etanercept for autoimmune and inflammatory conditions." ],
    [ "Nephrology & Endocrinology Biologics", "Recombinant Human Erythropoietin (EPO), Insulin Glargine, and Teriparatide." ],
    [ "Validated Cold-Chain Delivery", "Transported in 2°C–8°C thermal-insulated shippers equipped with digital temperature data loggers." ]
  ], { intro: "Clinically equivalent, cost-effective biological therapies produced via advanced recombinant DNA technology to expand patient access to complex biologics." } ),
  g( "oncology", "Oncology Products", [
    [ "Cytotoxic Chemotherapy", "Platinum compounds (Carboplatin, Oxaliplatin, Cisplatin), Taxanes (Paclitaxel, Docetaxel), and Antimetabolites (Gemcitabine, Capecitabine, Pemetrexed)." ],
    [ "Targeted Small-Molecule Therapies", "Tyrosine Kinase Inhibitors (TKIs) including Imatinib, Gefitinib, Erlotinib, and Osimertinib." ],
    [ "Hormonal & Endocrine Therapies", "Aromatase inhibitors (Letrozole, Anastrozole) and anti-androgens (Bicalutamide, Abiraterone)." ],
    [ "Oncology Supportive Care", "5-HT3 and NK1 anti-emetics (Palonosetron, Aprepitant), bone-modifying agents (Zoledronic Acid), and mucositis care." ]
  ], { intro: "A comprehensive oncology portfolio spanning cytotoxic chemotherapy, targeted therapies, hormonal agents, and supportive care." } ),
  g( "medical-devices", "Medical Devices", [
    [ "ICU & Respiratory Support", "Multi-parameter patient monitors, volumetric infusion and syringe pumps, defibrillators, and BiPAP/CPAP ventilatory units." ],
    [ "Diagnostic & Point-of-Care Systems", "Portable ultrasound devices, multi-channel ECG machines, blood gas analyzers, and digital vital sign monitors." ],
    [ "Surgical & Interventional Devices", "Laparoscopic instruments, electrosurgical cautery units, and implantable oncology chemo-ports." ]
  ], { intro: "Precision diagnostic, monitoring, and interventional equipment meeting ISO 13485 and CE/FDA quality benchmarks." } ),
  g( "hospital-supplies", "Hospital Supplies & Surgical Consumables", [
    [ "Vascular Access & Infusion", "IV cannulas, central venous catheters (CVCs), three-way stopcocks, extension lines, and blood administration sets." ],
    [ "Surgical & Wound Care", "Absorbable/non-absorbable sutures, sterile surgical blades, hemostatic sponges, and advanced wound dressings." ],
    [ "Infection Control & PPE", "Powder-free nitrile and latex surgical gloves, N95 respirators, sterile surgical gowns, drapes, and hospital disinfectants." ],
    [ "Urology & Airway Management", "Foley balloon catheters, endotracheal tubes, suction catheters, oxygen masks, and urinary drainage systems." ]
  ], { intro: "Sterile, single-use medical consumables ensuring strict infection control and seamless daily hospital operations." } )
];

/* ---------- Medical Tourism ---------- */

const features = g( "features", "How our medical tourism program benefits patients", [
  [ "All-Inclusive, Transparent Treatment Packages", "Receive a complete, itemized treatment package upfront—covering pre-operative diagnostics, surgery/clinical procedures, hospital stay, surgeon fees, and inpatient medications—with zero hidden costs." ],
  [ "100% Personalized Care for Every Patient", "Every clinical pathway is customized to the patient’s medical history, diagnostic profile, dietary needs, and recovery pace, ensuring compassionate, individualized clinical attention." ],
  [ "Dedicated Personal Guide Service", "Each patient and accompanying family member is assigned a personal Venvi Care Coordinator from arrival to departure—assisting with airport transfers, hospital admissions, language interpretation, local accommodation, and daily logistics." ],
  [ "Access to Premier Accredited Hospitals", "Treatment is delivered exclusively at vetted centers equipped with cutting-edge medical technology, robotic surgical suites, and internationally trained clinical teams." ],
  [ "Seamless Post-Discharge Medication Continuity", "Through Venvi Healthcare’s specialized pharmaceutical distribution network, patients receive authentic, temperature-controlled maintenance medications and biologics even after returning to their home country." ]
] );

const specialties = g( "specialties", "Specialty-wise treatments available", [
  [ "Orthopaedics", "Total & partial joint replacements (knee, hip, shoulder), arthroscopic sports injury repair, spine surgery, and complex trauma reconstruction." ],
  [ "General Surgery", "Minimally invasive laparoscopic procedures, hernia repair, gallbladder/biliary surgery, gastrointestinal resections, and bariatric surgery." ],
  [ "Gastroenterology", "Diagnostic & therapeutic endoscopy, ERCP, liver disease management, inflammatory bowel disease (IBD) care, and hepatobiliary procedures." ],
  [ "Gynaecology", "High-risk obstetrics, minimally invasive laparoscopic hysterectomy, fibroid/endometriosis management, fertility treatments (IVF), and urogynaecology." ],
  [ "Cardiology", "Interventional cardiology (angiography, angioplasty, stenting), coronary artery bypass grafting (CABG), valve repair/replacement, and electrophysiology." ],
  [ "Neurology", "Stroke management, epilepsy care, movement disorder therapies, neuro-oncology, and minimally invasive brain and spine neurosurgery." ],
  [ "Urology", "Laser kidney stone removal, prostate surgeries (TURP/laser), reconstructive urology, uro-oncology, and renal transplant coordination." ],
  [ "Oncology", "Multidisciplinary medical, surgical, and radiation oncology, targeted therapies, immunotherapy, biosimilar regimens, and bone marrow transplants." ],
  [ "Ophthalmology", "Micro-incision cataract surgery, LASIK/refractive correction, vitreo-retinal surgery, corneal transplants, and glaucoma management." ],
  [ "Haematology", "Treatment for blood disorders, leukemia, lymphoma, multiple myeloma, thalassemia, hemophilia, and stem cell transplantation." ],
  [ "Pediatrics", "Specialized pediatric surgery, pediatric cardiology, neonatal intensive care (NICU), and congenital disorder management." ],
  [ "Endocrinology", "Thyroid and parathyroid disorders, adrenal/pituitary management, metabolic bone disease, and complex hormonal imbalances." ],
  [ "Geriatrics", "Comprehensive age-related health evaluations, mobility rehabilitation, chronic disease management, and memory/cognitive care." ],
  [ "ENT (Otorhinolaryngology)", "Cochlear implants, endoscopic sinus surgery, micro-ear surgery, voice disorder treatments, and head & neck surgical oncology." ],
  [ "Dental", "Full-mouth rehabilitation, titanium dental implants, maxillofacial surgery, cosmetic smile design, and laser periodontal care." ],
  [ "Dermatology", "Advanced clinical dermatology, vitiligo and psoriasis biologics, laser skin resurfacing, and dermatological surgical procedures." ],
  [ "Diabetology", "Intensive glycemic control programs, diabetic foot salvage, neuropathy/nephropathy prevention, and insulin pump therapy." ],
  [ "General Medicine", "Comprehensive diagnostic health checkups, infectious disease management, autoimmune evaluations, and multi-system internal medicine care." ],
  [ "Plastic Surgery", "Reconstructive microsurgery, post-trauma/post-oncology reconstruction, burn care, and aesthetic/cosmetic surgical procedures." ]
], { intro: "We facilitate comprehensive clinical care, advanced diagnostics, and surgical interventions across 19 specialized medical disciplines." } );

const journey = g( "journey", "Your step-by-step patient journey", [
  [ "Step 1 — Local Healthcare Professional Referral", "Your journey begins with a referral from your local physician or healthcare provider in your home country, ensuring continuity and clear clinical background from day one." ],
  [ "Step 2 — Online Medical Record Scrutiny", "Your diagnostic reports, scans, and clinical history are securely uploaded and reviewed online by our medical advisory panel and specialist hospital teams in India." ],
  [ "Step 3 — Online Patient–Counsellor Interaction", "A dedicated Venvi Medical Counsellor connects with you online to discuss proposed treatment options, estimated hospital stay, travel logistics, and complete package costs." ],
  [ "Step 4 — Online Patient–Doctor Interaction", "Prior to booking your travel, you engage in a direct video tele-consultation with your treating specialist in India to clarify clinical expectations and finalize your treatment plan." ],
  [ "Step 5 — Arrival & Hospital Admission in India", "Upon receiving your Medical Visa assistance, you travel to India where your personal Venvi Guide welcomes you at the airport and coordinates seamless hospital admission." ],
  [ "Step 6 — Specialized Treatment & Personalized Care", "You undergo your scheduled treatment or surgery under the care of leading specialists, supported around the clock by your personal guide and clinical nursing team." ],
  [ "Step 7 — Discharge & Safe Return Home", "Following post-operative stabilization and clearance to fly, we compile your complete clinical discharge summary, arrange prescribed medications, and assist with your return travel to your home country." ],
  [ "Step 8 — Periodical Reviews via Your Referring Doctor", "Once you return home, Venvi Healthcare coordinates scheduled online follow-up reviews alongside your local referring doctor—and ensures uninterrupted supply of any required follow-up medications." ]
], { intro: "We follow a structured, transparent 8-step care pathway so you and your family know exactly what to expect at every stage." } );

/* ---------- Shared ---------- */

const directors = [
  { id: "vivek", name: "Vivek Reddy Thipireddy", role: "Managing Director", phone: "+91 95500 00098", email: "vivek@venvihealthcare.com" },
  { id: "vinay", name: "Vinay Reddy Thipireddy", role: "Director", phone: "+91 81848 95989", email: "vinay@venvihealthcare.com" }
];

export const siteContent: SiteContent = {
  name: "venvi",
  title: "Venvi Healthcare",
  pack: wideRoom,
  layout: "margin",
  header: {
    name: "Venvi Healthcare",
    logo,
    logoOnDark,
    home: "/",
    start: [
      { label: "About Us", href: "/about" },
      { label: "Vision & Our Pillars", href: "/vision" },
      { label: "Products & Services", href: "/products", children: productNav }
    ],
    end: [
      { label: "Quality & Logistics", href: "/quality" },
      { label: "Contact Us", href: "/contact" }
    ]
  },
  hero: (
    <TextHero
      title="Bridging Global Healthcare Access with Precision Pharmaceutical Supply & Medical Tourism"
      lede="From life-saving Critical Care formulations, Biosimilars, and Oncology therapies to end-to-end international Medical Tourism facilitation, Venvi Healthcare delivers affordability, punctuality in supply, high-class packaging, and uncompromised logistics—without ever compromising on product quality."
      action={ actions( [ "Explore Product Portfolio", "/products" ], [ "Partner With Us", "/contact" ] ) }
    />
  ),
  footer: {
    contact: { label: "Get in touch", text: "Product catalogs, quotes, partnerships and international patient care", action: <TextLink href="/contact">Request a consultation</TextLink> },
    address: { label: "Venvi Healthcare Private Limited", lines: [ ADDRESS, "Monday – Saturday | 9:00 AM – 7:00 PM IST" ], action: mail( EMAIL_GENERAL ) },
    copyright: "© 2026 Venvi Healthcare Private Limited. All rights reserved."
  },
  after: (
    <>
      <ValueColumns title="The Venvi operational motto" values={ motto } />
      <MenuList groups={ [ verticals ] } />
      <EmblemBand
        ground={ FOREST }
        ink={ WHITE }
        title="Looking for a Reliable Pharmaceutical Supply Partner or International Patient Care Coordinator?"
        lede="Connect with our institutional procurement desk or medical tourism team for product catalogs, quotes, and bilateral partnership inquiries."
        links={ [ { label: "Request a Consultation", href: "/contact" }, { label: "Products & Services", href: "/products" }, { label: "Medical Tourism", href: "/medical-tourism" } ] }
      />
    </>
  ),
  pages: {
    about: {
      title: "About Us",
      description: "Venvi Healthcare Private Limited is an integrated pharmaceutical supply and healthcare facilitation enterprise registered in Karimnagar, Telangana, India.",
      content: (
        <>
          <TextHero
            size="page"
            eyebrow="About Us — Company Profile"
            title="Who we are"
            lede="Venvi Healthcare Private Limited (incorporated October 12, 2026; registered in Karimnagar, Telangana, India) is an integrated pharmaceutical supply and healthcare facilitation enterprise. Operating across specialty pharmaceutical wholesale distribution and international medical tourism, Venvi Healthcare serves as a trusted bridge between certified global manufacturers, multi-specialty hospitals, healthcare practitioners, and patients."
          />
          <EmblemBand
            ground={ GREEN }
            ink={ WHITE }
            title="Every patient and clinician deserves timely access to world-class, affordable medical products delivered with zero compromise on quality."
            lede="In an industry where delays or temperature excursions can compromise patient outcomes, Venvi Healthcare was built on this single, uncompromising principle."
          />
          <ValueColumns
            title="What sets us apart"
            values={ [
              { id: "eco", title: "Integrated Healthcare Ecosystem", text: <p>Unlike conventional distributors, we unite specialty pharmaceutical supply (Oncology, Biosimilars, Critical Care) with international patient facilitation—enabling continuous care from hospital admission in India to post-discharge medication supply in the patient’s home country.</p>, ground: MIST },
              { id: "comp", title: "Strict Regulatory Compliance", text: <p>Every batch distributed by Venvi Healthcare undergoes rigorous vendor qualification, Certificate of Analysis (CoA) verification, and complete batch traceability.</p>, ground: SOFT },
              { id: "agile", title: "Customer-Centric Agility", text: <p>Whether fulfilling an urgent ICU injectable order or coordinating a complex multi-specialty international patient itinerary, our operations are engineered for speed, transparency, and accountability.</p>, ground: LIME }
            ] }
          />
          <SplitBlock variant="full" ground={ MIST } ink={ FOREST } text="Our vision, mission and the four pillars that anchor our growth." action={ <TextLink href="/vision" underline="hover">Vision & Our Pillars →</TextLink> } />
          <ContactDetails
            title="Leadership"
            rows={ directors.map( d => ( { id: d.id, label: d.role, content: <><p>{ d.name }</p><p>{ tel( d.phone ) }</p><p>{ mail( d.email ) }</p></> } ) ) }
          />
        </>
      )
    },
    vision: {
      title: "Vision & Our Pillars",
      description: "Venvi Healthcare's vision, mission and four foundational pillars: patients, healthcare professionals, employees and shareholders.",
      content: (
        <>
          <TextHero size="page" eyebrow="Vision, Mission & Our Four Foundational Pillars" title="Our vision" lede="To emerge as a globally trusted leader in integrated pharmaceutical distribution and medical tourism, setting the benchmark for accessible, reliable, and life-saving healthcare solutions across domestic and international markets." />
          <ValueColumns
            title="Our mission"
            values={ [
              { id: "m1", title: "Democratize Specialty Therapies", text: <p>Make high-efficacy Critical Care, Biosimilar, and Oncology treatments affordable and accessible to hospitals and patients worldwide.</p>, ground: MIST },
              { id: "m2", title: "Simplify Cross-Border Care", text: <p>Deliver ethical, transparent, and stress-free medical tourism experiences connecting international patients with India’s premier clinical institutions.</p>, ground: SOFT },
              { id: "m3", title: "Protect Therapeutic Integrity", text: <p>Maintain zero-defect packaging and precision cold-chain logistics so every medicine and device performs at peak clinical efficacy.</p>, ground: LIME }
            ] }
          />
          <ValueColumns
            title="Our four foundational pillars"
            lede="Venvi Healthcare’s sustainable growth and ethical governance are anchored by four equally prioritized stakeholder pillars."
            values={ [
              { id: "p1", title: "Patients — Care Without Compromise", text: <p>Patients are the reason we exist. We safeguard human life by ensuring uninterrupted access to authentic, temperature-verified medicines at affordable prices, while supporting international patients with compassionate, transparent clinical travel care.</p>, ground: MIST },
              { id: "p2", title: "Healthcare Professionals — Empowering Clinical Excellence", text: <p>Doctors, oncologists, intensivists, and hospital pharmacists rely on predictable therapeutic outcomes. We equip medical professionals with verified formulations, dependable device performance, and punctual supply chains so they can focus entirely on saving lives.</p>, ground: SOFT },
              { id: "p3", title: "Employees — Culture of Accountability & Growth", text: <p>Our people power our promise. We foster a safe, collaborative, and merit-driven workplace where every team member—from cold-chain specialists to patient coordinators—is trained, empowered, and proud of the lives they impact.</p>, ground: LIME },
              { id: "p4", title: "Shareholders — Sustainable & Ethical Value Creation", text: <p>We build long-term financial resilience through disciplined governance, transparent operations, scalable multi-vertical partnerships, and high operational efficiency—delivering consistent, compliant growth for our stakeholders.</p>, ground: MIST }
            ] }
          />
        </>
      )
    },
    products: {
      title: "Products & Services",
      description: "Medical tourism, critical care products, biosimilars, oncology products, medical devices and hospital supplies from WHO-GMP, USFDA and EU-GMP certified partners.",
      content: (
        <>
          <TextHero size="page" eyebrow="Products & Services" title="Detailed product & service portfolio" lede="Medical Tourism, Critical Care, Biosimilars, Oncology, Medical Devices and Hospital Supplies—sourced strictly from WHO-GMP, USFDA, and EU-GMP certified manufacturing partners." action={ actions( [ "Request product catalogs & quotes", "/contact" ] ) } />
          <MenuList groups={ products } note={ <>For product catalogs and quotes, <TextLink href="/contact">contact our institutional procurement desk</TextLink>.</> } />
        </>
      )
    },
    "medical-tourism": {
      title: "Medical Tourism",
      description: "World-class medical care in India. Venvi Healthcare connects international patients with JCI- and NABH-accredited hospitals across 19 specialties.",
      content: (
        <>
          <TextHero
            size="page"
            eyebrow="International Medical Tourism"
            title="World-Class Medical Care in India, Tailored Around Every Patient"
            lede="Venvi Healthcare Private Limited connects international patients with India’s leading JCI- and NABH-accredited multi-specialty hospitals and renowned clinical specialists. Guided by our core commitment to affordability, punctuality, uncompromised logistics, and clinical excellence, we manage every step of your medical journey—from initial specialist consultation in your home country to post-treatment recovery and ongoing pharmaceutical care."
            action={ actions( [ "Request a confidential consultation", "/contact?interest=Medical%20Tourism" ] ) }
          />
          <MenuList groups={ [ features ] } />
          <MenuList groups={ [ specialties ] } />
          <MenuList groups={ [ journey ] } />
          <EmblemBand
            ground={ GREEN }
            ink={ WHITE }
            title="Begin Your Healing Journey Today"
            lede={ <>Have medical reports ready for evaluation or need a customized treatment estimate? Connect with our International Patient Desk at <a className="underline" href={ `mailto:${ EMAIL_TOURISM }` }>{ EMAIL_TOURISM }</a> for a confidential online consultation.</> }
            links={ [ { label: "Contact the International Patient Desk", href: "/contact?interest=Medical%20Tourism" } ] }
          />
        </>
      )
    },
    quality: {
      title: "Quality & Logistics",
      description: "Certified sourcing, high-class packaging and validated 2°C–8°C cold-chain logistics at Venvi Healthcare.",
      content: (
        <>
          <TextHero size="page" eyebrow="Quality Assurance, Packaging & Cold-Chain Logistics" title="Quality without compromise" lede="At Venvi Healthcare, quality is built into every stage of procurement, storage, and transit." />
          <ValueColumns
            title="How we protect every shipment"
            values={ [
              { id: "src", title: "Certified Sourcing", text: <p>Exclusive partnerships with WHO-GMP, USFDA, and EU-GMP compliant manufacturers.</p>, ground: MIST },
              { id: "pk", title: "High-Class Packaging", text: <p>Shock-absorbent inserts for fragile glass vials and pre-filled syringes (PFS), moisture-barrier foil blisters, tamper-evident holographic seals, and heavy-duty export cartons.</p>, ground: SOFT },
              { id: "cc", title: "Uncompromised Cold-Chain & Fleet Logistics", text: <p>Dedicated temperature-controlled warehousing, phase-change cooling packs, GPS-tracked dispatch, and continuous digital temperature logging to ensure zero thermal excursions.</p>, ground: LIME }
            ] }
          />
        </>
      )
    },
    contact: {
      title: "Contact Us",
      description: "Contact Venvi Healthcare Pvt Ltd, Karimnagar, Telangana, for product catalogs, quotes, partnerships and medical tourism enquiries.",
      content: (
        <ContactDetails
          title="Get in Touch with Venvi Healthcare Pvt Ltd"
          rows={ [
            { id: "enquiry", label: "Quick inquiry", content: <><p>Whether you are a hospital procurement head, pharmaceutical distributor, medical device buyer, or international medical tourism facilitator, our team is ready to assist you.</p><ContactDetailsForm subject="Website enquiry" /></> },
            { id: "email", label: "Email", content: <><p>Products and partnerships<br />{ mail( EMAIL_GENERAL ) }</p><p>Medical tourism — International Patient Desk<br />{ mail( EMAIL_TOURISM ) }</p></> },
            { id: "people", label: "Directors", content: <>{ directors.map( d => <p key={ d.id }>{ d.name }, { d.role }<br />{ tel( d.phone ) } · { mail( d.email ) }</p> ) }</> },
            { id: "office", label: "Corporate office", content: <p>Venvi Healthcare Private Limited<br />{ ADDRESS }</p> },
            { id: "hours", label: "Business hours", content: <p>Monday – Saturday | 9:00 AM – 7:00 PM IST</p> }
          ] }
        />
      )
    }
  }
};
