import { initHeroParticles } from './hero-particles.js';

const STREAM_METADATA = {
  all: {
    badge: "🌟 Complete Educational Compass",
    title: "All Career Pathways Across India & Maharashtra",
    desc: "Browse through all major professional, technical, medical, corporate, and competitive tracks. Use the stage filters above or search directly for your target examination.",
    tip: "Dedicated silent desk focus at Ideal Study Library Nerul West improves daily retention by 300% for competitive syllabus mastery."
  },
  after_10th: {
    badge: "📌 Stage 1: Opportunities After Class 10th (SSC / CBSE / ICSE)",
    title: "Foundation Streams, 3-Yr Diplomas & ITI Trades",
    desc: "Class 10th marks the first major crossroads. Students can opt for 11th-12th Science, Commerce, or Arts, or pursue job-ready 3-Year Polytechnic Engineering Diplomas (with direct 2nd-year B.Tech lateral entry) and ITI trade certifications.",
    tip: "A 3-Year Polytechnic Diploma allows direct lateral admission to the 2nd year of Engineering (B.Tech/B.E.) without giving JEE Main!"
  },
  after_12th_pcm: {
    badge: "🔬 Stage 2: Opportunities After 12th Science (PCM)",
    title: "Engineering, Defence, Aviation, Architecture & Pure Science",
    desc: "Physics, Chemistry, and Mathematics open gateways to premier engineering colleges (IITs, NITs, VJTI, COEP), officer commissions in Armed Forces (NDA), commercial aviation (DGCA CPL), Merchant Navy, and high-impact computing careers.",
    tip: "Cracking JEE Main and MHT-CET requires at least 6 to 8 hours of daily uninterrupted problem-solving at a distraction-free library desk."
  },
  after_12th_pcb: {
    badge: "🩺 Stage 2: Opportunities After 12th Science (PCB)",
    title: "Medicine, Dental, Pharmacy, Nursing, Physiotherapy & Allied Sciences",
    desc: "Physics, Chemistry, and Biology lead to high-respect healthcare vocations: MBBS, BDS, BAMS, BHMS, B.Pharm, 6-Year Doctor of Pharmacy (Pharm.D), B.Sc Nursing, Physiotherapy (BPT), and agricultural sciences.",
    tip: "NEET-UG biology requires line-by-line NCERT memorization. Ideal Study Library provides silent air-conditioned cubicles tailored for multi-hour memorization drills."
  },
  after_12th_commerce: {
    badge: "💼 Stage 2: Opportunities After 12th Commerce",
    title: "Chartered Accountancy (CA), Company Secretary, Banking & Corporate Finance",
    desc: "Commerce offers prestigious professional credentials including Chartered Accountancy (ICAI), CS, CMA, global CFA, Actuarial Science, and premier corporate management degrees (IIM 5-Year IPM, BAF, BMS, BBA).",
    tip: "CA Foundation and Inter require rigorous 8-10 hour daily study blocks. Our 24/7 dedicated scholar cubicles are chosen by CA aspirants across Navi Mumbai."
  },
  after_12th_arts: {
    badge: "⚖️ Stage 2: Opportunities After 12th Arts & Humanities",
    title: "5-Year Law, Civil Services (UPSC/MPSC), Design, Media & Psychology",
    desc: "Arts & Humanities is a powerhouse for leadership careers: 5-Year Integrated Law (NLUs via CLAT), early Civil Services foundation, National Institute of Design (NID), journalism, and clinical psychology.",
    tip: "CLAT and UPSC foundation require consistent reading of national editorials, law reviews, and daily current affairs in a quiet environment."
  },
  direct_govt: {
    badge: "🎯 Direct Entry: Government, Police & Defence Examinations",
    title: "Immediate Job Entry After 10th & 12th Standard",
    desc: "Aspirants who wish to enter government service immediately can appear for Central Ministries (SSC CHSL, SSC MTS), Maharashtra Police Bharti, Indian Railways (RRB NTPC/ALP), and Armed Forces Agniveer cadres with permanent absorption avenues.",
    tip: "Police Bharti and SSC exams require balancing daily physical training with disciplined written test practice on library desks."
  }
};

