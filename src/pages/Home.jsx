import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Users, Award, TrendingUp,
  GraduationCap, Brain, Trophy, Target, Quote, ExternalLink, ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight
} from 'lucide-react';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CourseCardRow from '@/components/CourseCardRow';
import DemoCta from '@/components/DemoCta';
import { courses as courseData } from '@/data/site';

// Details open on hover with a mouse, and on tap on touch screens (which have no hover).
const MemberCard = ({ member }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="group bg-card rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 border border-border hover-lift">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="w-full flex items-center gap-4 p-5 text-left cursor-pointer lg:cursor-default"
        >
          <span className={`p-3 rounded-full flex-shrink-0 transition-colors duration-300 ${open ? 'bg-primary' : 'bg-primary/10 group-hover:bg-primary'}`}>
            <Users className={`transition-colors duration-300 ${open ? 'text-primary-foreground' : 'text-primary group-hover:text-primary-foreground'}`} size={24} />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block font-bold text-foreground text-lg group-hover:text-primary transition-colors">{member.name}</span>
            <span className="block font-['Inter_Variable','Inter',system-ui,sans-serif] text-primary text-xs font-bold uppercase tracking-wide">{member.highlight}</span>
          </span>
          <ChevronDown size={18} className={`text-primary/60 shrink-0 transition-transform duration-300 lg:hidden ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h3>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${open ? 'max-h-96' : 'max-h-0 lg:group-hover:max-h-96'}`}>
        <ul className="mx-5 pb-5 pt-4 border-t border-border text-sm text-muted-foreground space-y-2">
          {member.details.map((line, i) => (
            <li key={i} className="flex items-start">
              <span className="text-primary mr-2" aria-hidden="true">•</span>
              <span className="leading-snug">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Home = () => {
  const { hash } = useLocation();
  const [activeStudent, setActiveStudent] = useState(0);
  // Phones: the student whose card is centred in the row (updates as you scroll)
  const [mobileStudent, setMobileStudent] = useState(0);
  const mobileRowRef = useRef(null);

  // FIX INTERNAL ANCHOR SCROLLING
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, [hash]);

  // UPDATED: Added 'link' and 'isExternal' properties
  const whyJoinUsItems = [
    {
      icon: BookOpen,
      title: 'Expert Faculty',
      description: 'Learn from experienced mathematicians and educators with proven track records in competitive exam preparation.',
      link: '#team', // Scroll to Team section
      isExternal: false
    },
    {
      icon: Target,
      title: 'Comprehensive Curriculum',
      description: 'Our structured courses cover all topics systematically, ensuring no stone is left unturned in your preparation.',
      link: '/courses/foundation-batch', // Link to Foundation Page
      isExternal: false
    },
    {
      icon: Trophy,
      title: 'Proven Results',
      description: 'Join Hundreds of successful students who have achieved their academic goals through our guidance.',
      link: '/testimonials',  // Study Mterial
      isExternal: false
    },
    {
      icon: Users,
      title: 'Mock Interview',
      description: 'Helping students practice and refine their interviewing skills in a realistic, low-pressure environment.',
      link: 'https://www.youtube.com/playlist?list=PLsXv7MTc8v3ZKulf2ng-4jwVEkxvPOjYu',
      isExternal: true
    }
  ];

  const courses = [
    {
      title: 'Foundation Batch',
      description: 'Build strong mathematical fundamentals for undergraduate studies',
      icon: BookOpen,
      color: '#0C4136',
      path: '/courses/foundation-batch'
    },
    {
      title: 'Semester Batch',
      description: 'Excel in your semester exams with targeted preparation',
      icon: GraduationCap,
      color: '#B8862B',
      path: '/courses/semester-batch'
    },
    {
      title: 'M.Sc Mathematics Entrances',
      description: 'Master entrance exams for top mathematics programs',
      icon: Brain,
      color: '#0C4136',
      path: '/courses/msc-mathematics'
    },
    {
      title: 'M.Tech/Data Science/M.Sc Economics',
      description: 'Specialized preparation for interdisciplinary programs',
      icon: TrendingUp,
      color: '#B8862B',
      path: '/courses/mtech-datascience'
    },
    {
      title: 'Engineering Mathematics',
      description: 'Comprehensive engineering mathematics for all branches',
      icon: Award,
      color: '#0C4136',
      path: '/courses/engineering-mathematics'
    },
    {
      title: 'PhD Entrances',
      description: 'Advanced preparation for doctoral program admissions',
      icon: Trophy,
      color: '#B8862B',
      path: '/courses/phd-entrances'
    },
    {
      title: 'Advanced Courses',
      description: 'Specialized topics for research and competitive excellence',
      icon: Target,
      color: '#0C4136',
      path: '/courses/advanced-courses'
    },
    {
      title: 'Personalized Coaching',
      description: 'One-on-one mentorship tailored to your specific needs',
      icon: Users,
      color: '#B8862B',
      path: '/contact'
    }
  ];

  const testimonials = [
    {
      name: 'Sourajyoti Maiti',
      achievement: "B.Sc St.Xavier's Kolkata, Cracked M.Sc RKMVERI",
      current: 'Currently in University of Connecticut (PhD)',
      quote: 'The rigorous training and conceptual clarity I gained here were instrumental in my journey to a PhD program in the USA.',
      image: 'https://i.postimg.cc/HxZcnMJS/Suryajyoti_maiti.jpg'
    },
    {
      name: 'Divesh Bhalotia',
      achievement: 'IOMA, ISI M.Math (2025), JAM (2025) AIR 37, HRI (2025)',
      current: 'Currently in HRI',
      quote: 'Securing AIR 37 in JAM was possible only due to the deep analytical approach taught here.',
      image: 'https://i.postimg.cc/VNtkmXfN/Divesh_Bhalotia.jpg'
    },
    {
      name: 'Samiul Islam',
      achievement: 'M.Sc Calcutta University, Cracked: ISI M.Tech (2022)',
      current: 'GenAI Engineer at BizAcuity Solution Pvt.Ltd.',
      quote: 'Strong mathematical foundations helped me transition into High-End AI Engineering effortlessly.',
      image: 'https://i.postimg.cc/T34sv5Kh/Samuel-islam.jpg'
    },
    {
      name: 'Chandreyee Banerjee',
      achievement: "B.Sc St. Xavier's Kolkata, Cracked: IISER Kolkata (2025)",
      current: 'Currently in ISI Bangalore',
      quote: 'The exposure to higher-level mathematics prepared me for the most prestigious institutes in India.',
      image: 'https://i.postimg.cc/90m9DLz5/chandreyee_banerjee.jpg'
    }
  ];

  const teamMembers = [
    {
      name: 'Debabrata Krishna',
      highlight: 'IIT Kanpur | JAM AIR: 104',
      details: [
        'Graduation: University of Gour Banga (Malda College)',
        'Post Graduation: IIT Kanpur',
        'JAM AIR: 104 (2021)',
        'CSIR-NET AIR: 35 (2024)'
      ]
    },
    {
      name: 'Sourish',
      highlight: 'ISI Kolkata | CSIR-NET AIR: 33',
      details: [
        'Graduation: Jadavpur University',
        'Post Graduation: ISI Kolkata (M.MATH)',
        'CSIR-NET AIR: 33 (June 2024)',
        'Cracked PhD: TIFR Mumbai, HRI, IIT Madras, University of Tokyo'
      ]
    },
    {
      name: 'Urmi Daniella',
      highlight: 'IISC Bangalore | CSIR-NET AIR: 6',
      details: [
        'Graduation: IISC Bangalore',
        'Post Graduation: IISC Bangalore',
        'CSIR-NET AIR: 20 (2018), 6 (2022), 15 (2024)'
      ]
    },
    {
      name: 'Jeet',
      highlight: 'ISI Kolkata | JAM AIR: 597',
      details: [
        "Graduation: St. Xavier's College (Autonomous), Kolkata",
        'Post Graduation: ISI Kolkata (M.Math)',
        'JAM AIR: 597 (2023)'
      ]
    },
    {
      name: 'Deepta',
      highlight: 'IISER KOLKATA | GATE AIR: 250',
      details: [
        'Graduation: Jadavpur University',
        'Post Graduation: IISER KOLKATA',
        'JAM AIR: 300 (2023)',
        'GATE AIR: 250 (2025)'
      ]
    },
    {
      name: 'Shleena',
      highlight: 'MSc Jadavpur University | IISER Bhopal',
      details: [
        "Graduation: BSc St Xavier's College Kolkata",
        'Post Graduation: MSc Jadavpur University',
        'Cracked IISER Bhopal IPhD'
      ]
    },
    {
      name: 'Avik',
      highlight: 'PhD: IIT Bombay',
      details: [
        'Graduation: Scottish Church College',
        'Post Graduation: Jadavpur University',
        'PhD: IIT Bombay'
      ]
    },
    {
      name: 'Aritra',
      highlight: 'Data Science (RKMVERI)',
      details: [
        'Graduation: RKM Narendrapur',
        'Post Graduation: (Data Science) RKMVERI',
        'Currently: Assistant Manager - Analytics at EXL Services'
      ]
    },
    {
      name: 'Samiul',
      highlight: 'ISI MTech (2022)',
      details: [
        'MSC: Calcutta University',
        'Post Graduation: ISI MTech (2022)',
        'Currently: GenAI Engineer at BizAcuity Solutions Pvt. Ltd.'
      ]
    },
    {
      name: 'Sukhomoy Debnath',
      highlight: 'Consultant, KPMG',
      details: [
        'Consultant at KPMG',
        'Industry Expert & Alumni Mentor'
      ]
    },
    {
      name: 'Rahul',
      highlight: 'CSIR-NET AIR: 184',
      details: [
        'Graduation: IISER Kolkata',
        'Post Graduation: IISER Kolkata',
        'CSIR-NET AIR: 184 (June, 2024)'
      ]
    },
    {
      name: 'Arijit',
      highlight: 'IISER Mohali',
      details: [
        'Graduation: Ramakrishna Mission Vidyamandir',
        'IPhD, IISER Mohali',
        'JAM AIR: 78 (2023)',
        'NBHM Doctoral Fellowship (2025)'
      ]
    },
    {
      name: 'Abir Rangan',
      highlight: 'ISI Kolkata | GATE AIR: 25',
      details: [
        'Graduation: Ramakrishna mission residential college, Narendrapur',
        'Post Graduation: ISI Kolkata (M.Math)',
        'GATE AIR: 25 (2024)',
        'CSIR-NET AIR: 95 (2024)'
      ]
    },
    {
      name: 'Pranjal Das',
      highlight: 'ISI Delhi | MSQE\'24 | Ex-EY',
      details: [
        'Graduation: B.Sc. Economics Hons., Scottish Church College',
        'Post Graduation: ISI Delhi (MSQE\'24)',
        'Previously: Worked at Ernst and Young'
      ]
    },
    {
      name: 'Sirsha Das',
      highlight: 'IIT JAM ST AIR 16 | GATE ST AIR 8',
      details: [
        'Graduation: B.Sc. : Lady Brabourne College',
        'Post Graduation: M.Sc. : Indian Institute of Technology, Bombay',
        'IIT JAM ST AIR 16',
        'GATE ST AIR 8'
      ]
    }

  ];

  // Logic for the New Layout
  const leftSideMembers = teamMembers.slice(0, 3);
  const rightSideMembers = teamMembers.slice(3, 6);
  const bottomSideMembers = teamMembers.slice(6);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const floatingSymbols = [
    { icon: '∑', top: '15%', left: '10%', delay: 0 },
    { icon: 'π', top: '25%', left: '85%', delay: 1 },
    { icon: '∫', top: '75%', left: '15%', delay: 2 },
    { icon: '√', top: '65%', left: '80%', delay: 0.5 },
    { icon: '∞', top: '45%', left: '5%', delay: 1.5 },
    { icon: '∆', top: '10%', left: '90%', delay: 2.5 },
  ];

  const student = testimonials[activeStudent];

  return (
    <div className="noise-bg min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
      <Helmet>
        <title>Let's Study MS | Top Math Institute in West Bengal</title>
        <meta name="description" content="Top mathematics institute in West Bengal for higher education. Expert coaching for IIT JAM, MSc Entrances, TIFR, ISI & PhD. Faculty from IIT, ISI & IISc." />
        <meta name="keywords" content="mathematical institutes in west bengal, mathematics institute west bengal higher education, mathematics coaching West Bengal, college maths tutor Kolkata, IIT JAM coaching, BSc mathematics coaching, MSc entrance preparation West Bengal, higher education maths West Bengal, best maths coaching kolkata" />
        <link rel="canonical" href="https://letsstudyms.com/" />
        <meta property="og:title" content="Let's Study MS | Top Math Institute in West Bengal" />
        <meta property="og:description" content="Top mathematics institute in West Bengal for higher education. Expert coaching for IIT JAM, MSc Entrances, TIFR, ISI & PhD. Faculty from IIT, ISI & IISc." />
        <meta property="og:url" content="https://letsstudyms.com/" />
        <meta property="og:image" content="https://letsstudyms.com/images/logo-full.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Let's Study MS | Top Math Institute in West Bengal" />
        <meta name="twitter:description" content="Top math institute in West Bengal for higher education. Expert coaching for IIT JAM, MSc Entrances, TIFR, ISI, & PhD." />
        <meta name="twitter:image" content="https://letsstudyms.com/images/logo-full.jpg" />
        <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://letsstudyms.com/" }, { "@type": "ListItem", "position": 2, "name": "Courses", "item": "https://letsstudyms.com/#courses" }, { "@type": "ListItem", "position": 3, "name": "Contact", "item": "https://letsstudyms.com/contact" }] })}</script>
      </Helmet>

      <Header />
      <main id="main-content">

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-24">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/15 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]" />
        </div>

        {/* Floating Math Symbols */}
        {floatingSymbols.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.2, 0.5, 0.2], y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: item.delay }}
            className="absolute pointer-events-none select-none text-primary/20 font-bold text-4xl"
            style={{ top: item.top, left: item.left }}
          >
            {item.icon}
          </motion.div>
        ))}

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
              LET'S <span className="shimmer-text pr-2">STUDY </span> MS
              <span className="sr-only"> — School of Mathematics in Kolkata, West Bengal</span>
            </h1>

            <div className="flex items-center justify-center space-x-4 mb-4 mt-8">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold" />
              <p className="font-accent italic text-2xl md:text-4xl text-foreground/90">School of Mathematics</p>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold" />
            </div>
            <p className="text-gold text-lg tracking-[0.6em] mb-2" aria-hidden="true">★ ★ ★</p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm md:text-base font-semibold tracking-wide mt-2 shadow-sm backdrop-blur-sm"
            >
              <Award className="w-4 h-4 text-primary shrink-0" />
              <span>Affiliated with Ramanujan School of Mathematics (RSM)</span>
            </motion.div>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg md:text-xl text-foreground/75 italic max-w-2xl mx-auto leading-relaxed mt-8"
            >
              "Where logical thinking transcends mere numbers, <br className="hidden md:block" />
              shaping the analytical minds of tomorrow."
            </motion.p>

          </motion.div>
        </div>
      </section>


      {/* Why Join Us */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-primary mb-12 transition-colors">Why Join Us?</h2>
          <CourseCardRow
            label="Why join us"
            layout="grid"
            items={whyJoinUsItems.map((item) => ({
              title: item.title,
              description: item.description,
              icon: item.icon,
              path: item.link && item.link.startsWith('/') ? item.link : undefined,
              href: item.link && !item.link.startsWith('/') ? item.link : undefined,
              external: item.isExternal,
              panelLabel: item.isExternal ? 'Watch' : 'Find out more',
              cta: item.isExternal ? 'Open playlist' : item.link && item.link.startsWith('/') ? 'Explore' : undefined,
            }))}
          />
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 bg-background scroll-mt-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-50">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4 tracking-tight uppercase">Explore Our Batches</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full mb-8" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <CourseCardRow
              items={courses.map((c) => ({
                ...c,
                audience: courseData.find((d) => d.path === c.path)?.audience,
              }))}
            />
          </motion.div>

          <div className="mt-12 flex justify-center">
            <DemoCta>Book a Free Demo Class</DemoCta>
          </div>
          <div className="mt-6 flex justify-center">
            <a
              href="/mock-tests.html"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#043e3a] text-white font-bold uppercase tracking-widest whitespace-nowrap text-sm transition-all duration-300 hover:bg-[#0a5f59] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              Mock Tests <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>


      {/* Success Stories Section */}
      <section id="success-stories" className="py-24 lg:py-32 bg-background scroll-mt-24">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="mb-14">
            <p className="text-xs uppercase tracking-widest font-bold text-gold-ink">Success Stories</p>
            <h2 className="font-display font-black text-4xl md:text-5xl leading-[1.05] mt-3 text-foreground">Where our students are now.</h2>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="hidden lg:block lg:order-1 lg:col-span-4">
              <div role="tablist" aria-label="Students">
              {testimonials.map((s, i) => {
                const active = i === activeStudent;
                return (
                  <button
                    key={s.name}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStudent(i)}
                    className={`relative w-full text-left flex items-center gap-4 py-4 pl-5 border-b border-border transition-colors ${active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    <span className={`absolute left-0 top-3 bottom-3 w-[3px] transition-colors ${active ? 'bg-gold' : 'bg-transparent'}`} />
                    <img
                      src={s.image}
                      alt=""
                      width="48"
                      height="48"
                      loading="lazy"
                      className={`w-12 h-12 object-cover rounded-sm transition-all ${active ? '' : 'grayscale opacity-70'}`}
                    />
                    <span>
                      <span className="block font-display font-semibold text-lg leading-tight">{s.name}</span>
                      <span className="block text-xs mt-1 text-muted-foreground">{s.current}</span>
                    </span>
                  </button>
                );
              })}
              </div>
              <Link
                to="/testimonials"
                onClick={() => window.scrollTo(0, 0)}
                className="mt-6 py-2 inline-flex items-center gap-1.5 font-semibold text-foreground underline decoration-gold decoration-2 underline-offset-4 hover:decoration-foreground"
              >
                Read all success stories <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="hidden lg:block lg:order-2 lg:col-span-8">
              <div role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={student.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="grid sm:grid-cols-[200px_1fr] gap-8 lg:gap-12 items-start"
                >
                  <div className="relative w-40 sm:w-full">
                    <div className="absolute inset-0 translate-x-3 translate-y-3 border border-gold rounded-sm" aria-hidden="true" />
                    <img
                      src={student.image}
                      alt={`${student.name} - ${student.achievement}`}
                      width="400"
                      height="500"
                      loading="lazy"
                      className="relative w-full aspect-[4/5] object-cover rounded-sm"
                    />
                  </div>
                  <div>
                    <Quote size={36} className="text-gold" strokeWidth={1.25} />
                    <blockquote className="font-quote italic font-medium text-[1.75rem] sm:text-4xl lg:text-[2.85rem] leading-[1.2] mt-4 text-foreground">
                      {student.quote}
                    </blockquote>
                    <figcaption className="mt-8 pt-6 border-t border-border">
                      <p className="font-semibold text-foreground">{student.name}</p>
                      <p className="text-[11px] uppercase tracking-widest font-bold text-gold-ink mt-2">{student.achievement}</p>
                      <p className="text-sm text-muted-foreground mt-1">{student.current}</p>
                    </figcaption>
                  </div>
                </motion.figure>
              </AnimatePresence>

              </div>
            </div>
          </div>

          {/* Phones: swipeable photo cards; the card in the middle is active and its story shows below */}
          <div className="lg:hidden -mx-4">
            <ul
              ref={mobileRowRef}
              onScroll={() => {
                const row = mobileRowRef.current;
                if (!row) return;
                const mid = row.getBoundingClientRect().left + row.clientWidth / 2;
                let best = null;
                let bestDist = Infinity;
                row.querySelectorAll('[data-student-card]').forEach((el) => {
                  const r = el.getBoundingClientRect();
                  const dist = Math.abs(r.left + r.width / 2 - mid);
                  if (dist < bestDist) {
                    bestDist = dist;
                    best = Number(el.dataset.studentCard);
                  }
                });
                if (best !== null) setMobileStudent(best);
              }}
              className="flex items-center gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label="Student stories"
            >
              {testimonials.map((s, i) => {
                const active = mobileStudent === i;
                return (
                  <li
                    key={s.name}
                    data-student-card={i}
                    className="snap-center shrink-0 w-[62vw] max-w-[240px]"
                  >
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMobileStudent(i)}
                      className="relative block w-full overflow-hidden rounded-[1.25rem] text-left outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <span className="block aspect-[4/5] overflow-hidden">
                        <img
                          src={s.image}
                          alt={s.name}
                          loading="eager"
                          decoding="async"
                          className={`h-full w-full object-cover transition-all duration-700 ${active ? '' : 'grayscale opacity-80'}`}
                        />
                      </span>
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-4 pt-14">
                        <span className="block font-display text-lg font-bold leading-tight text-white drop-shadow">{s.name}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
              <li className="snap-center shrink-0 pr-4">
                <Link
                  to="/testimonials"
                  onClick={() => window.scrollTo(0, 0)}
                  aria-label="Explore More: go to the Hall of Fame"
                  className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-black uppercase tracking-widest text-foreground"
                >
                  Explore More <ArrowRight size={18} />
                </Link>
              </li>
            </ul>

            {testimonials[mobileStudent] && (
              <article id="success-mobile-detail" className="mt-4 rounded-[1.5rem] border border-border bg-card p-5 shadow-sm" aria-live="polite">
                <p className="text-xs font-semibold leading-relaxed text-gold-ink">{testimonials[mobileStudent].achievement}</p>
                <Quote size={22} className="mt-4 text-gold" strokeWidth={1.25} />
                <blockquote className="mt-2 font-quote italic font-medium text-lg leading-snug text-foreground">
                  {testimonials[mobileStudent].quote}
                </blockquote>
                <p className="mt-4 border-t border-border pt-4 text-sm font-semibold text-foreground">{testimonials[mobileStudent].name}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{testimonials[mobileStudent].current}</p>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="py-20 bg-secondary/50 scroll-mt-20 overflow-hidden">
        <div className="container mx-auto px-4">

          <motion.h2
            {...fadeInUp}
            className="text-4xl font-bold text-center text-primary mb-16 drop-shadow-sm transition-colors"
          >
            Our Team of Mentors
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12 items-center">
            <div className="space-y-6">
              {leftSideMembers.map((member, index) => (
                <motion.div
                  key={`left-${index}`}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MemberCard member={member} />
                </motion.div>
              ))}
            </div>

            <div className="hidden lg:flex justify-center items-center lg:py-0">
              <img
                src="https://i.postimg.cc/8C37fr0X/undraw-educator-6dgp-Photoroom-(1).png"
                alt="Expert Faculty Illustration - Let's Study MS School of Mathematics"
                loading="lazy"
                className="w-full h-auto max-h-[500px] object-contain"
              />
            </div>

            <div className="space-y-6">
              {rightSideMembers.map((member, index) => (
                <motion.div
                  key={`right-${index}`}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MemberCard member={member} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {bottomSideMembers.map((member, index) => (
              <motion.div
                key={`bottom-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(25%-1.5rem)]"
              >
                <MemberCard member={member} />
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
};

export default Home;