import { Building2, Mail, Globe, Users, Handshake, TrendingUp, Zap, Sparkles, Linkedin, Newspaper } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

type BoardMember = {
  name: string;
  title: string;
  photo?: string;
  linkedin?: string;
  bio: string;
};

const boardMembers: BoardMember[] = [
  {
    name: 'David Zalik',
    title: 'Chair',
    photo: '/david_zalik.jpg',
    linkedin: 'https://www.linkedin.com/in/davidzalik/',
    bio: 'David Zalik is an Atlanta entrepreneur and philanthropist. He founded the fintech company GreenSky in 2006 and led it as Chairman and CEO through its Nasdaq listing and its acquisition by Goldman Sachs. Together with his wife, Helen, he co-founded The Zalik Foundation.',
  },
  {
    name: 'Allan Kamensky',
    title: 'Director',
    photo: '/allan_kamensky.jpg',
    linkedin: 'https://www.linkedin.com/in/allan-kamensky-7b9a89203/',
    bio: 'Allan Kamensky is Chief Legal Officer of Pinnacle Financial Partners, where he oversees the firm’s legal, regulatory, compliance and governmental affairs. He previously served as Executive Vice President and General Counsel of Synovus, which he joined in 2014 after years as a partner at the Columbus, Georgia law firm Page, Scrantom, Sprouse, Tucker & Ford. Allan is a graduate of Tulane University and the University of Georgia School of Law.',
  },
  {
    name: 'Doug Hertz',
    title: 'Director',
    photo: '/doug_hertz.jpg',
    bio: 'Doug Hertz is Chairman and CEO of United Distributors, Georgia’s largest beverage alcohol distributor, which he has led since 1984 as the third generation of his family at the helm. A native Atlantan, he began his career at KPMG and holds a BA and MBA from Tulane University. He has served on many civic, business and nonprofit boards across Atlanta.',
  },
  {
    name: 'Mitchell Kopelman',
    title: 'Director',
    photo: '/mitchell_kopelman.jpg',
    linkedin: 'https://www.linkedin.com/in/mitchellkopelman/',
    bio: 'Mitchell Kopelman, CPA, has been a partner at Aprio since 1990 and leads the firm’s technology practice. He advises technology companies in fintech, health tech, transaction processing and blockchain on tax strategy, from pre-revenue through growth and liquidity events, and helped build Aprio’s blockchain practice.',
  },
  {
    name: 'Inon Dinesman',
    title: 'Founding Executive Director',
    photo: '/inon_dinesman.jpg',
    linkedin: 'https://www.linkedin.com/in/dinesman/',
    bio: 'Inon Dinesman is a sales and business development leader with more than 16 years of experience. Born and raised in Israel, he led technology deals across Europe, the Middle East and Africa for HP and Oracle. In Atlanta, he held sales and business development leadership roles at early-stage FinTech and AI startups, including Kabbage, one of the city’s best-known FinTech success stories. He holds an MBA from Tel Aviv University.',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      document.documentElement.style.setProperty('--scroll', `${window.scrollY}`);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="fixed inset-0 bg-gradient-radial pointer-events-none" />

      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% ${50 + scrollY * 0.1}%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)`,
        }}
      />

      <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-xl z-50 border-b border-gray-200/50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <img
              src="/GIBA_Logo_Draft_3.12.png"
              alt="GIBA Logo"
              className="h-20 transition-transform group-hover:scale-105"
            />
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://www.linkedin.com/company/georgiaisrael"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-blue-600 transition-all flex items-center gap-2 px-4 py-2 rounded-full hover:bg-blue-50 group"
            >
              <Linkedin className="w-4 h-4 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline">Follow on LinkedIn</span>
              <span className="sm:hidden">LinkedIn</span>
            </a>
            <a
              href="https://thedupree.org/e3t/Ctc/DR+113/d5QSgc04/VVJDsm1YBJctW29tQrd3bjSprW1CR2895MRfX-MGxfV03qgz0W7lCdLW6lZ3kYW6f8twQ1-RqJpN5v7HgxTQJ5NW8sLGhY8fy6VFV527CZ1jHd29W9hy-T12lbsBFW1_X2094gGdgLVlwncN49RqKvV1bmhh60Rb9dW7nFdZM91bHs8W22kXvR3wqwFxN5B3hNxMspLvW8sFg4J5DgcN9N1l4RDC5lp8CW7DVhFk2bLMqGN16xDvnYWxd7N8sx53t1hCskW7N501z9gKKJXW7kHRQ-82WbLHW17B3pt4r-F5CW5pj8643xF8SsW8ftV0T3YhVdWN6Wfk7vx4RyHN5nXKgnnWd1YW2WzLLk1tSSYBf24PN-n04"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-blue-600 transition-all flex items-center gap-2 px-4 py-2 rounded-full hover:bg-blue-50 group"
            >
              <Newspaper className="w-4 h-4 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline">Subscribe to Newsletter</span>
              <span className="sm:hidden">Newsletter</span>
            </a>
            <a
              href="mailto:info@georgiaisrael.org"
              className="text-sm text-gray-600 hover:text-blue-600 transition-all flex items-center gap-2 px-4 py-2 rounded-full hover:bg-blue-50 group"
            >
              <Mail className="w-4 h-4 transition-transform group-hover:scale-110" />
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main className="relative">
        <section className="pt-32 pb-20 px-6 relative overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

          <div className="max-w-5xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-md mb-12 animate-fade-in-up border border-gray-100">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span className="text-base text-blue-600 font-medium tracking-tight">Connecting Innovation</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-8 animate-fade-in-up animation-delay-200 leading-tight">
              <span className="text-blue-500">Georgia </span>
              <span className="text-blue-600">Israel </span>
              <span className="text-gray-900">Business Alliance</span>
            </h1>

            <p className="text-base md:text-lg text-gray-600 font-light leading-relaxed animate-fade-in-up animation-delay-300 max-w-3xl">
              Strengthening economic, innovation, and trade ties between the State of Georgia and Israel.
            </p>
          </div>
        </section>

        <section className="py-20 px-6 bg-white/50 backdrop-blur-sm relative">
          <div className="max-w-4xl mx-auto">
            <div
              id="mission-title"
              data-animate
              className={`flex items-center gap-3 mb-8 transition-all duration-700 ${
                isVisible['mission-title'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-light text-gray-900">Mission</h2>
            </div>
            <div
              id="mission-content"
              data-animate
              className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 ${
                isVisible['mission-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                GIBA is a non profit organization that strengthens economic, innovation, and trade ties
                between the State of Georgia and Israel. It serves as a catalyst for collaboration by
                connecting executives, entrepreneurs, investors, companies, and public agencies to Israeli
                technologies through delegations, partnerships, and networking.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                GIBA's mission is to drive mutual growth, foster technological collaboration, and reinforce
                the strategic Georgia Israel relationship across key industries.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50/30" />
          <div className="max-w-4xl mx-auto relative z-10">
            <h2
              id="leadership-title"
              data-animate
              className={`text-3xl font-light text-gray-900 mb-12 transition-all duration-700 ${
                isVisible['leadership-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Team
            </h2>
            <div className="space-y-8">
              <div
                id="leadership-card-1"
                data-animate
                className={`bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 ${
                  isVisible['leadership-card-1'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="relative group">
                      <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity" />
                      <img
                        src="/inon_dinesman.jpg"
                        alt="Inon Dinesman"
                        className="relative w-40 h-40 rounded-2xl object-cover shadow-lg border-4 border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-1">Inon Dinesman</h3>
                      <p className="text-blue-600 font-medium mb-2">Executive Director, Georgia Israel Business Alliance</p>
                      <a
                        href="https://www.linkedin.com/in/dinesman/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors group"
                      >
                        <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        <span className="underline">Connect on LinkedIn</span>
                      </a>
                    </div>
                    <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                      <p>
                        Inon Dinesman is a sales and business development executive with over 15 years of experience across global technology companies and early-stage startups, where he has built and scaled business functions from the ground up. He has partnered with startup leadership teams, investors, venture capital & private equity firms, and Fortune 500 companies to drive growth through strategic partnerships and go-to-market execution.
                      </p>
                      <p>
                        Inon holds an MBA from Tel Aviv University, was born and raised in Israel, and is based in Atlanta, where he focuses on strengthening business ties between the U.S. and Israel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                id="leadership-card-2"
                data-animate
                className={`bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 ${
                  isVisible['leadership-card-2'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '0.1s' }}
              >
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="relative group">
                      <div className="absolute -inset-1 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity" />
                      <img
                        src="/suzanne_spaner.jpg"
                        alt="Suzanne Spaner"
                        className="relative w-40 h-40 rounded-2xl object-cover shadow-lg border-4 border-white grayscale"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-1">Suzanne Spaner</h3>
                      <p className="text-blue-600 font-medium mb-2">Business Programs & Events Manager, Georgia Israel Business Alliance</p>
                      <a
                        href="https://www.linkedin.com/in/suzanne-spaner-hotel-insider/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors group"
                      >
                        <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        <span className="underline">Connect on LinkedIn</span>
                      </a>
                    </div>
                    <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                      <p>
                        Suzanne brings more than 25 years of experience in hospitality, sales leadership, business development and event strategy. She founded a travel and meetings consultancy and previously held senior roles with The Ritz-Carlton and Marriott International, where she managed multimillion-dollar deals, negotiated complex agreements and built strong strategic partnerships with corporate clients.
                      </p>
                      <p>
                        Suzanne holds a Finance degree from Pennsylvania State University. She also has a strong personal connection to Israel. Suzanne studied abroad at Tel Aviv University as well as Neve Yerushalayim and has been involved with Israel-focused organizations, including United Hatzalah, where she helped support the Atlanta chapter and its fundraising efforts.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                id="leadership-card-3"
                data-animate
                className={`bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 ${
                  isVisible['leadership-card-3'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '0.2s' }}
              >
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="relative group">
                      <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity" />
                      <img
                        src="/Ari_GIBA_Bio_Pic.jpg"
                        alt="Ari Sterenson"
                        className="relative w-40 h-40 rounded-2xl object-cover shadow-lg border-4 border-white grayscale"
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-1">Ari Sterenson</h3>
                      <p className="text-blue-600 font-medium mb-2">Business Development Manager, Georgia Israel Business Alliance</p>
                    </div>
                    <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                      <p>
                        Ari Sterenson brings more than a decade of experience in sales, business development and strategic partnerships. He has built and grown relationships with leading U.S. companies, including USA Today, Cox Media Group, AT&T and Johnson & Johnson. As Vice President of Accounts at Minute Media, an Israeli-founded media and technology company, Ari worked at the intersection of U.S. clients and Israeli innovation.
                      </p>
                      <p>
                        Born and raised in Minnesota, Ari spent nearly a decade in New York before moving to Atlanta. He studied at the Hebrew University of Jerusalem before attending the University of Kansas—Rock Chalk, Jayhawk! He is focused on connecting Georgia companies with Israeli innovation and building partnerships that advance economic growth.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 relative">
          <div className="max-w-4xl mx-auto">
            <h2
              id="what-we-do-title"
              data-animate
              className={`text-3xl font-light text-gray-900 mb-12 transition-all duration-700 ${
                isVisible['what-we-do-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              What We Do
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div
                id="card-1"
                data-animate
                className={`group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-blue-200 transition-all hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                  isVisible['card-1'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '0.1s' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity" />
                <div className="relative space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                    <Globe className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 group-hover:text-blue-600 transition-colors">Delegations</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Organize business delegations to foster direct connections between Georgia and Israeli leaders.
                  </p>
                </div>
              </div>

              <div
                id="card-2"
                data-animate
                className={`group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-blue-200 transition-all hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                  isVisible['card-2'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '0.2s' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="absolute -inset-1 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity" />
                <div className="relative space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                    <Handshake className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 group-hover:text-blue-600 transition-colors">Partnerships</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Facilitate strategic partnerships between companies, investors, and public agencies.
                  </p>
                </div>
              </div>

              <div
                id="card-3"
                data-animate
                className={`group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-blue-200 transition-all hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                  isVisible['card-3'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: '0.3s' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="absolute -inset-1 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity" />
                <div className="relative space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 group-hover:text-blue-600 transition-colors">Networking</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Connect executives, entrepreneurs, and innovators to Israeli technologies and expertise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(to right, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }} />
          </div>

          <div className="max-w-4xl mx-auto relative z-10">
            <h2
              id="focus-areas-title"
              data-animate
              className={`text-3xl font-light text-gray-900 mb-12 transition-all duration-700 ${
                isVisible['focus-areas-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Focus Areas
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div
                id="focus-1"
                data-animate
                className={`group flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer ${
                  isVisible['focus-1'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: '0.1s' }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-md">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">Economic Growth</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">Driving mutual economic prosperity through bilateral trade and investment.</p>
                </div>
              </div>
              <div
                id="focus-2"
                data-animate
                className={`group flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition-all cursor-pointer ${
                  isVisible['focus-2'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: '0.1s' }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-md">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors">Innovation</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">Connecting Georgia businesses with cutting-edge Israeli technologies.</p>
                </div>
              </div>
              <div
                id="focus-3"
                data-animate
                className={`group flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all cursor-pointer ${
                  isVisible['focus-3'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: '0.2s' }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-md">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">Trade Relations</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">Strengthening commercial ties between the State of Georgia and Israel.</p>
                </div>
              </div>
              <div
                id="focus-4"
                data-animate
                className={`group flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100 hover:border-cyan-200 hover:shadow-lg transition-all cursor-pointer ${
                  isVisible['focus-4'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: '0.2s' }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-md">
                  <Handshake className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors">Collaboration</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">Building lasting partnerships across key industries and sectors.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="board" className="py-20 px-6 relative">
          <div className="max-w-5xl mx-auto">
            <h2
              id="board-title"
              data-animate
              className={`text-3xl font-light text-gray-900 mb-12 transition-all duration-700 ${
                isVisible['board-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Board of Directors
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {boardMembers.map((member, i) => (
                <div
                  key={member.name}
                  id={`board-card-${i + 1}`}
                  data-animate
                  className={`bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 ${
                    isVisible[`board-card-${i + 1}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  } ${i === boardMembers.length - 1 && boardMembers.length % 2 === 1 ? 'md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:mx-auto md:w-full' : ''}`}
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative group flex-shrink-0">
                      <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity" />
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="relative w-24 h-24 rounded-2xl object-cover shadow-lg border-4 border-white"
                        />
                      ) : (
                        <div
                          role="img"
                          aria-label={`${member.name} (photo coming soon)`}
                          className="relative w-24 h-24 rounded-2xl shadow-lg border-4 border-white bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white text-2xl font-light tracking-wide"
                        >
                          {initials(member.name)}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                      <p className="text-blue-600 font-medium">{member.title}</p>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors group mt-1"
                        >
                          <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          <span className="underline">LinkedIn</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-sm">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnpNNiA2YzMuMzE0IDAgNiAyLjY4NiA2IDZzLTIuNjg2IDYtNiA2LTYtMi42ODYtNi02IDIuNjg2LTYgNi02eiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-10" />

          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2
              id="contact-title"
              data-animate
              className={`text-4xl md:text-5xl font-light text-white mb-6 transition-all duration-700 ${
                isVisible['contact-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Get in Touch
            </h2>
            <p
              id="contact-text"
              data-animate
              className={`text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed transition-all duration-700 ${
                isVisible['contact-text'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              Interested in learning more about GIBA or exploring partnership opportunities?
            </p>

            <a
              href="mailto:info@georgiaisrael.org"
              id="contact-button"
              data-animate
              className={`group inline-flex items-center gap-3 px-10 py-4 bg-white text-blue-600 rounded-full hover:bg-blue-50 transition-all text-base font-semibold shadow-2xl hover:shadow-xl hover:scale-110 relative overflow-hidden ${
                isVisible['contact-button'] ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform relative z-10" />
              <span className="relative z-10">info@georgiaisrael.org</span>
            </a>

            <div
              id="contact-links"
              data-animate
              className={`mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${
                isVisible['contact-links'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              <a
                href="https://www.linkedin.com/company/georgiaisrael"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all text-sm font-medium"
              >
                <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Follow on LinkedIn
              </a>
              <a
                href="https://thedupree.org/e3t/Ctc/DR+113/d5QSgc04/VVJDsm1YBJctW29tQrd3bjSprW1CR2895MRfX-MGxfV03qgz0W7lCdLW6lZ3kYW6f8twQ1-RqJpN5v7HgxTQJ5NW8sLGhY8fy6VFV527CZ1jHd29W9hy-T12lbsBFW1_X2094gGdgLVlwncN49RqKvV1bmhh60Rb9dW7nFdZM91bHs8W22kXvR3wqwFxN5B3hNxMspLvW8sFg4J5DgcN9N1l4RDC5lp8CW7DVhFk2bLMqGN16xDvnYWxd7N8sx53t1hCskW7N501z9gKKJXW7kHRQ-82WbLHW17B3pt4r-F5CW5pj8643xF8SsW8ftV0T3YhVdWN6Wfk7vx4RyHN5nXKgnnWd1YW2WzLLk1tSSYBf24PN-n04"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all text-sm font-medium"
              >
                <Newspaper className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Subscribe to GIBA Connect Newsletter
              </a>
            </div>

            <div
              id="contact-footer"
              data-animate
              className={`mt-12 flex items-center justify-center gap-8 text-blue-100 transition-all duration-700 ${
                isVisible['contact-footer'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Globe className="w-4 h-4" />
                <span className="text-sm">georgiaisrael.org</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gradient-to-br from-slate-50 to-white border-t border-gray-100 py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="relative">
                <Building2 className="w-5 h-5 text-blue-600 transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-blue-600 blur-md opacity-0 group-hover:opacity-20 transition-opacity" />
              </div>
              <span className="text-sm font-medium text-gray-700">Georgia Israel Business Alliance</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-pointer">
                <Globe className="w-4 h-4" />
                <span>georgiaisrael.org</span>
              </div>
              <a
                href="mailto:info@georgiaisrael.org"
                className="flex items-center gap-2 hover:text-blue-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>info@georgiaisrael.org</span>
              </a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} GIBA. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