const CAREER_PATHWAYS = [
  // -------------------------------------------------------------
  // 1. AFTER 10TH OPPORTUNITIES
  // -------------------------------------------------------------
  {
    id: "path-10-polytechnic",
    stage: "after_10th",
    categoryLabel: "📌 3-Year Technical Diploma",
    title: "Polytechnic Engineering Diploma",
    subtitle: "3 Years • Direct 2nd-Year Lateral B.Tech / B.E. Entry",
    eligibility: "Class 10th (SSC/CBSE) with Science & Maths (min 35–50% aggregate)",
    entranceExams: ["MSBTE Centralized CAP", "State Polytechnic CET", "Merit-based"],
    topColleges: "Govt. Polytechnic Mumbai, VJTI Mumbai, Bharati Vidyapeeth, MSBTE Affiliated Colleges",
    careerScope: "Junior Engineer (JE) in PWD, Railways, MSEB, or Direct Admission to 2nd Year B.Tech without JEE",
    salaryScale: "₹3.2 - ₹6.5 LPA (Starting JE) / Direct Degree Entry",
    studyHours: "4 - 6 hrs daily",
    keywords: "polytechnic diploma mechanical civil computer electrical msbte 10th engineering"
  },
  {
    id: "path-10-science-pcm",
    stage: "after_10th",
    categoryLabel: "📌 Higher Secondary (Class 11–12)",
    title: "Class 11–12 Science (PCM / PCMB)",
    subtitle: "2 Years • Gateway to Engineering, Aviation, Defence & Tech",
    eligibility: "Class 10th pass with Science & Mathematics (min 55–60% recommended)",
    entranceExams: ["FYJC Online Centralized Admission Process (CAP Maharashtra)"],
    topColleges: "Ruia Junior College, Fergusson Pune, Pace Junior Science, Bhavan's, St. Xavier's Mumbai",
    careerScope: "Prerequisite for JEE Main, MHT-CET, NEET, NDA, Commercial Pilot, Merchant Navy, B.Arch",
    salaryScale: "Higher Secondary Foundation Stage",
    studyHours: "6 - 8 hrs daily",
    keywords: "11th 12th science pcm pcmb fyjc junior college engineering medical"
  },
  {
    id: "path-10-commerce",
    stage: "after_10th",
    categoryLabel: "📌 Higher Secondary (Class 11–12)",
    title: "Class 11–12 Commerce (With / Without Maths)",
    subtitle: "2 Years • Gateway to CA, CS, CMA, Banking & Finance",
    eligibility: "Class 10th pass from recognized SSC / CBSE / ICSE board",
    entranceExams: ["FYJC Online Centralized Admission Process (Mumbai & Pune)"],
    topColleges: "NM College Vile Parle, HR College Churchgate, RA Podar Matunga, Symbiosis Pune",
    careerScope: "Prerequisite for CA Foundation, CS CSEET, CMA Foundation, B.Com, BAF, BMS, BBA",
    salaryScale: "Higher Secondary Foundation Stage",
    studyHours: "4 - 6 hrs daily",
    keywords: "11th 12th commerce ca cs cma fyjc podar nm hr bcom finance"
  },
  {
    id: "path-10-arts",
    stage: "after_10th",
    categoryLabel: "📌 Higher Secondary (Class 11–12)",
    title: "Class 11–12 Arts & Humanities",
    subtitle: "2 Years • Gateway to Law, Civil Services, Design & Media",
    eligibility: "Class 10th pass from recognized board",
    entranceExams: ["FYJC Online Centralized Admission Process"],
    topColleges: "St. Xavier's College Mumbai, Sophia College, Fergusson Pune, Ruia College",
    careerScope: "Prerequisite for 5-Year Law (CLAT), UPSC / MPSC Civil Services, Design (NID), Journalism",
    salaryScale: "Higher Secondary Foundation Stage",
    studyHours: "4 - 5 hrs daily",
    keywords: "11th 12th arts humanities upsc clat law design fyjc xaviers"
  },
  {
    id: "path-10-iti",
    stage: "after_10th",
    categoryLabel: "📌 Industrial Technical Certification",
    title: "ITI Trades (Electrician, Fitter, Machinist)",
    subtitle: "1 to 2 Years • Job-Ready Industry Technical License",
    eligibility: "Class 10th pass (some trades accept Class 8th)",
    entranceExams: ["DVET Maharashtra ITI Online Admissions", "All India Trade Test (AITT)"],
    topColleges: "Government ITI Nerul, ITI Dadar, ITI Thane, MSBVE Centers across Maharashtra",
    careerScope: "Indian Railways ALP/Technician, BHEL, Tata Motors, Ordnance Factories, PSU Maintenance",
    salaryScale: "₹2.8 - ₹5.5 LPA (Central/State Pay Level 2-4)",
    studyHours: "3 - 5 hrs daily",
    keywords: "iti dvet electrician fitter machinist railway technician dvet nerul"
  },
  {
    id: "path-10-paramedical",
    stage: "after_10th",
    categoryLabel: "📌 Allied Healthcare Diploma",
    title: "Paramedical & Medical Lab Diplomas",
    subtitle: "2 Years • DMLT, X-Ray Tech, Ophthalmic & Dialysis Support",
    eligibility: "Class 10th or 12th pass with Science basics",
    entranceExams: ["State Paramedical Board Merit", "MSBVE Healthcare Admissions"],
    topColleges: "KEM Hospital Paramedical School, Apollo Medskills, D.Y. Patil Institute Navi Mumbai",
    careerScope: "Medical Lab Technician, Radiographer, Dialysis Operator, Hospital Diagnostic Associate",
    salaryScale: "₹2.5 - ₹5.0 LPA",
    studyHours: "4 - 5 hrs daily",
    keywords: "paramedical dmlt lab technician x-ray hospital healthcare diploma 10th"
  },
  {
    id: "path-10-defence-govt",
    stage: "after_10th",
    categoryLabel: "📌 Direct Government Entry",
    title: "Direct Govt & Defence Entry (SSC MTS & Agniveer)",
    subtitle: "Immediate Recruitment • Matriculation Level",
    eligibility: "Class 10th pass; Age 17.5 to 25 years (as per notification)",
    entranceExams: ["SSC MTS (Multi-Tasking Staff)", "Indian Army Agniveer Tradesman", "Navy MR", "India Post GDS"],
    topColleges: "Government Training Centers, Regimental Regimental Centers",
    careerScope: "Multi-Tasking Staff in Central Ministries, Army Agniveer, Navy Steward/Chef, Postal GDS",
    salaryScale: "₹22,000 - ₹34,000 / month (Central Pay Level 1)",
    studyHours: "5 - 7 hrs daily",
    keywords: "ssc mts army agniveer navy mr post office gds government job 10th pass"
  },

  // -------------------------------------------------------------
  // 2. AFTER 12TH SCIENCE — PCM
  // -------------------------------------------------------------
  {
    id: "path-12-pcm-cs-it",
    stage: "after_12th_pcm",
    categoryLabel: "🔬 12th Science PCM • Tech",
    title: "Computer Science & Engineering (B.Tech / B.E.)",
    subtitle: "4 Years • Software Architecture, AI & Cloud Computing",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (min 50–75% aggregate)",
    entranceExams: ["JEE Main", "JEE Advanced", "MHT-CET (Maharashtra)", "BITSAT", "VITEEE"],
    topColleges: "IIT Bombay, VJTI Mumbai, COEP Pune, BITS Pilani, NIT Trichy, SPIT Mumbai",
    careerScope: "Software Development Engineer (SDE), Cloud Architect, AI Specialist, Product Engineer",
    salaryScale: "₹8.5 - ₹35+ LPA (Top tech campuses ₹45+ LPA)",
    studyHours: "7 - 9 hrs daily",
    keywords: "engineering btech cs it computer science jee main advanced mht cet vjti coep"
  },
  {
    id: "path-12-pcm-nda",
    stage: "after_12th_pcm",
    categoryLabel: "🔬 12th Science PCM • Armed Forces",
    title: "National Defence Academy (NDA) — Armed Forces Officers",
    subtitle: "3 Yrs NDA + 1 Yr IMA/INA/AFA • Commissioned Gazetted Officers",
    eligibility: "10+2 with PCM (Air Force & Navy) or any stream (Army); Unmarried; Age 16.5–19.5 yrs",
    entranceExams: ["UPSC NDA & NA Exam (April / September)", "5-Day SSB Interview", "Medical Board"],
    topColleges: "National Defence Academy (Khadakwasla, Pune)",
    careerScope: "Lieutenant (Army), Sub-Lieutenant (Navy), Flying Officer (Air Force) ➔ General / Admiral",
    salaryScale: "₹56,100 - ₹1,77,500 / mo (Level 10 Gazetted + Military Service Pay + Allowances)",
    studyHours: "6 - 8 hrs daily (Written + Physical)",
    keywords: "nda upsc defence army navy air force lieutenant khadakwasla pune ssb"
  },
  {
    id: "path-12-pcm-pilot",
    stage: "after_12th_pcm",
    categoryLabel: "🔬 12th Science PCM • Aviation",
    title: "Commercial Pilot License (DGCA CPL)",
    subtitle: "18 to 24 Months • 200 Flying Hours + Airline Type Rating",
    eligibility: "10+2 with Physics & Mathematics (min 50%); Class 1 DGCA Medical Fitness",
    entranceExams: ["DGCA Theory Exams (Navigation, Met, Regs)", "Airline Cadet Pilot Assessments"],
    topColleges: "IGRUA Raebareli, NFTI Gondia, Chimes Aviation, CAE Oxford, FTA Adelaide",
    careerScope: "First Officer (Co-Pilot) ➔ Commercial Airline Captain ➔ Commander in Air India, IndiGo",
    salaryScale: "₹18 - ₹45 LPA (Starting First Officer ₹1.8L - ₹2.5L/mo)",
    studyHours: "5 - 7 hrs daily",
    keywords: "commercial pilot cpl dgca igrua aviation cadet pilot indigo air india flying"
  },
  {
    id: "path-12-pcm-architecture",
    stage: "after_12th_pcm",
    categoryLabel: "🔬 12th Science PCM • Design & Planning",
    title: "Bachelor of Architecture (B.Arch)",
    subtitle: "5 Years • Council of Architecture (COA) Licensed Architect",
    eligibility: "10+2 with PCM (min 50%) or 10+3 Diploma with Mathematics",
    entranceExams: ["NATA (National Aptitude Test in Architecture)", "JEE Main Paper 2 (B.Arch)"],
    topColleges: "Sir J.J. College of Architecture Mumbai, SPA New Delhi, CEPT Ahmedabad, IIT Roorkee",
    careerScope: "Licensed Architect, Urban Designer, Sustainable Green Building Consultant, Interior Architect",
    salaryScale: "₹5.5 - ₹16 LPA (High private practice potential)",
    studyHours: "5 - 7 hrs daily",
    keywords: "architecture barch nata jee paper 2 sir jj college spa cept design"
  },
  {
    id: "path-12-pcm-merchant-navy",
    stage: "after_12th_pcm",
    categoryLabel: "🔬 12th Science PCM • Maritime",
    title: "Merchant Navy (Nautical Science & Marine Engg)",
    subtitle: "3 to 4 Years • High Seas Global Commercial Fleet",
    eligibility: "10+2 with PCM (min 60% aggregate) & 50% in English; 6/6 Eyesight",
    entranceExams: ["IMU-CET (Indian Maritime University Entrance)", "Shipping Company Sponsorships"],
    topColleges: "T.S. Chanakya Navi Mumbai, Marine Engineering & Research Institute (MERI), Anglo-Eastern",
    careerScope: "Deck Cadet ➔ 3rd Officer ➔ Master Captain, or Marine Engineer ➔ Chief Engineer",
    salaryScale: "₹8.0 - ₹30+ LPA (Tax-exempt NRI status while at sea)",
    studyHours: "5 - 7 hrs daily",
    keywords: "merchant navy imu cet ts chanakya marine engineering nautical science shipping"
  },
  {
    id: "path-12-pcm-pure-science",
    stage: "after_12th_pcm",
    categoryLabel: "🔬 12th Science PCM • Research",
    title: "Pure Science, Space & Quantum Research (B.S. - M.S.)",
    subtitle: "5 Years • Dual Degree at India's Premier Science Institutes",
    eligibility: "10+2 with PCM / PCMB (min 60–75% aggregate)",
    entranceExams: ["IAT (IISER Aptitude Test)", "NEST (NISER / UM-DAE CEBS)", "JEE Advanced"],
    topColleges: "IISc Bangalore, IISER Pune, NISER Bhubaneswar, UM-DAE CEBS Mumbai, TIFR",
    careerScope: "ISRO / BARC Scientist, Quantum Computing Physicist, Cryptographer, University Professor",
    salaryScale: "₹7.0 - ₹18 LPA (Level 10 Scientist / Corporate R&D)",
    studyHours: "7 - 9 hrs daily",
    keywords: "iiser iisc niser nest iat research scientist isro physics maths space"
  },
  {
    id: "path-12-pcm-data-ai",
    stage: "after_12th_pcm",
    categoryLabel: "🔬 12th Science PCM • Computing",
    title: "Artificial Intelligence & Data Science (B.Tech / B.S.)",
    subtitle: "4 Years • Machine Learning, Big Data & Neural Systems",
    eligibility: "10+2 with Physics and Mathematics (min 50–60%)",
    entranceExams: ["JEE Main", "MHT-CET", "IIT Madras BS Data Science Qualifier"],
    topColleges: "IIT Madras, IIT Bombay, SPIT Mumbai, PICT Pune, MIT-WPU Pune",
    careerScope: "Data Scientist, Machine Learning Engineer, Quantitative Finance Modeler, AI Researcher",
    salaryScale: "₹9.0 - ₹32 LPA",
    studyHours: "6 - 8 hrs daily",
    keywords: "ai data science btech machine learning neural systems iit madras spit pict"
  },

  // -------------------------------------------------------------
  // 3. AFTER 12TH SCIENCE — PCB
  // -------------------------------------------------------------
  {
    id: "path-12-pcb-mbbs",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • Medical",
    title: "MBBS (Bachelor of Medicine & Bachelor of Surgery)",
    subtitle: "5.5 Years (4.5 Yrs Study + 1 Yr Internship) • Registered Medical Practitioner",
    eligibility: "10+2 with Physics, Chemistry, Biology & English (min 50% for Gen, 40% for Reserved); Age 17+",
    entranceExams: ["NEET-UG (National Eligibility cum Entrance Test)"],
    topColleges: "AIIMS New Delhi, Grant Medical College (JJ) Mumbai, Seth GSMC (KEM) Mumbai, AFMC Pune",
    careerScope: "Registered Doctor, Resident Physician, Civil Surgeon, Specialist Surgeon (after MD/MS)",
    salaryScale: "₹9.0 - ₹25 LPA (Junior Resident ₹65k - ₹95k/mo)",
    studyHours: "8 - 10 hrs daily",
    keywords: "mbbs doctor neet ug aiims kem grant medical college surgery medicine pcb"
  },
  {
    id: "path-12-pcb-bds",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • Dental",
    title: "BDS (Bachelor of Dental Surgery)",
    subtitle: "5 Years (4 Yrs Study + 1 Yr Internship) • Dental Surgeon",
    eligibility: "10+2 with PCB (min 50%); NEET-UG qualified",
    entranceExams: ["NEET-UG"],
    topColleges: "Govt Dental College & Hospital Mumbai, Nair Hospital Dental Mumbai, D.Y. Patil Dental",
    careerScope: "Dental Surgeon, Orthodontist, Oral & Maxillofacial Surgeon, Private Clinic Consultant",
    salaryScale: "₹5.0 - ₹14 LPA",
    studyHours: "7 - 9 hrs daily",
    keywords: "bds dental surgeon neet ug nair hospital gdc mumbai teeth dentist"
  },
  {
    id: "path-12-pcb-ayush",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • AYUSH",
    title: "BAMS & BHMS (Ayurvedic & Homeopathic Medicine)",
    subtitle: "5.5 Years • Traditional Medicine & Holistic Healing Doctor",
    eligibility: "10+2 with PCB (min 50%); NEET-UG qualified",
    entranceExams: ["NEET-UG (State & All India AYUSH Quota)"],
    topColleges: "Podar Ayurved Medical College Worli, Govt Ayurved College Nanded, YMT Ayurved Kharghar",
    careerScope: "Ayurvedic Medical Officer, Panchakarma Consultant, Clinical Researcher, Wellness Director",
    salaryScale: "₹4.8 - ₹12 LPA",
    studyHours: "6 - 8 hrs daily",
    keywords: "bams bhms ayurveda homeopathy neet ug podar worli ayush doctor"
  },
  {
    id: "path-12-pcb-pharmacy",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • Pharmaceutical",
    title: "Pharmacy (B.Pharm & 6-Year Pharm.D Doctorate)",
    subtitle: "4 to 6 Years • Drug Development, Clinical & Formulations",
    eligibility: "10+2 with PCB or PCM (min 45–50%)",
    entranceExams: ["MHT-CET (Pharmacy CAP)", "NEET-UG", "Institutional Entrances"],
    topColleges: "Bombay College of Pharmacy (BCP) Kalina, ICT Mumbai, Poona College of Pharmacy",
    careerScope: "Clinical Pharmacist, Drug Safety Associate, Formulations Scientist, Drug Regulatory Officer",
    salaryScale: "₹4.5 - ₹12 LPA",
    studyHours: "5 - 7 hrs daily",
    keywords: "pharmacy bpharm pharmd mht cet bcp kalina ict mumbai drugs pharma"
  },
  {
    id: "path-12-pcb-nursing",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • Nursing",
    title: "B.Sc Nursing & Critical Care",
    subtitle: "4 Years • High Global & Central Government Demand",
    eligibility: "10+2 with PCB and English (min 45–50%); Age 17 to 35 years",
    entranceExams: ["Maharashtra State B.Sc Nursing CET", "NEET-UG (for Central & Military Colleges)"],
    topColleges: "Armed Forces Medical Services (MNS), GMC Nursing Mumbai, Tata Memorial Hospital",
    careerScope: "AIIMS Nursing Officer (Level 7: ₹75,000/mo), Critical Care Nurse, Global Nurse (UK/US/Gulf)",
    salaryScale: "₹4.5 - ₹12 LPA (AIIMS / Global NHS ₹24-38 LPA)",
    studyHours: "5 - 7 hrs daily",
    keywords: "nursing bsc nursing cet mns aiims tata memorial healthcare pcb"
  },
  {
    id: "path-12-pcb-physio",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • Rehabilitation",
    title: "Bachelor of Physiotherapy (BPT)",
    subtitle: "4.5 Years • Sports, Neuro & Orthopaedic Rehabilitation",
    eligibility: "10+2 with PCB (min 50%); NEET-UG qualified in Maharashtra",
    entranceExams: ["NEET-UG (Maharashtra State Common Entrance Test CAP)"],
    topColleges: "Seth GSMC (KEM) Mumbai, Lokmanya Tilak Sion, Sancheti Institute Pune",
    careerScope: "Sports Physiotherapist (BCCI, IPL, Olympic Teams), Neuro-rehab Specialist, Clinical Consultant",
    salaryScale: "₹4.2 - ₹11 LPA",
    studyHours: "5 - 7 hrs daily",
    keywords: "bpt physiotherapy kem sion sports physio rehabilitation neet ug"
  },
  {
    id: "path-12-pcb-biotech",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • Life Sciences",
    title: "Biotechnology & Bioinformatics (B.Sc / B.Tech)",
    subtitle: "3 to 4 Years • Genetic Engineering & Vaccine Innovation",
    eligibility: "10+2 with PCB or PCMB (min 50%)",
    entranceExams: ["MHT-CET", "CUET-UG", "Institutional CETs"],
    topColleges: "ICT Mumbai, D.Y. Patil University, VIT Vellore, St. Xavier's Mumbai",
    careerScope: "Molecular Biologist, Vaccine Researcher (Serum Institute, Bharat Biotech), Geneticist",
    salaryScale: "₹5.0 - ₹14 LPA",
    studyHours: "5 - 7 hrs daily",
    keywords: "biotechnology btech bsc genetics bioinformatics serum institute ict"
  },
  {
    id: "path-12-pcb-agri",
    stage: "after_12th_pcb",
    categoryLabel: "🩺 12th Science PCB • Agriculture",
    title: "B.Sc (Honours) Agriculture & Horticulture",
    subtitle: "4 Years • Agri-Tech, Farm Sciences & Banking AFO",
    eligibility: "10+2 with PCB or PCMB (min 50%)",
    entranceExams: ["ICAR AIEEA (CUET-UG)", "MHT-CET (Agriculture CAP Maharashtra)"],
    topColleges: "MPKV Rahuri, PDKV Akola, VNMKV Parbhani, Dr. BSKKV Dapoli",
    careerScope: "Agriculture Field Officer (AFO in Nationalised Banks), Agronomist, Food Inspector, Seed Scientist",
    salaryScale: "₹4.8 - ₹11 LPA",
    studyHours: "5 - 7 hrs daily",
    keywords: "agriculture bsc agri icar aieea mht cet mpkv rahuri afo bank officer"
  },

  // -------------------------------------------------------------
  // 4. AFTER 12TH COMMERCE
  // -------------------------------------------------------------
  {
    id: "path-12-comm-ca",
    stage: "after_12th_commerce",
    categoryLabel: "💼 12th Commerce • Professional",
    title: "Chartered Accountancy (CA) — ICAI",
    subtitle: "4.5 to 5 Years • India's Highest Statutory Accounting Qualification",
    eligibility: "10+2 passed in any stream (Commerce preferred); Register with ICAI",
    entranceExams: ["CA Foundation (June & December)", "CA Intermediate", "CA Final", "3-Yr Articleship"],
    topColleges: "The Institute of Chartered Accountants of India (ICAI) + Articleship at Big 4 / Top Firms",
    careerScope: "Statutory Auditor, Chief Financial Officer (CFO), Partner in CA Firm, Corporate Tax Advisor",
    salaryScale: "₹10 - ₹32+ LPA (ICAI campus placement average ₹12.5 LPA)",
    studyHours: "8 - 10 hrs daily",
    keywords: "ca chartered accountant icai foundation intermediate final articleship audit"
  },
  {
    id: "path-12-comm-cs",
    stage: "after_12th_commerce",
    categoryLabel: "💼 12th Commerce • Corporate Law",
    title: "Company Secretary (CS) — ICSI",
    subtitle: "3 to 4 Years • Corporate Governance & Legal Compliance",
    eligibility: "10+2 in any stream (except fine arts)",
    entranceExams: ["CSEET (CS Executive Entrance Test)", "CS Executive", "CS Professional"],
    topColleges: "The Institute of Company Secretaries of India (ICSI) + Secretarial Training",
    careerScope: "Chief Compliance Officer, Corporate Legal Advisor, Board Secretary, SEBI Regulatory Head",
    salaryScale: "₹7.5 - ₹18 LPA",
    studyHours: "6 - 8 hrs daily",
    keywords: "cs company secretary icsi cseet executive corporate governance sebi"
  },
  {
    id: "path-12-comm-cma",
    stage: "after_12th_commerce",
    categoryLabel: "💼 12th Commerce • Costing",
    title: "Cost & Management Accountant (CMA) — ICMAI",
    subtitle: "3 to 4 Years • Industrial Costing, Pricing & PSU Audits",
    eligibility: "10+2 passed from recognized board",
    entranceExams: ["CMA Foundation", "CMA Intermediate", "CMA Final"],
    topColleges: "The Institute of Cost Accountants of India (ICMAI)",
    careerScope: "Cost Auditor, Financial Controller, Budget Analyst in PSUs (ONGC, IOCL, BHEL, Coal India)",
    salaryScale: "₹7.5 - ₹18 LPA",
    studyHours: "6 - 8 hrs daily",
    keywords: "cma cost management accountant icmai costing psu audit"
  },
  {
    id: "path-12-comm-ipmat",
    stage: "after_12th_commerce",
    categoryLabel: "💼 12th Commerce • Leadership",
    title: "Integrated Programme in Management (IPM 5-Year at IIMs)",
    subtitle: "5 Years (BBA + MBA) • Direct Entry into Top IIMs after 12th",
    eligibility: "10+2 in any stream with min 60% aggregate (min 55% for Reserved)",
    entranceExams: ["IPMAT Indore", "IPMAT Rohtak", "JIPMAT (IIM Jammu & Bodh Gaya)"],
    topColleges: "IIM Indore, IIM Rohtak, IIM Ranchi, IIM Bodh Gaya, IIM Jammu",
    careerScope: "Management Consultant (McKinsey, BCG), Investment Banker, Brand Manager, Product Lead",
    salaryScale: "₹18 - ₹35+ LPA (IIM Indore IPM average ₹25.6 LPA)",
    studyHours: "6 - 8 hrs daily",
    keywords: "ipmat iim indore rohtak bba mba integrated management consulting"
  },
  {
    id: "path-12-comm-bcom-baf",
    stage: "after_12th_commerce",
    categoryLabel: "💼 12th Commerce • Degree",
    title: "B.Com, BAF (Accounting & Finance) & BMS",
    subtitle: "3 Years • Core University Undergraduate Business Degrees",
    eligibility: "10+2 Commerce (min 45–60% for top colleges)",
    entranceExams: ["Mumbai University Merit CAP", "MAH-BBA/BMS-CET", "CUET-UG"],
    topColleges: "NM College, HR College, RA Podar, Sydenham, Mithibai Mumbai",
    careerScope: "Financial Analyst, Equity Research Associate, Credit Analyst, Junior Audit Associate",
    salaryScale: "₹4.0 - ₹9.5 LPA",
    studyHours: "4 - 6 hrs daily",
    keywords: "bcom baf bms bbi hr college nm college podar finance mumbai university"
  },
  {
    id: "path-12-comm-cfa",
    stage: "after_12th_commerce",
    categoryLabel: "💼 12th Commerce • Global Finance",
    title: "Chartered Financial Analyst (CFA USA) & Wealth Management",
    subtitle: "Global Gold Standard • Portfolio Management & Equity Research",
    eligibility: "Final year of graduation or degree holder (preparation starts in college)",
    entranceExams: ["CFA Level 1, Level 2, Level 3 (CFA Institute USA)"],
    topColleges: "Global Credential recognized in 160+ countries",
    careerScope: "Portfolio Manager, Hedge Fund Analyst, Private Equity Associate, Global Investment Banker",
    salaryScale: "₹12 - ₹35+ LPA",
    studyHours: "5 - 7 hrs daily",
    keywords: "cfa chartered financial analyst equity research portfolio investment banking"
  },
  {
    id: "path-12-comm-actuary",
    stage: "after_12th_commerce",
    categoryLabel: "💼 12th Commerce • Mathematics",
    title: "Actuarial Science (Risk & Insurance Modeling)",
    subtitle: "Mathematical, Statistical & Financial Risk Modeling",
    eligibility: "10+2 with strong Mathematics background (min 60% in Maths advised)",
    entranceExams: ["ACET (Actuarial Common Entrance Test - IAI)", "Core Principles Exams"],
    topColleges: "Institute of Actuaries of India (IAI) & Institute and Faculty of Actuaries (IFoA UK)",
    careerScope: "Actuary (Life, Health, General Insurance), Pension Modeler, Risk Consultant in Global Banks",
    salaryScale: "₹10 - ₹28+ LPA",
    studyHours: "7 - 9 hrs daily",
    keywords: "actuary actuarial science acet iai mathematics risk insurance finance"
  },

  // -------------------------------------------------------------
  // 5. AFTER 12TH ARTS & DESIGN
  // -------------------------------------------------------------
  {
    id: "path-12-arts-law",
    stage: "after_12th_arts",
    categoryLabel: "⚖️ 12th Arts • Legal",
    title: "5-Year Integrated Law (B.A. LL.B / B.B.A. LL.B)",
    subtitle: "5 Years • National Law Universities (NLUs) & Bar Council License",
    eligibility: "10+2 in any stream (min 45% for Gen, 40% for Reserved)",
    entranceExams: ["CLAT (Common Law Admission Test)", "AILET (NLU Delhi)", "MH-CET Law (5 Years)"],
    topColleges: "NLSIU Bengaluru, NALSAR Hyderabad, WBNUJS Kolkata, GLC Mumbai, ILS Law College Pune",
    careerScope: "Corporate Law Associate (Cyril Amarchand, AZB), Litigation Advocate, Civil Judge / Magistrate",
    salaryScale: "₹8.0 - ₹22 LPA (Top tier corporate firms ₹16-20 LPA)",
    studyHours: "6 - 8 hrs daily",
    keywords: "law clat ailet mh cet law llb nlsiu glc mumbai ils pune lawyer"
  },
  {
    id: "path-12-arts-civil-services",
    stage: "after_12th_arts",
    categoryLabel: "⚖️ 12th Arts • Public Service",
    title: "Civil Services Foundation (B.A. + UPSC / MPSC Prep)",
    subtitle: "3 Years Graduation + Competitive Civil Services Examination",
    eligibility: "10+2 in any stream; Graduation required to sit for UPSC Prelims (Age 21+)",
    entranceExams: ["UPSC CSE (Civil Services Exam)", "MPSC Rajyaseva (Maharashtra Gazetted Services)"],
    topColleges: "St. Xavier's Mumbai, Fergusson Pune, Hindu College Delhi, Miranda House",
    careerScope: "IAS (District Collector), IPS (Police Chief), IFS (Diplomat), Dy. Collector, DySP",
    salaryScale: "₹56,100 - ₹2,50,000 / mo (Level 10-17 + Govt Residence, Security & Vehicle)",
    studyHours: "8 - 10 hrs daily",
    keywords: "upsc mpsc ias ips civil services collector dysp government administration"
  },
  {
    id: "path-12-arts-design",
    stage: "after_12th_arts",
    categoryLabel: "⚖️ 12th Arts • Design",
    title: "Bachelor of Design (B.Des — Industrial, Fashion, UI/UX)",
    subtitle: "4 Years • National Institute of Design & NIFT",
    eligibility: "10+2 in any stream (Arts, Commerce or Science)",
    entranceExams: ["NID DAT (National Institute of Design)", "NIFT Entrance Exam", "UCEED (IIT Bombay)"],
    topColleges: "NID Ahmedabad, NIFT Mumbai, IDC School of Design (IIT Bombay), Srishti Bengaluru",
    careerScope: "UI/UX Designer, Industrial Product Designer, Fashion Stylist, Automotive Exterior Designer",
    salaryScale: "₹7.5 - ₹20 LPA",
    studyHours: "5 - 7 hrs daily",
    keywords: "design bdes nid dat nift uceed iit bombay ui ux fashion industrial"
  },
  {
    id: "path-12-arts-media",
    stage: "after_12th_arts",
    categoryLabel: "⚖️ 12th Arts • Media",
    title: "Journalism, Mass Communication & Film (BAMMC / BMM)",
    subtitle: "3 Years • Digital Media, Broadcasting & Filmmaking",
    eligibility: "10+2 in any stream (min 45–50%)",
    entranceExams: ["Institutional Entrances / Mumbai University Merit", "FTII JET (for PG Film)"],
    topColleges: "St. Xavier's College (BAMMC), Jai Hind College, FTII Pune, IIMC New Delhi",
    careerScope: "Investigative Journalist, Broadcast Anchor, Digital Content Director, PR Head, Cinematographer",
    salaryScale: "₹4.5 - ₹12 LPA",
    studyHours: "4 - 6 hrs daily",
    keywords: "journalism bammc bmm mass communication media film ftii xaviers"
  },
  {
    id: "path-12-arts-psychology",
    stage: "after_12th_arts",
    categoryLabel: "⚖️ 12th Arts • Behavioral Science",
    title: "Psychology & Behavioral Sciences (B.A. / B.Sc)",
    subtitle: "3 to 5 Years • Clinical, Child & Organisational Counseling",
    eligibility: "10+2 in any stream",
    entranceExams: ["CUET-UG", "College Merit Lists", "TISS-NET (for Master's)"],
    topColleges: "Mithibai College Mumbai, Fergusson College Pune, Christ University, TISS Mumbai",
    careerScope: "Clinical Psychologist (after M.Phil/Psy.D), Child Counselor, Corporate Behavioral HR Consultant",
    salaryScale: "₹4.8 - ₹11 LPA",
    studyHours: "4 - 6 hrs daily",
    keywords: "psychology clinical psychologist counseling mental health tiss fergusson"
  },
  {
    id: "path-12-arts-hospitality",
    stage: "after_12th_arts",
    categoryLabel: "⚖️ 12th Arts • Hospitality",
    title: "Hotel Management & Hospitality Administration (B.Sc H&HA)",
    subtitle: "3 Years • Global Luxury Hotel & Resort Operations",
    eligibility: "10+2 in any stream with English as a compulsory subject",
    entranceExams: ["NCHMCT JEE (National Council for Hotel Management Joint Entrance Exam)"],
    topColleges: "IHM Mumbai (Dadar), IHM New Delhi (Pusa), IHM Goa, Oberoi OCLD",
    careerScope: "Luxury Hotel General Manager, Food & Beverage Director, Executive Chef, Cruise Director",
    salaryScale: "₹4.5 - ₹12 LPA",
    studyHours: "4 - 6 hrs daily",
    keywords: "hotel management ihm mumbai ihm pusa nchmct jee hospitality oberoi taj"
  },

  // -------------------------------------------------------------
  // 6. DIRECT GOVERNMENT & DEFENCE EXAMS
  // -------------------------------------------------------------
  {
    id: "path-govt-ssc-chsl",
    stage: "direct_govt",
    categoryLabel: "🎯 Direct Govt • Central Ministries",
    title: "Staff Selection Commission — SSC CHSL (10+2 Level)",
    subtitle: "Central Ministries • LDC, JSA & Data Entry Operators",
    eligibility: "10+2 pass from recognized board; Age 18 to 27 years",
    entranceExams: ["SSC CHSL Tier 1 (CBT)", "SSC CHSL Tier 2 (Descriptive + Typing/Skill Test)"],
    topColleges: "Central Ministries, Armed Forces HQ, CAG, Central Vigilance Commission",
    careerScope: "Lower Division Clerk (LDC), Junior Secretariat Assistant, Data Entry Operator (DEO)",
    salaryScale: "₹28,000 - ₹42,000 / month (Central Pay Level 2 & 4 + DA, HRA, CGHS)",
    studyHours: "6 - 8 hrs daily",
    keywords: "ssc chsl 10+2 central government clerk ldc deo staff selection commission"
  },
  {
    id: "path-govt-police-bharti",
    stage: "direct_govt",
    categoryLabel: "🎯 Direct Govt • State Police",
    title: "Maharashtra Police Bharti (Police Constable & Driver)",
    subtitle: "State Home Department • Navi Mumbai & Maharashtra Cadre",
    eligibility: "10+2 (HSC) pass; Age 18 to 28 years (relaxable for reserved); Physical Fitness Standards",
    entranceExams: ["Maharashtra Police Written Exam (100 Marks)", "Physical Efficiency Test (50 Marks)"],
    topColleges: "State Police Training Academies (Nashik, Khandala, Marol)",
    careerScope: "Police Constable ➔ Head Constable ➔ Assistant Police Sub-Inspector (ASI)",
    salaryScale: "₹25,000 - ₹38,000 / month (Pay Level S-6 + Uniform & Ration Allowances)",
    studyHours: "6 - 7 hrs daily (Written + Ground)",
    keywords: "police bharti maharashtra police constable driver navi mumbai police"
  },
  {
    id: "path-govt-railways-ntpc",
    stage: "direct_govt",
    categoryLabel: "🎯 Direct Govt • Indian Railways",
    title: "Indian Railways — RRB NTPC (Undergraduate 10+2 Posts)",
    subtitle: "Central Railway & Western Railway • Clerks & Transport",
    eligibility: "10+2 pass with min 50% aggregate; Age 18 to 30 years",
    entranceExams: ["RRB NTPC CBT 1", "RRB NTPC CBT 2", "Typing Skill Test"],
    topColleges: "Indian Railways Zonal Divisions across India",
    careerScope: "Junior Clerk cum Typist, Accounts Clerk cum Typist, Trains Clerk, Commercial Clerk",
    salaryScale: "₹30,000 - ₹45,000 / month (Pay Level 2 & 3 + Free Rail Travel Passes)",
    studyHours: "6 - 8 hrs daily",
    keywords: "railway rrb ntpc 10+2 central railway clerk trains loco pilot"
  },
  {
    id: "path-govt-agniveer-vayu",
    stage: "direct_govt",
    categoryLabel: "🎯 Direct Defence • Armed Cadres",
    title: "Armed Forces Agniveer (Air Force Vayu & Navy SSR)",
    subtitle: "Indian Armed Forces • Technical & Non-Technical Cadres",
    eligibility: "10+2 with Maths, Physics & English (min 50% aggregate); Age 17.5 to 21 years",
    entranceExams: ["CASB Online CBT (English, Physics, Maths)", "Physical Fitness Test (PFT)", "Medical"],
    topColleges: "Air Force Training Academies (Belagavi), INS Chilka (Navy)",
    careerScope: "Agniveer Airman / Sailor with 25% permanent absorption into regular armed cadres",
    salaryScale: "₹30,000 - ₹40,000 / mo + ₹11.71 Lakh Seva Nidhi Package (tax-free)",
    studyHours: "6 - 7 hrs daily",
    keywords: "agniveer air force navy vayu ssr defence soldier armed forces"
  },
  {
    id: "path-govt-ssc-steno",
    stage: "direct_govt",
    categoryLabel: "🎯 Direct Govt • Stenography",
    title: "SSC Stenographer (Grade C & D 10+2)",
    subtitle: "Central Ministries, Tribunals & Supreme Court Support",
    eligibility: "10+2 pass from recognized board with Shorthand & Typing skills (80–100 wpm)",
    entranceExams: ["SSC Steno Computer Based Exam (General Intelligence, English, GK)", "Shorthand Skill Test"],
    topColleges: "Central Ministries, Election Commission, Central Administrative Tribunal",
    careerScope: "Personal Assistant to Senior Bureaucrats, Court Stenographer, Executive Reporter",
    salaryScale: "₹35,000 - ₹55,000 / month (Pay Level 4 & 6)",
    studyHours: "5 - 7 hrs daily",
    keywords: "ssc stenographer steno shorthand typing central government grade c d"
  }
];

