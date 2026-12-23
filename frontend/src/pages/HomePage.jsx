import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Rocket,
  Search,
  Smartphone,
  Megaphone,
  BarChart3,
  PlayCircle,
  Layers,
  Code2,
} from "lucide-react";
import { useSite } from "../context/SiteContext";
import api from "../services/api";
import SeoHead from "../components/common/SeoHead";
import HeroShowcase from "../components/home/HeroShowcase";
import ServicesMarquee from "../components/home/ServicesMarquee";
import ServicesHubSection from "../components/home/ServicesHubSection";
import MarqueeStrip from "../components/common/MarqueeStrip";
import ClientCarousel from "../components/common/ClientCarousel";
import TeamGrid from "../components/common/TeamGrid";
import HappyClientsSection from "../components/common/HappyClientsSection";
import { CardGridSkeleton, EmptyState } from "../components/common/StateViews";
import { ProjectCard } from "../components/common/Cards";

export default function HomePage() {
  const { settings, services } = useSite();
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [team, setTeam] = useState([]);
  const [loadingDynamic, setLoadingDynamic] = useState(true);

  useEffect(() => {
    let active = true;
    const loadHomeCollections = async () => {
      try {
        const [projRes, clientRes, teamRes] = await Promise.all([
          api.get("/projects?limit=3"),
          api.get("/clients?limit=30"),
          api.get("/team?limit=12"),
        ]);
        if (!active) return;
        setProjects(projRes.data.data || []);
        setClients(clientRes.data.data || []);
        setTeam(teamRes.data.data || []);
      } catch (err) {
        console.error("Failed loading home sections:", err.message);
      } finally {
        if (active) setLoadingDynamic(false);
      }
    };
    loadHomeCollections();
    return () => {
      active = false;
    };
  }, []);

  const sortedClients = [...clients].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  );

  return (
    <>
      <SeoHead
        pageKey="home"
        title="TS Advertising | We Build Brands. We Create Digital Experiences."
        description={
          settings?.heroSubheadline ||
          "TS Advertising is a full-service digital marketing, creative design, and IT solutions agency."
        }
        canonicalPath="/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#FDFCFF] to-[#F5F1FF] py-10 sm:py-12 lg:py-8 lg:min-h-[calc(100vh-72px)] flex items-center border-b border-[#E8E5F8]">
        <div className="w-full max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4EEFF] border border-[#E4D9FF] text-xs sm:text-[13px] font-semibold text-[#1E1B3A] mb-5">
                <Rocket className="w-3.5 h-3.5 text-[#6254E8]" />
                Digital Growth Agency
              </span>

              <div className="relative inline-block">
                {/* 3 Diagonal Accent Burst Strokes */}
                <svg
                  viewBox="0 0 28 28"
                  className="hidden sm:block absolute -top-4 -right-7 w-6 h-6 text-[#5B21B6]"
                  fill="none"
                >
                  <path d="M5 14L11 4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M9 18L20 11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M11 23L22 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>

                <h1 className="text-[30px] sm:text-[46px] lg:text-[50px] xl:text-[54px] font-extrabold text-[#120D2D] leading-[1.12] tracking-[-0.028em]">
                  Build, Grow &amp; Elevate <br />
                  Your{" "}
                  <span className="relative inline-block pb-2.5 pr-1">
                    <span className="font-hero-accent font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                      Brand Online
                    </span>
                    <svg
                      viewBox="0 0 300 18"
                      className="absolute left-0 bottom-0 w-full h-3.5 pointer-events-none"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id="hero-brand-swoosh" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#6D28D9" />
                          <stop offset="70%" stopColor="#6254E8" />
                          <stop offset="100%" stopColor="#B8A9FA" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M4 13C84 3 196 2 294 11"
                        stroke="url(#hero-brand-swoosh)"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>
              </div>

              <p className="mt-4 text-sm sm:text-[16px] font-medium text-[#2A254F] leading-relaxed border-l-[3.5px] border-[#6254E8] pl-4 max-w-md">
                Web, App &amp; Digital Solutions that create real business growth.
              </p>

              {/* 4 Service Feature Tiles */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-[560px]">
                {[
                  {
                    icon: Code2,
                    line1: "Web",
                    line2: "Development",
                    to: "/services/website-development",
                  },
                  {
                    icon: Smartphone,
                    line1: "App",
                    line2: "Development",
                    to: "/services/app-development",
                  },
                  {
                    icon: Megaphone,
                    line1: "Digital",
                    line2: "Marketing",
                    to: "/services/digital-marketing",
                  },
                  {
                    icon: Search,
                    line1: "SEO",
                    line2: "",
                    to: "/services/seo",
                  },
                ].map((tile) => {
                  const IconComp = tile.icon;
                  return (
                    <Link
                      key={tile.line1 + tile.line2}
                      to={tile.to}
                      className="group rounded-2xl bg-[#F7F4FF] border border-[#EAE2FF] hover:border-[#6254E8]/60 hover:bg-white hover:-translate-y-0.5 px-3 py-4 flex flex-col items-center justify-center text-center shadow-[0_6px_18px_-10px_rgba(98,84,232,0.18)] transition-all duration-200"
                    >
                      <IconComp className="w-6 h-6 text-[#6254E8] mb-2 stroke-[1.9] group-hover:scale-110 transition-transform" />
                      <span className="text-[11.5px] sm:text-xs font-bold text-[#14102B] leading-tight">
                        {tile.line1}
                        {tile.line2 && (
                          <>
                            <br />
                            {tile.line2}
                          </>
                        )}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 max-w-[440px] sm:max-w-none">
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-xs sm:text-[15px] shadow-[0_12px_28px_-6px_rgba(98,84,232,0.45)] hover:opacity-95 transition whitespace-nowrap"
                >
                  Start Your Project
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white border-[1.5px] border-[#6254E8]/75 text-[#14102B] font-bold text-xs sm:text-[15px] hover:border-[#6254E8] hover:text-[#6254E8] transition whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#14102B] shrink-0" />
                  See Our Work
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <HeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Services Marquee */}
      <ServicesMarquee services={services} />

      {/* Who We Are + Our Core Services Section */}
      <section className="overflow-hidden py-14 sm:py-22 bg-white border-b border-[#EDE8FB]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Intro */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 lg:border-r lg:border-[#E7E0FA] lg:pr-10"
            >
              <div className="flex items-center gap-3.5 mb-5">
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#14102B]">
                  Who We Are
                </span>
                <span className="h-[1.5px] w-14 bg-[#6D28D9]/80" />
              </div>

              <h2 className="font-editorial text-[34px] sm:text-[42px] lg:text-[42px] xl:text-[46px] font-bold text-[#14102B] leading-[1.12] tracking-[-0.01em]">
                A Digital Agency for <br />
                <span className="relative inline-block pb-2.5">
                  <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                    Brand Growth
                  </span>
                  <svg
                    viewBox="0 0 220 16"
                    className="absolute right-0 bottom-0 w-[56%] h-3 pointer-events-none"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="who-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6D28D9" />
                        <stop offset="100%" stopColor="#A78BFA" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 12C64 3 144 3 214 10"
                      stroke="url(#who-swoosh-grad)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              <p className="mt-5 text-[15px] sm:text-base font-medium text-[#2A244D]">
                Strategy. Design. Technology. Growth.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 max-w-[380px] sm:max-w-none">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-3 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] text-white font-bold text-xs sm:text-[15px] shadow-[0_12px_26px_-6px_rgba(98,84,232,0.45)] hover:opacity-95 transition whitespace-nowrap"
                >
                  About Us <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 rounded-full bg-white border-[1.5px] border-[#8B7BF6] text-[#14102B] font-bold text-xs sm:text-[15px] hover:border-[#6254E8] hover:text-[#6254E8] transition whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 text-[#6254E8] shrink-0" />
                  Our Work
                </Link>
              </div>
            </motion.div>

            {/* Right Slanted Core Services Grid */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-center gap-3.5 mb-8">
                <span className="h-[1.5px] w-10 bg-[#6D28D9]/75" />
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#14102B]">
                  Our Core Services
                </span>
                <span className="h-[1.5px] w-10 bg-[#6D28D9]/75" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-8 px-2 sm:px-4">
                {[
                  {
                    num: "01",
                    icon: Layers,
                    line1: "Brand",
                    line2: "Strategy",
                    to: "/services/graphic-designing",
                  },
                  {
                    num: "02",
                    icon: Code2,
                    line1: "Web & App",
                    line2: "Development",
                    to: "/services/website-development",
                  },
                  {
                    num: "03",
                    icon: Megaphone,
                    line1: "Social Media",
                    line2: "& Reels",
                    to: "/services/social-media-management",
                  },
                  {
                    num: "04",
                    icon: BarChart3,
                    line1: "Meta Ads",
                    line2: "& SEO",
                    to: "/services/meta-ads-paid-advertising",
                  },
                ].map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <motion.div
                      key={item.num}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                    >
                      <Link
                        to={item.to}
                        className="group block relative mx-1.5 sm:mx-0 -skew-x-[6deg] sm:-skew-x-[10deg] rounded-[22px] bg-gradient-to-br from-white via-[#FDFCFF] to-[#F4EFFF] border-[1.4px] border-[#9F7AEA] hover:border-[#6D28D9] px-6 sm:px-7 pt-9 pb-5 shadow-[0_14px_30px_-14px_rgba(98,84,232,0.22)] hover:shadow-[0_20px_38px_-12px_rgba(109,40,217,0.34)] transition-all duration-300 hover:-translate-y-1.5"
                      >
                        <div className="absolute -top-4 left-5 sm:left-6 w-14 h-11 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shadow-[0_10px_22px_-6px_rgba(109,40,217,0.5)] group-hover:scale-105 transition-transform">
                          <IconComp className="w-5 h-5 skew-x-[6deg] sm:skew-x-[10deg]" />
                        </div>

                        <div className="skew-x-[6deg] sm:skew-x-[10deg]">
                          <h3 className="text-base sm:text-[17px] font-extrabold text-[#14102B] leading-snug group-hover:text-[#4033B9] transition-colors">
                            {item.line1}
                            <br />
                            {item.line2}
                          </h3>

                          <div className="mt-4 flex items-center justify-between">
                            <span className="w-5 h-[2px] rounded-full bg-[#6D28D9]" />
                            <span className="text-xl font-extrabold text-[#DDD6FE] group-hover:text-[#A78BFA] transition-colors">
                              {item.num}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Hub Overview */}
      <ServicesHubSection services={services} />

      {/* Featured Work & Projects */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3.5 mb-3">
                <span className="h-[1.5px] w-10 bg-[#6D28D9]/70" />
                <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#14102B]">
                  Our Work &amp; Projects
                </span>
                <span className="h-[1.5px] w-10 bg-[#6D28D9]/70" />
              </div>

              <h2 className="font-editorial text-[34px] sm:text-[42px] lg:text-[46px] font-bold text-[#14102B] leading-[1.12] tracking-[-0.01em]">
                Recent Projects{" "}
                <span className="relative inline-block pb-2">
                  <span className="italic font-extrabold bg-gradient-to-r from-[#6D28D9] via-[#6254E8] to-[#5B21B6] bg-clip-text text-transparent">
                    Delivered
                  </span>
                  <svg
                    viewBox="0 0 220 14"
                    className="absolute left-0 bottom-0 w-full h-3 pointer-events-none"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="projects-swoosh-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6D28D9" />
                        <stop offset="70%" stopColor="#7C3AED" />
                        <stop offset="100%" stopColor="#DDD6FE" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 10C64 3 148 3 216 9"
                      stroke="url(#projects-swoosh-grad)"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-white border-[1.4px] border-[#8B7BF6] text-sm font-bold text-[#14102B] shadow-[0_8px_20px_-10px_rgba(98,84,232,0.22)] hover:border-[#6D28D9] hover:shadow-[0_12px_26px_-8px_rgba(109,40,217,0.3)] transition"
            >
              <span>View All Projects</span>
              <span className="w-8 h-8 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          {loadingDynamic ? (
            <CardGridSkeleton count={3} />
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((proj) => (
                <ProjectCard key={proj._id} project={proj} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Portfolio Showcase Ready for Your Projects"
              description="Projects added in the Admin Dashboard automatically appear here."
              actionLabel="Request Portfolio"
              actionTo="/contact"
            />
          )}
        </div>
      </section>

      {/* Our Clients & Latest Clients */}
      <section className="py-14 sm:py-20 bg-[#F5F3FF]/60 border-y border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white border border-[#D8CEFC] text-[#4033B9]">
                  Our Clients
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#6254E8] text-white">
                  <Sparkles className="w-3 h-3" /> Latest Clients
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B3A]">
                Brands We Partner With
              </h2>
            </div>
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#D8CEFC] text-sm font-bold text-[#4033B9] hover:border-[#6254E8] hover:text-[#6254E8] transition"
            >
              View All Clients <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingDynamic ? (
            <CardGridSkeleton count={3} />
          ) : clients.length > 0 ? (
            <div className="space-y-8">
              <MarqueeStrip clients={clients} />
              <ClientCarousel
                clients={sortedClients}
                showHeader={false}
                showFilters
              />
            </div>
          ) : (
            <EmptyState
              title="Client Directory Managed Dynamically"
              description="Client logos and profiles published in Admin appear here."
              actionLabel="Partner With Us"
              actionTo="/contact"
            />
          )}
        </div>
      </section>

      {/* Our Team */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#E8E5F8]">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E9E5FF] text-[#4033B9] mb-3">
                Our Team
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B3A]">
                Meet the People Behind TS Advertising
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F3FF] border border-[#D8CEFC] text-sm font-bold text-[#4033B9] hover:border-[#6254E8] hover:text-[#6254E8] transition"
            >
              About &amp; Full Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <TeamGrid team={team} loading={loadingDynamic} />
        </div>
      </section>

      {/* Happy Clients + Manual Review Form */}
      <HappyClientsSection className="bg-[#F5F3FF]/50 border-b border-[#E8E5F8]" />

      {/* Compact Contact CTA */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="rounded-[2.25rem] ts-gradient-primary p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 ts-glow">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#E9E5FF]">
                Contact TS Advertising
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
                Ready to Grow Your Brand With Us?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#E9E5FF] leading-relaxed">
                Discuss your website, app, creative branding, or digital marketing goals directly with our team.
              </p>
            </div>
            <div className="w-full lg:w-auto grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white text-[#4033B9] font-bold text-xs sm:text-base hover:bg-[#F5F3FF] transition whitespace-nowrap"
              >
                Contact Us
              </Link>
              <a
                href="https://wa.me/918815800927"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-white/40 text-white font-semibold text-xs sm:text-base hover:bg-white/10 transition whitespace-nowrap"
              >
                WhatsApp: 8815800927
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