const GLOSSARY_ITEMS = [
  { abbr: "NEET-UG", full: "National Eligibility cum Entrance Test (Undergraduate)", desc: "Sole national entrance examination for MBBS, BDS, BAMS, BHMS, and allied medical admissions in India." },
  { abbr: "JEE Main", full: "Joint Entrance Examination (Main)", desc: "National screening test conducted by NTA for admission to NITs, IIITs, CFTIs, and qualifying gateway for JEE Advanced." },
  { abbr: "JEE Advanced", full: "Joint Entrance Examination (Advanced)", desc: "Premier examination conducted by IITs for bachelor's engineering and science admissions across all 23 IITs." },
  { abbr: "MHT-CET", full: "Maharashtra Common Entrance Test", desc: "State level entrance test for Engineering (PCM), Pharmacy (PCB/PCM), and Agriculture degree courses in Maharashtra." },
  { abbr: "CLAT", full: "Common Law Admission Test", desc: "National entrance test for admission to 5-Year Integrated B.A. LL.B and LL.M programmes at 24 National Law Universities." },
  { abbr: "UPSC CSE", full: "Union Public Service Commission Civil Services Exam", desc: "India's premier competitive examination for recruitment to IAS, IPS, IFS, IRS, and Group A Central Services." },
  { abbr: "MPSC", full: "Maharashtra Public Service Commission", desc: "State administrative competitive examination for Deputy Collector, DySP, Tehsildar, and Class 1/2 Maharashtra cadres." },
  { abbr: "CA (ICAI)", full: "Chartered Accountant (Institute of Chartered Accountants of India)", desc: "India's highest statutory accounting and audit qualification comprising Foundation, Intermediate, and Final stages." },
  { abbr: "CS (ICSI)", full: "Company Secretary (Institute of Company Secretaries of India)", desc: "Corporate governance, secretarial audit, and legal compliance qualification for corporate boards." },
  { abbr: "CMA (ICMAI)", full: "Cost & Management Accountant", desc: "Professional credential focusing on corporate costing, industrial pricing, management accounting, and PSU audits." },
  { abbr: "NDA & NA", full: "National Defence Academy & Naval Academy Exam", desc: "Conducted by UPSC twice a year for 10+2 students to join Indian Army, Navy, and Air Force as commissioned officers." },
  { abbr: "NATA", full: "National Aptitude Test in Architecture", desc: "Conducted by Council of Architecture (COA) measuring drawing, observation, and architectural aptitude for 5-Year B.Arch." },
  { abbr: "IMU-CET", full: "Indian Maritime University Common Entrance Test", desc: "National entrance examination for Merchant Navy cadet admissions (B.Sc Nautical Science & B.Tech Marine Engineering)." },
  { abbr: "IPMAT", full: "Integrated Programme in Management Aptitude Test", desc: "Conducted by IIM Indore and IIM Rohtak for direct admission to the 5-Year Dual Degree BBA+MBA programme after Class 12." },
  { abbr: "NID DAT", full: "National Institute of Design Design Aptitude Test", desc: "Two-stage entrance examination (Prelims & Mains Studio Test) for admission to premier B.Des programmes." },
  { abbr: "NIFT", full: "National Institute of Fashion Technology Entrance", desc: "National examination (CAT & GAT) for fashion technology, accessory design, and apparel design admissions." },
  { abbr: "SSC CHSL", full: "Staff Selection Commission Combined Higher Secondary Level", desc: "National recruitment exam for 10+2 candidates for Lower Division Clerk (LDC), JSA, and Data Entry Operators." },
  { abbr: "RRB NTPC", full: "Railway Recruitment Board Non-Technical Popular Categories", desc: "Indian Railways competitive exam for undergraduate posts like Junior Clerk, Accounts Clerk, and Trains Clerk." },
  { abbr: "CUET-UG", full: "Common University Entrance Test (Undergraduate)", desc: "National computerized examination for undergraduate admissions across Central, State, and Deemed Universities in India." },
  { abbr: "MSBTE", full: "Maharashtra State Board of Technical Education", desc: "State board administering 3-year polytechnic engineering and technology diploma programmes across Maharashtra." }
];

// STATE VARIABLES
let activeStage = "all";
let currentSearchQuery = "";
let filteredPathways = [...CAREER_PATHWAYS];

export function initCareer360() {
  console.log("🧭 Initializing IDEAL CAREER 360 Universe...");
  initHeroParticles();
  renderStageTabs();
  renderCards();
  initSearch();
  initDossierModal();
  initCompassWizard();
  initGlossary();

  // Expose stage switcher to window for footer navigation
  window.switchStage = function(stageKey) {
    const pill = document.querySelector(`.stage-tab-pill[data-stage="${stageKey}"]`);
    if (pill) pill.click();
  };
}

function renderStageTabs() {
  const track = document.getElementById("stage-tabs-track");
  if (!track) return;

  const tabs = track.querySelectorAll(".stage-tab-pill");
  tabs.forEach(tab => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeStage = tab.dataset.stage;
      applyFilters();
      updateStreamBanner();
      const banner = document.getElementById("stream-overview-banner");
      if (banner) {
        banner.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function updateStreamBanner() {
  const meta = STREAM_METADATA[activeStage] || STREAM_METADATA.all;
  const badgeEl = document.getElementById("stream-banner-badge");
  const titleEl = document.getElementById("stream-banner-title");
  const descEl = document.getElementById("stream-banner-desc");
  const tipEl = document.getElementById("stream-banner-tip");

  if (badgeEl) badgeEl.textContent = meta.badge;
  if (titleEl) titleEl.textContent = meta.title;
  if (descEl) descEl.textContent = meta.desc;
  if (tipEl) tipEl.innerHTML = `💡 <strong>Key Guidance:</strong> ${meta.tip}`;
}

function initSearch() {
  const searchInput = document.getElementById("career-search-input");
  const clearBtn = document.getElementById("career-search-clear");
  const resetBtn = document.getElementById("reset-filters-btn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      if (clearBtn) clearBtn.style.display = currentSearchQuery.length > 0 ? "block" : "none";
      applyFilters();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      currentSearchQuery = "";
      clearBtn.style.display = "none";
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      currentSearchQuery = "";
      if (clearBtn) clearBtn.style.display = "none";
      const allTab = document.querySelector('.stage-tab-pill[data-stage="all"]');
      if (allTab) allTab.click();
    });
  }
}

function applyFilters() {
  filteredPathways = CAREER_PATHWAYS.filter(item => {
    const matchesStage = activeStage === "all" || item.stage === activeStage;
    if (!matchesStage) return false;

    if (!currentSearchQuery) return true;

    const searchable = `
      ${item.title} 
      ${item.subtitle} 
      ${item.eligibility} 
      ${item.entranceExams.join(" ")} 
      ${item.topColleges} 
      ${item.careerScope} 
      ${item.keywords}
    `.toLowerCase();

    return searchable.includes(currentSearchQuery);
  });

  renderCards();

  const counterEl = document.getElementById("career-results-counter");
  if (counterEl) {
    counterEl.textContent = `Showing ${filteredPathways.length} Verified Career Pathways`;
  }

  const noResultsBox = document.getElementById("no-results-box");
  const gridEl = document.getElementById("pathway-cards-grid");
  if (noResultsBox && gridEl) {
    if (filteredPathways.length === 0) {
      noResultsBox.style.display = "block";
      gridEl.style.display = "none";
    } else {
      noResultsBox.style.display = "none";
      gridEl.style.display = "grid";
    }
  }
}

function renderCards() {
  const container = document.getElementById("pathway-cards-grid");
  if (!container) return;

  container.innerHTML = filteredPathways.map(item => {
    const examBadges = item.entranceExams.map(ex => `<span class="exam-pill">${ex}</span>`).join(" ");

    const waMsg = encodeURIComponent(
      `Hi Ideal Study Library! I am interested in preparing for "${item.title}" (${item.entranceExams.join(', ')}). Could you share details regarding batch timings, quiet cubicles, and student rates in Nerul West?`
    );

    return `
      <div class="career-path-card" data-id="${item.id}">
        <div class="card-top-row">
          <span class="pathway-stage-badge">${item.categoryLabel}</span>
          <span class="pathway-salary-tag">${item.salaryScale.split('(')[0]}</span>
        </div>

        <h3 class="pathway-card-title">${item.title}</h3>
        <div class="pathway-card-subtitle">${item.subtitle}</div>

        <div class="pathway-detail-row">
          <span class="detail-label">🎓 Eligibility:</span>
          <span class="detail-text">${item.eligibility}</span>
        </div>

        <div class="pathway-detail-row">
          <span class="detail-label">📝 Entrance Exams:</span>
          <div class="card-exams-wrap">${examBadges}</div>
        </div>

        <div class="pathway-detail-row">
          <span class="detail-label">🏛️ Top Institutes:</span>
          <span class="detail-text">${item.topColleges}</span>
        </div>

        <div class="pathway-detail-row">
          <span class="detail-label">💼 Career Scope:</span>
          <span class="detail-text">${item.careerScope}</span>
        </div>

        <div class="card-footer-actions">
          <a href="https://wa.me/918452098352?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-card-action">
            💬 Reserve Desk for this Exam
          </a>
          <button class="btn btn-outline btn-card-action open-dossier-btn" data-id="${item.id}">
            🔍 View Full Dossier
          </button>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".open-dossier-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.id;
      const found = CAREER_PATHWAYS.find(p => p.id === id);
      if (found) openDossierModal(found);
    });
  });

  container.querySelectorAll(".career-path-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest(".open-dossier-btn")) return;
      const id = card.dataset.id;
      const found = CAREER_PATHWAYS.find(p => p.id === id);
      if (found) openDossierModal(found);
    });
  });
}

function initDossierModal() {
  const modal = document.getElementById("career-dossier-modal");
  const closeTopBtn = document.getElementById("close-dossier-modal-btn");
  const closeBottomBtn = document.getElementById("modal-close-bottom-btn");

  if (!modal) return;

  const closeModal = () => modal.classList.remove("active");

  if (closeTopBtn) closeTopBtn.addEventListener("click", closeModal);
  if (closeBottomBtn) closeBottomBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

function openDossierModal(item) {
  const modal = document.getElementById("career-dossier-modal");
  if (!modal) return;

  document.getElementById("modal-category-badge").textContent = item.categoryLabel;
  document.getElementById("modal-career-title").textContent = item.title;
  document.getElementById("modal-duration-tag").textContent = item.subtitle;
  document.getElementById("modal-salary-val").textContent = item.salaryScale;
  document.getElementById("modal-eligibility-val").textContent = item.eligibility;

  const examsWrap = document.getElementById("modal-exams-wrap");
  if (examsWrap) {
    examsWrap.innerHTML = item.entranceExams.map(ex => `<span class="exam-pill-large">${ex}</span>`).join(" ");
  }

  document.getElementById("modal-colleges-text").textContent = item.topColleges;
  document.getElementById("modal-scope-text").textContent = item.careerScope;

  const studyTipEl = document.getElementById("modal-study-tip");
  if (studyTipEl) {
    studyTipEl.textContent = `Target daily study schedule: ${item.studyHours} of uninterrupted silent cubicle focus. Ideal Study Library Nerul West offers specialized morning shifts (Batch A: 6 AM – 12 PM) and 24/7 dedicated desks with high-speed WiFi to clear this benchmark.`;
  }

  const waBtn = document.getElementById("modal-whatsapp-cta");
  if (waBtn) {
    const msg = encodeURIComponent(
      `Hi Ideal Study Library! I am preparing for ${item.title} (${item.entranceExams.join(', ')}). Could you provide desk reservation options and quiet study batch timings at Nerul West?`
    );
    waBtn.href = `https://wa.me/918452098352?text=${msg}`;
  }

  modal.classList.add("active");
}

function initCompassWizard() {
  const stageBtns = document.querySelectorAll(".compass-stage-btn");
  const passionBtns = document.querySelectorAll(".compass-passion-btn");
  const workBtns = document.querySelectorAll(".compass-work-btn");
  const resultBox = document.getElementById("compass-result-box");

  let stage = "12th";
  let passion = "tech";
  let work = "high_growth";

  function setupGroup(btns, setter) {
    btns.forEach(btn => {
      btn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        setter(btn.dataset.val);
        evaluateCompass();
      });
    });
  }

  setupGroup(stageBtns, v => { stage = v; });
  setupGroup(passionBtns, v => { passion = v; });
  setupGroup(workBtns, v => { work = v; });

  function evaluateCompass() {
    if (!resultBox) return;

    let targetIds = [];

    if (stage === "10th") {
      targetIds = ["path-10-polytechnic", "path-10-science-pcm", "path-10-commerce"];
    } else if (passion === "tech") {
      targetIds = ["path-12-pcm-cs-it", "path-12-pcm-data-ai", "path-12-pcm-pilot"];
    } else if (passion === "medical") {
      targetIds = ["path-12-pcb-mbbs", "path-12-pcb-pharmacy", "path-12-pcb-biotech"];
    } else if (passion === "finance") {
      targetIds = ["path-12-comm-ca", "path-12-comm-ipmat", "path-12-arts-law"];
    } else if (passion === "public" || work === "govt") {
      targetIds = ["path-12-pcm-nda", "path-12-arts-civil-services", "path-govt-ssc-chsl"];
    } else {
      targetIds = ["path-12-pcm-cs-it", "path-12-comm-ca", "path-12-arts-law"];
    }

    const matches = CAREER_PATHWAYS.filter(p => targetIds.includes(p.id));

    resultBox.innerHTML = `
      <div class="compass-results-header">
        <span class="badge badge-gold">🎯 Personalized AI Compass Matches</span>
        <h4 style="font-family: var(--font-serif); font-size: 1.35rem; color: var(--color-imperial-purple); margin: 0.35rem 0;">
          Top Recommended Trajectories for Your Profile
        </h4>
        <p style="font-size: 0.9rem; color: var(--color-text-secondary); margin-bottom: 1.25rem;">
          Based on your stage (${stage.toUpperCase()}) and aptitude preferences, here are high-yield trajectories:
        </p>
      </div>

      <div class="compass-matches-grid">
        ${matches.map(m => `
          <div class="compass-match-card">
            <span class="pathway-stage-badge" style="font-size: 0.72rem;">${m.categoryLabel}</span>
            <h4 style="font-size: 1.1rem; color: var(--color-imperial-purple); margin: 0.4rem 0 0.2rem;">${m.title}</h4>
            <div style="font-size: 0.8rem; color: var(--color-wisdom-gold-dark); font-weight: 700;">${m.salaryScale.split('(')[0]}</div>
            <p style="font-size: 0.82rem; color: var(--color-text-secondary); margin: 0.4rem 0 0.85rem; line-height: 1.4;">${m.subtitle}</p>
            <button class="btn btn-outline open-dossier-btn" data-id="${m.id}" style="font-size: 0.82rem; padding: 0.4rem 0.85rem; width: 100%;">
              🔍 Inspect Dossier
            </button>
          </div>
        `).join("")}
      </div>
    `;

    resultBox.querySelectorAll(".open-dossier-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const found = CAREER_PATHWAYS.find(p => p.id === btn.dataset.id);
        if (found) openDossierModal(found);
      });
    });
  }

  evaluateCompass();
}

function initGlossary() {
  const container = document.getElementById("glossary-grid-container");
  const searchInput = document.getElementById("glossary-search-input");
  if (!container) return;

  function render(items) {
    container.innerHTML = items.map(g => `
      <div class="glossary-item-box">
        <div class="glossary-abbreviation">${g.abbr}</div>
        <div class="glossary-full-title">${g.full}</div>
        <p class="glossary-expansion">${g.desc}</p>
      </div>
    `).join("");
  }

  render(GLOSSARY_ITEMS);

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = GLOSSARY_ITEMS.filter(g => 
        g.abbr.toLowerCase().includes(q) || 
        g.full.toLowerCase().includes(q) || 
        g.desc.toLowerCase().includes(q)
      );
      render(filtered);
    });
  }
}

// Auto-initialize when loaded
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCareer360);
  } else {
    initCareer360();
  }
}

