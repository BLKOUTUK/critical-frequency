/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, CommunityHubScene } from './components/QuantumScene';
import { AffinityNetworkDiagram, CentreMarginDiagram, OutcomeMetricDiagram, DataGapDiagram, IntersectionalNexusDiagram } from './components/Diagrams';
import { EvidenceScroll } from './components/ScrollyTelling';
import { AmplificationStation } from './components/AmplificationStation';
import { MovementResourceBuilder } from './components/ZineGenerator';
import { TheRelay } from './components/TheRelay';
import { ArrowDown, Menu, X, Activity, Scale, Radio, Compass, EyeOff, Send, MessageSquare, User, Mail, Building, FileText, Users, Heart, Mic, Calendar, ExternalLink, Loader2, CheckCircle, AlertCircle, Gift } from 'lucide-react';
import { submitCampaignSignup } from './lib/supabase';

// Custom BLKOUT Logo Component - Uses user provided image
const BlkoutLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <img
    src="/logo.png"
    alt="BLKOUT UK Logo"
    className={`${className} object-contain`}
    onError={(e) => {
        // Fallback if logo.png is missing
        e.currentTarget.style.display = 'none';
        e.currentTarget.parentElement?.classList.add('bg-black', 'rounded-full');
    }}
  />
);

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    org: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormError(null);

    try {
      await submitCampaignSignup({
        name: formData.name,
        email: formData.email,
        roles: formData.org ? [formData.org] : [],
        feedback: formData.message,
      });
      setFormStatus('success');
      setFormData({ name: '', email: '', org: '', message: '' });
    } catch (err) {
      setFormStatus('error');
      setFormError(err instanceof Error ? err.message : 'Failed to submit. Please try again.');
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const strategyOutlineUrl = 'https://docs.google.com/document/d/1W-AEJX0XA0oCtIlu-POCpl3BXCio22KnARNd2TG98eM/edit?usp=sharing';

  const handleDownloadStrategy = () => {
    window.open(strategyOutlineUrl, '_blank');
  };

  const handleDownloadStrategyText = () => {
    // Strategy Summary based on mental-health.blkoutuk.com proposal
    const content = `
BLKOUT UK: CRITICAL FREQUENCY
SYSTEMS CHANGE FOR BLACK QUEER MENTAL HEALTH
=============================================================================

THE CASE FOR INVESTMENT
-----------------------------------------------------------------------------
£10.5M over 5 years | £60/year per person across 35,000 Black queer men

MHA detention rate, Black or Black British vs White: 262.4 vs 65.8 per 100,000
Cost per suicide prevented (community model): £50,000
Cost per suicide (NHS intensive care + lost productivity): £3.12M
Conservative ROI projection: 4:1

=============================================================================
PHASE 1: CAREER FELLOWSHIP (Years 1-5)
=============================================================================
ACTION:   10 Black queer specialists in 18-24 month rotations across
          NHS mental health | Housing | Social care | Legal | Arts | Employment

OUTCOME:  Institutional reform from within. Fellows become sector leaders,
          carrying community knowledge into decision-making positions.
          Policy changes appear in organizations without direct programme
          contact by Year 5.

=============================================================================
PHASE 2: COMMUNITY-DIRECTED RESOURCES (Years 1-5)
=============================================================================
ACTION:
• Therapy Access: 365 men/year accessing culturally competent care
  (1,825 total = 5.2% direct intervention)
• Hub-and-Spoke: London hub + Manchester, Birmingham, Bristol spokes
• Service Gap Fund: £1.2M for crisis prevention (housing, therapy, legal)
• Training: 200 men/year in Mental Health First Aid

OUTCOME:  Network effects amplify individual therapy into collective
          transformation. 1,825 participants x 25 connections = 45,625
          exposure points (130% of total population). Therapy becomes
          normalized; stigma reduces in people with NO direct contact.

=============================================================================
PHASE 3: DEMOCRATIC INFRASTRUCTURE (Years 3-10)
=============================================================================
ACTION:
• Years 1-2: Fellows report to community governance
• Year 3: Community deliberates on infrastructure for Years 6-10
• Years 4-5: Development lab pilots community-chosen projects

OUTCOME:  Community decides: housing trust, media co-op, cultural archive,
          or social care cooperative. Self-sustaining infrastructure
          requiring no ongoing programme funding after Year 10.

=============================================================================
THE NETWORK EFFECTS MODEL
=============================================================================
Year 1-2:  730 men in therapy | 10-15% network exposure | Local clustering
Year 3:    1,095 total | 20-25% exposure | Critical mass reached
Year 4-5:  1,825 total | 30-40% exposure | Tipping point crossed
Year 6-10: Self-sustaining cultural change | Zero programme dependence

"Without community, there is no liberation—because liberation is not
individual escape, but collective transformation through network effects."

=============================================================================
REPARATIVE JUSTICE FRAMEWORK (UN GA Resolution 60/147)
=============================================================================
1. RESTITUTION:    Fellowship restores leadership positions
2. COMPENSATION:   Career investment vs. unpaid community labour
3. REHABILITATION: Cohort model + consultancy protection
4. SATISFACTION:   Community democratic control
5. NON-REPETITION: Fellows become future leaders; reform embeds

This is not charity. It is a legal framework for addressing systematic harm.

=============================================================================
READ THE FULL PROPOSAL
=============================================================================
Research Briefing:  mental-health.blkoutuk.com/research-briefing.html
Outcomes Paper:     mental-health.blkoutuk.com/outcomes-paper.html
Policy Briefing:    mental-health.blkoutuk.com/policy-briefing.html
Cost Model:         mental-health.blkoutuk.com/cost-model.html

CONTACT
-----------------------------------------------------------------------------
BLKOUT UK | Community Benefit Society (FCA Registered)
Web: mental-health.blkoutuk.com | blkoutuk.com
Email: research@blkoutuk.com
`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'BLKOUT_UK_Strategy_Summary.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-act-paper text-act-black selection:bg-act-pink selection:text-white font-sans">

      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none bg-noise mix-blend-multiply" aria-hidden="true"></div>

      {/* Video Hero - Full width video at the very top (before navigation) */}
      <section className="w-full bg-act-black">
        <div className="container mx-auto px-4 py-8">
          <div className="relative w-full border-4 border-act-pink shadow-[8px_8px_0px_0px_#000]" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/A50xkgoI7BI?rel=0&modestbranding=1&autoplay=1&mute=1&loop=1&playlist=A50xkgoI7BI"
              title="Critical Frequency - BLKOUT UK"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Navigation - positioned below video hero */}
      <nav
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 border-b-2 ${scrolled ? 'bg-act-paper border-act-black py-2' : 'bg-act-paper border-act-black py-4'}`}
        role="navigation"
        aria-label="Main Navigation"
      >
        <div className="container mx-auto px-6 flex justify-between items-center">

          {/* Logo / Brand */}
          <a href="#" className="flex items-center gap-3 cursor-pointer z-50 group focus:outline-none focus:ring-2 focus:ring-act-pink p-1 rounded" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="Return to top">
            <div className="w-12 h-12 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 drop-shadow-sm group-hover:drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <BlkoutLogo className="w-full h-full" />
            </div>
            <div className="flex flex-col leading-none transition-transform duration-300 group-hover:translate-x-2">
                <span className="font-display text-2xl tracking-tighter uppercase group-hover:text-act-pink transition-colors">BLKOUT UK</span>
                <span className="font-mono text-sm font-bold tracking-widest uppercase bg-act-yellow px-1 self-start group-hover:bg-black group-hover:text-white transition-colors">Policy Unit</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono font-bold tracking-widest uppercase">
            <a href="#demographics" onClick={scrollToSection('demographics')} className="hover:bg-act-black hover:text-white px-2 py-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">The Shift</a>
            <a href="#evidence" onClick={scrollToSection('evidence')} className="hover:bg-act-black hover:text-white px-2 py-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">Evidence</a>
            <a href="#relay" onClick={scrollToSection('relay')} className="hover:bg-act-black hover:text-white px-2 py-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">The Relay</a>
            <a href="#impact" onClick={scrollToSection('impact')} className="hover:bg-act-black hover:text-white px-2 py-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">Impact</a>
            <a href="#resources" onClick={scrollToSection('resources')} className="hover:bg-act-black hover:text-white px-2 py-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">Resources</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:bg-act-black hover:text-white px-2 py-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">Contact</a>
            <a href="#about" onClick={scrollToSection('about')} className="hover:bg-act-black hover:text-white px-2 py-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">About</a>
            <a href={strategyOutlineUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-act-black text-white border-2 border-act-black hover:bg-white hover:text-black transition-all focus:outline-none focus:ring-2 focus:ring-act-pink">
              Strategy Outline
            </a>
          </div>

          <button
            className="md:hidden text-act-black p-2 z-50 focus:outline-none focus:ring-2 focus:ring-act-pink"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-act-paper/98 backdrop-blur-sm flex flex-col items-center justify-center gap-6 text-2xl font-display uppercase pt-20"
          onClick={(e) => {
            // Close menu when clicking the backdrop (not the links)
            if (e.target === e.currentTarget) {
              setMenuOpen(false);
            }
          }}
        >
            <a href="#demographics" onClick={scrollToSection('demographics')} className="hover:text-act-pink active:text-act-pink py-3 px-8 w-full text-center min-h-[48px] flex items-center justify-center">The Shift</a>
            <a href="#evidence" onClick={scrollToSection('evidence')} className="hover:text-act-pink active:text-act-pink py-3 px-8 w-full text-center min-h-[48px] flex items-center justify-center">Evidence</a>
            <a href="#relay" onClick={scrollToSection('relay')} className="hover:text-act-pink active:text-act-pink py-3 px-8 w-full text-center min-h-[48px] flex items-center justify-center">The Relay</a>
            <a href="#impact" onClick={scrollToSection('impact')} className="hover:text-act-pink active:text-act-pink py-3 px-8 w-full text-center min-h-[48px] flex items-center justify-center">Impact</a>
            <a href="#resources" onClick={scrollToSection('resources')} className="hover:text-act-pink active:text-act-pink py-3 px-8 w-full text-center min-h-[48px] flex items-center justify-center">Resources</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:text-act-pink active:text-act-pink py-3 px-8 w-full text-center min-h-[48px] flex items-center justify-center">Contact</a>
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-act-pink active:text-act-pink py-3 px-8 w-full text-center min-h-[48px] flex items-center justify-center">About</a>
            <a href={strategyOutlineUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-act-black text-white border-2 border-act-black hover:bg-white hover:text-black active:bg-act-pink transition-all focus:outline-none focus:ring-2 focus:ring-act-pink mt-4 min-h-[48px] flex items-center justify-center">
              Strategy Outline
            </a>
            <button
              onClick={() => setMenuOpen(false)}
              className="mt-4 px-6 py-2 text-sm font-mono text-stone-500 hover:text-act-black"
            >
              Tap to close
            </button>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-visible border-b-4 border-act-black py-24" role="banner">

        {/* Speaker Bass Bin Background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <img
                src="https://images.unsplash.com/photo-1545167622-3a6ac15600f3?q=80&w=2000&auto=format&fit=crop"
                alt="Speaker Bass Bin Texture"
                className="w-full h-full object-cover grayscale contrast-125 scale-110"
                onError={(e) => {
                    // Fallback to a solid color if image fails
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.classList.add('bg-stone-800');
                }}
            />
        </div>

        <div aria-hidden="true" className="absolute inset-0 z-10">
            <HeroScene />
        </div>

        <div className="relative z-20 container mx-auto px-6 flex flex-col items-center justify-center">

          <div className="inline-block mb-6 px-4 py-2 bg-act-yellow text-black text-xs font-mono font-bold tracking-widest uppercase rotate-[-2deg] border-2 border-black shadow-[4px_4px_0px_0px_#000]">
             <FileText className="inline w-4 h-4 mr-2" aria-hidden="true" /> A POLICY INTERVENTION FOR BLACK QUEER MEN'S HEALTH
          </div>

          <h1 className="font-display text-center leading-[0.8] mb-8 w-full select-none flex flex-col items-center">
            <span className="block text-[15vw] md:text-[9rem] lg:text-[11rem] text-act-black mix-blend-multiply tracking-tighter">CRITICAL</span>
            <span className="block text-[15vw] md:text-[10rem] lg:text-[12rem] text-white tracking-tighter drop-shadow-[4px_4px_0_#000] [-webkit-text-stroke:2px_black] relative z-20">FREQUENCY.</span>
          </h1>

          <div className="max-w-3xl bg-white/95 backdrop-blur-sm p-8 border-2 border-act-black text-center shadow-[8px_8px_0px_0px_#111]">
            <h2 className="text-xl md:text-2xl font-display uppercase mb-4 leading-none text-act-black">
              £10.5M Investment | 35,000 Lives | 5 Years
            </h2>
            <div className="h-1 w-24 bg-act-pink mx-auto my-4 hidden md:block" aria-hidden="true"></div>
            <p className="text-base md:text-lg font-sans leading-relaxed text-stone-800">
              A phased strategy using media network effects to transform relationships so that access to effective support and individual therapy translates into community-wide cultural change.
            </p>
            <p className="text-base md:text-lg font-sans leading-relaxed text-stone-800 mt-4">
              Despite persistently higher levels of self-reported anxiety and depression, <span className="font-bold">Black patients are less likely to self-refer to NHS Talking Therapies, less likely to be assessed, and less likely to start treatment at all.</span> Failure to offer relevant intervention at this stage reverberates through the system, amplifying both distress and costs—contributing to disparities in mental health detention, and declining trust in mental healthcare.
            </p>
            <p className="text-base md:text-lg font-sans leading-relaxed text-stone-800 mt-4 font-medium">
              We propose transformation over tinkering: career fellowships embedding change, community as a resource rather than constraint, and building a sustainable mutual asset base that makes community pride more than a parade.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-6 w-full">
             <a
               href={strategyOutlineUrl}
               target="_blank"
               rel="noopener noreferrer"
               className="px-8 py-3 bg-act-pink text-black font-display text-lg uppercase tracking-wide hover:bg-act-yellow transition-colors focus:outline-none focus:ring-4 focus:ring-act-black"
             >
                Read Full Strategy
             </a>
             <a
               href="#demographics"
               onClick={scrollToSection('demographics')}
               className="animate-bounce p-4 bg-act-black text-white rounded-full hover:bg-act-pink transition-colors focus:outline-none focus:ring-4 focus:ring-act-pink"
               aria-label="Scroll down to content"
             >
                <ArrowDown size={24} aria-hidden="true" />
             </a>
          </div>
        </div>
      </header>

      {/* Mission Band - New Section to explicitly state purpose */}
      <div className="bg-act-black text-white py-4 border-b-2 border-act-pink relative z-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
           <div className="font-mono text-sm md:text-sm font-bold uppercase tracking-widest">
              <span className="text-act-yellow mr-2">/// MISSION:</span>
              To replace the crisis loop with community infrastructure.
           </div>
           <div className="font-mono text-sm md:text-xs text-stone-400 flex items-center gap-2">
              SCROLL FOR STRATEGY <ArrowDown size={14}/>
           </div>
        </div>
      </div>

      <main id="main-content" className="relative z-10">

        {/* The Core Problem: Data Invisibility */}
        <section className="py-24 bg-stone-900 text-white border-b-2 border-act-pink" aria-labelledby="section-core-problem">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-act-pink text-black font-mono text-sm font-bold uppercase mb-8">
                <EyeOff size={14} aria-hidden="true"/> THE CORE PROBLEM
              </div>
              <h2 id="section-core-problem" className="font-display text-4xl md:text-6xl mb-8 leading-[0.9] uppercase">
                The system runs on data.<br/>
                The data doesn't see us.<br/>
                <span className="text-act-pink">So the system doesn't serve us.</span>
              </h2>
              <div className="space-y-6 text-lg font-sans leading-relaxed text-stone-300 mb-12">
                <p>
                  Being made invisible in a data-driven system is likely to be fatal. The NHS, local authorities, and commissioners are incentivised to address gaps that the evidence shows them. But the evidence base for Black queer men's mental health barely exists — not because the need isn't there, but because the will to gather it never was.
                </p>
                <p>
                  The ONS nearly collapsed under the last Census, forcing new government management. This means intersections beyond gender, income, age, and ethnicity are invisible unless they have reliable independent comparator data. Disability has DWP benefits data. Religion has established institutional infrastructure. Sexual orientation among racialised communities has <em className="text-act-yellow font-bold not-italic">nothing</em>.
                </p>
                <p className="border-l-4 border-act-pink pl-6 text-white font-medium">
                  No independent comparator dataset. Invisible in data. Invisible in commissioning. Invisible in services.
                </p>
                <p>
                  This isn't a communications challenge. Going viral isn't our strategy — it's a survival response to a system whose evidence base was built to ignore us. What we're building here is the dataset that doesn't exist, and the case for why it must.
                </p>
              </div>

              {/* Video Essay */}
              <div className="bg-black p-6 border-2 border-stone-700 shadow-[8px_8px_0px_0px_rgba(255,0,127,0.3)]">
                <div className="font-mono text-sm text-act-pink uppercase mb-2 font-bold tracking-widest">/// Video Essay</div>
                <p className="font-sans text-base text-stone-400 mb-4">
                  On intersectionality, and the politics that renders us invisible to the NHS and at greater risk of poorer physical and mental health. A data void obscures our realities from the clinicians who collect, interpret, and act on data about Black queer patients — often pathologising, misrecognising, or rendering them invisible.
                </p>
                <div className="relative w-full border-2 border-stone-600" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/BcBwsjtP86Q?rel=0&modestbranding=1"
                    title="Black queer men, intersectionality, and data invisibility — Critical Frequency"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Context: The Data Void */}
        <section id="demographics" className="py-24 bg-white border-b-2 border-act-black" aria-labelledby="section-demographics">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1">
                   <DataGapDiagram />
                </div>
                <div className="order-1 md:order-2">
                   <div className="inline-flex items-center gap-2 px-3 py-1 bg-act-black text-white font-mono text-sm font-bold uppercase mb-6">
                        <EyeOff size={14} aria-hidden="true"/> SECTION 1: THE OPPORTUNITY
                   </div>
                   <h2 id="section-demographics" className="font-display text-5xl md:text-6xl mb-6 leading-none text-act-black">Illuminating<br/><span className="text-act-blue underline decoration-4 underline-offset-4">The Invisible</span></h2>
                   <p className="text-lg font-sans font-medium leading-relaxed mb-6">
                     You cannot prevent sickness in a population you cannot see. Standard top-down metrics fail to capture the reality of our lives, leaving thousands visible only when they hit crisis point.
                   </p>
                   <p className="text-lg font-sans font-medium leading-relaxed border-l-4 border-act-pink pl-4 bg-stone-50 p-4">
                     <strong>The Feedback Loop:</strong> BLKOUT UK connects the margins to the centre. We turn the "blind spot" into a source of vital intelligence, feeding bottom-up reality back into top-down strategy.
                   </p>
                </div>
            </div>
          </div>
        </section>

        {/* EVIDENCE SCROLL (Responsive) */}
        <div id="evidence">
           <EvidenceScroll />
        </div>

        {/* The Solution: Cultural Constellation */}
        <section id="network" className="py-24 bg-act-paper border-b-2 border-act-black relative" aria-labelledby="section-network">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none" aria-hidden="true">
                <Radio size={500} />
            </div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-act-black text-white font-mono text-sm font-bold uppercase mb-6">
                            <Compass size={14} aria-hidden="true"/> SECTION 2: CULTURAL INFRASTRUCTURE
                        </div>
                        <h2 id="section-network" className="font-display text-5xl md:text-6xl mb-6 leading-none">CULTURAL<br/>CONSTELLATION</h2>
                        <p className="text-xl font-display uppercase text-act-pink mb-6">
                           Culture &gt; Geography.
                        </p>
                        <p className="text-lg font-sans font-medium mb-6 leading-relaxed">
                            Community is not a postcode. It is a frequency. Digital infrastructure allows us to bypass physical constraints, cultural participation amplifies the signal, creating liberatory networks based on sharing experiences and affinity.
                        </p>
                        <ul className="space-y-4 font-mono text-sm">
                            <li className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-act-black text-white flex items-center justify-center font-bold" aria-hidden="true">1</span>
                                <span>Shared Cultural Experience</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-act-black text-white flex items-center justify-center font-bold" aria-hidden="true">2</span>
                                <span>Media-rich Connection</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-act-black text-white flex items-center justify-center font-bold" aria-hidden="true">3</span>
                                <span>Liberatory Networks</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <AffinityNetworkDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* THE RELAY PODCAST (Sound System) */}
        <div id="relay">
            <TheRelay />
        </div>

        {/* Strategic Alignment: The Burning Platform */}
        <section id="alignment" className="py-24 bg-act-black text-white border-b-2 border-white relative overflow-hidden" aria-labelledby="section-alignment">

             <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 id="section-alignment" className="font-display text-5xl md:text-7xl mb-6 text-white leading-none">THE BURNING<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-act-pink to-act-yellow">PLATFORM</span></h2>
                    <p className="text-xl font-mono text-stone-300 leading-relaxed border-t border-b border-stone-700 py-4 inline-block">
                        Reshaping the system around the person.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8 font-mono text-sm">
                        <p className="text-lg font-sans leading-relaxed text-stone-300 border-l-4 border-white pl-4 mb-8">
                             Black and Queer liberation has always depended on the defiance of "I am who I am." <br/><br/>
                             We do not ask people to conform to the system's view of them. We align the system to the infinite complexity of the individual. At the same time we recognise our shared humanity and our basic needs for a secure base, dignity, and hope in the future.
                        </p>
                        <div className="border-l-2 border-act-pink pl-4 hover:bg-white/5 p-2 transition-colors">
                            <h3 className="text-act-pink font-bold text-lg mb-1">/// HOUSING & HEALTH</h3>
                            <p>We cannot medicate away homelessness. Secure housing is the first prescription.</p>
                        </div>
                        <div className="border-l-2 border-act-blue pl-4 hover:bg-white/5 p-2 transition-colors">
                            <h3 className="text-act-blue font-bold text-lg mb-1">/// SAFETY & JUSTICE</h3>
                            <p>Replacing policing with peer support de-escalates crisis and builds trust.</p>
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <IntersectionalNexusDiagram />
                    </div>
                </div>
             </div>
        </section>

        {/* The Pipeline -> The Balance */}
        <section className="py-24 bg-act-yellow border-b-2 border-act-black" aria-labelledby="section-transfer">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="order-2 lg:order-1">
                        <CentreMarginDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-act-black text-white font-mono text-sm font-bold uppercase mb-6">
                            <Scale size={14} aria-hidden="true"/> SECTION 3: THE STRATEGIC TRANSFER
                        </div>
                        <h2 id="section-transfer" className="font-display text-5xl mb-6 text-act-black uppercase leading-none">The<br/>Power Shift</h2>
                        <p className="text-lg font-sans font-bold text-act-black mb-6 leading-relaxed">
                            Resourcing the Margins to meet the Centre.
                        </p>
                        <p className="text-lg font-sans font-medium text-act-black leading-relaxed mb-6">
                            Transformational change is impossible without correcting the vast power imbalance. We argue for resources to be pushed to the edges, creating the capacity for the margins to engage, challenge, and redesign the centre.
                        </p>
                        <div className="bg-white p-4 border-2 border-black inline-block shadow-[4px_4px_0px_0px_#000]">
                             <div className="font-mono text-sm font-bold uppercase mb-2 text-stone-500">SYSTEM STATUS:</div>
                             <div className="font-display text-2xl uppercase">
                                 Analogue <span aria-hidden="true">→</span> Digital
                             </div>
                             <div className="font-display text-2xl uppercase text-act-pink">
                                 Sickness <span aria-hidden="true">→</span> Prevention
                             </div>
                        </div>
                     </div>
                </div>
            </div>
        </section>

        {/* Outcomes */}
        <section id="impact" className="py-24 bg-white border-b-2 border-act-black" aria-labelledby="section-projection">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <h2 id="section-projection" className="font-display text-6xl mb-6 text-act-black">THE PROJECTION</h2>
                    <p className="font-mono text-sm">Stopping the cycle of crisis before it starts.</p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <OutcomeMetricDiagram />
                </div>
            </div>
        </section>

        {/* AMPLIFICATION STATION (Audio) */}
        <AmplificationStation />

        {/* RESOURCE BUILDER (Visual) */}
        <MovementResourceBuilder />

        {/* ABOUT BLKOUT - Who We Are */}
        <section id="about" className="py-24 bg-white border-b-2 border-act-black relative overflow-hidden" aria-labelledby="section-about">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-act-black text-white font-mono text-sm font-bold uppercase mb-6">
                            <Users size={14} aria-hidden="true"/> WHO WE ARE
                        </div>
                        <h2 id="section-about" className="font-display text-5xl md:text-7xl mb-6 text-act-black uppercase leading-none">
                            BLKOUT<span className="text-act-pink">_</span>UK
                        </h2>
                        <p className="text-xl font-display uppercase text-stone-600 max-w-2xl mx-auto">
                            Community-Owned Liberation Platform for Black Queer Men in the UK
                        </p>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

                        {/* Left: The Story */}
                        <div className="space-y-6">
                            <div className="bg-act-paper p-6 border-2 border-act-black shadow-[4px_4px_0px_0px_#000]">
                                <h3 className="font-display text-2xl uppercase mb-4 text-act-black">The Mission</h3>
                                <p className="font-sans text-base leading-relaxed text-stone-700 mb-4">
                                    BLKOUT exists because Black Queer men in the UK deserve infrastructure built by and for us. Not charity. Not afterthought programming. Real, community-owned systems for connection, support, and collective power.
                                </p>
                                <p className="font-sans text-base leading-relaxed text-stone-700">
                                    We are registered as a <strong>Community Benefit Society</strong> under the Co-operative and Community Benefit Societies Act 2014—meaning democratic member ownership, not shareholders.
                                </p>
                            </div>

                            <div className="bg-act-black text-white p-6 border-2 border-act-black">
                                <div className="font-mono text-sm text-act-pink uppercase mb-3 font-bold">/// Core Belief</div>
                                <p className="font-display text-2xl uppercase leading-tight">
                                    "Without community, there is no liberation."
                                </p>
                            </div>
                        </div>

                        {/* Right: What We Do */}
                        <div className="space-y-4">
                            <h3 className="font-display text-2xl uppercase mb-4 text-act-black">What We Build</h3>

                            {[
                                { icon: Heart, title: "Peer Support", desc: "IVOR AI assistant and community networks for 24/7 connection" },
                                { icon: Calendar, title: "Events & Culture", desc: "Gatherings that create the conditions for joy and belonging" },
                                { icon: Mic, title: "The Relay", desc: "Podcast amplifying Black Queer voices and policy dialogue" },
                                { icon: FileText, title: "Research & Policy", desc: "Evidence base for systemic change, not just service delivery" }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 p-4 border-2 border-stone-200 hover:border-act-pink hover:bg-stone-50 transition-all group">
                                    <div className="w-12 h-12 bg-act-yellow flex items-center justify-center border-2 border-act-black group-hover:bg-act-pink transition-colors">
                                        <item.icon size={20} className="text-act-black" />
                                    </div>
                                    <div>
                                        <h4 className="font-display text-lg uppercase text-act-black">{item.title}</h4>
                                        <p className="font-mono text-sm text-stone-600">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Full Proposal Link Box */}
                    <div className="bg-act-blue text-white p-8 border-2 border-act-black shadow-[8px_8px_0px_0px_#000] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <div className="font-mono text-sm text-act-yellow uppercase mb-2 font-bold">/// Full Research Proposal</div>
                                <h3 className="font-display text-3xl uppercase leading-tight mb-2">
                                    Read the Complete Strategy
                                </h3>
                                <p className="font-mono text-sm text-white/80">
                                    Research briefing, outcomes paper, policy recommendations, cost model, and user journeys.
                                </p>
                            </div>
                            <a
                                href="/mental-health.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-8 py-4 bg-white text-act-blue font-display text-xl uppercase hover:bg-act-yellow hover:text-act-black transition-colors border-2 border-white whitespace-nowrap"
                            >
                                <ExternalLink size={20} />
                                View Proposal
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        {/* Resources — the briefings. Fixes the previously dead #resources nav anchor. */}
        <section id="resources" className="py-24 bg-act-paper border-b-2 border-act-black" aria-labelledby="section-resources">
            <div className="container mx-auto px-6">

                <div className="mb-12 max-w-3xl">
                    <div className="font-mono text-sm text-act-pink uppercase mb-3 font-bold">/// Resources</div>
                    <h2 id="section-resources" className="font-display text-5xl md:text-7xl text-act-black uppercase leading-none mb-6">
                        Three pages.<br /><span className="text-act-pink">Then the working.</span>
                    </h2>
                    <p className="font-mono text-stone-600 text-lg">
                        What the problem is, what solutions look like, and what different parts of the system can do about it. Most of what we ask for costs nothing.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            file: 'critical-frequency-briefing.pdf',
                            label: 'Start here',
                            title: 'What Each of Us Can Do',
                            desc: 'Recommendations for public health, primary care practitioners, the community and voluntary sector, and Black queer men ourselves.',
                        },
                        {
                            file: 'critical-frequency-briefing-mental-health.pdf',
                            label: 'For commissioners',
                            title: 'The Mental Health Case',
                            desc: 'The same argument made to a single commissioner, with a three-rung ask that begins at nothing.',
                        },
                        {
                            file: 'critical-frequency-briefing-four-conditions.pdf',
                            label: 'Broadened scope',
                            title: 'Four Conditions, One Population',
                            desc: 'HIV, prostate cancer and cardiovascular disease. Why counting once serves all four, and why the next three cost a fraction of the first.',
                        },
                    ].map((b) => (
                        <a
                            key={b.file}
                            href={`/${b.file}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white border-2 border-act-black shadow-[8px_8px_0px_0px_#000] p-6 flex flex-col hover:shadow-[4px_4px_0px_0px_#FF007F] hover:-translate-y-1 transition-all focus:outline-none focus:ring-2 focus:ring-act-pink"
                        >
                            <div className="font-mono text-xs uppercase font-bold text-act-blue mb-3">{b.label}</div>
                            <h3 className="font-display text-2xl uppercase leading-none text-act-black mb-3">{b.title}</h3>
                            <p className="font-mono text-sm text-stone-600 leading-relaxed flex-grow">{b.desc}</p>
                            <div className="flex items-center gap-2 mt-6 pt-4 border-t-2 border-act-black font-display text-lg uppercase text-act-black group-hover:text-act-pink transition-colors">
                                <FileText size={18} />
                                PDF &middot; 3 pages
                            </div>
                        </a>
                    ))}
                </div>

            </div>
        </section>


        {/* Manifesto / Footer - UPDATED "THE WAY FORWARD" */}
        <section className="py-24 bg-act-black text-white relative border-b-4 border-act-pink" aria-label="Manifesto and Footer">
             {/* Flashing Urgent Background Element */}
             <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-900 skew-x-12 opacity-50 z-0 pointer-events-none" aria-hidden="true"></div>

             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
                <div className="md:col-span-5 relative min-h-[400px] border-2 border-white overflow-hidden bg-stone-900 hidden md:block" aria-hidden="true">
                     <CommunityHubScene />
                     <div className="absolute top-4 left-4 bg-act-pink text-black px-2 py-1 font-mono text-sm font-bold animate-pulse border border-black">
                         /// FREQUENCY: LOCKED
                     </div>
                     <div className="absolute bottom-4 right-4 bg-black px-2 py-1 font-mono text-sm border border-white text-right">
                         FIG 5.0: THE HORIZON
                     </div>
                </div>

                <div className="md:col-span-7 flex flex-col justify-center">
                    <h2 className="font-display text-6xl md:text-8xl mb-6 text-white uppercase leading-[0.8]">
                        The Way<br/><span className="text-act-yellow">Forward.</span>
                    </h2>

                    <div className="space-y-6 text-lg font-mono text-stone-300 mb-8 border-l-4 border-act-pink pl-6">
                        <p className="text-white font-bold text-2xl">
                             From Analogue to Digital. From Sickness to Prevention.
                        </p>
                        <p>
                             We invite all stakeholders to find out together. This is a shared exploration of how the margins can reshape the centre.
                        </p>
                        <p className="text-act-yellow font-bold">
                             Led by those for whom survival is not a strategy paper.
                        </p>
                    </div>

                    {/* CONTACT FORM */}
                    <div id="contact" className="mt-8 bg-white text-black p-6 border-2 border-act-pink shadow-[8px_8px_0px_0px_#FF007F]">
                        <p className="font-mono text-sm text-act-pink mb-4 uppercase font-bold tracking-widest flex items-center gap-2">
                             <MessageSquare size={14}/> Stay In Touch / Join The Movement
                        </p>

                        {formStatus === 'success' ? (
                          <div className="text-center py-8">
                            <CheckCircle size={48} className="mx-auto text-green-600 mb-4" />
                            <p className="font-display text-2xl uppercase mb-2">Transmission Received</p>
                            <p className="font-mono text-sm text-stone-600">Welcome to the Critical Frequency network.</p>
                            <button
                              onClick={() => setFormStatus('idle')}
                              className="mt-4 px-6 py-2 bg-act-black text-white font-mono text-sm uppercase hover:bg-act-pink transition-colors"
                            >
                              Send Another
                            </button>
                          </div>
                        ) : (
                          <form onSubmit={handleFormSubmit} className="space-y-4">
                            {formStatus === 'error' && (
                              <div className="flex items-center gap-2 p-3 bg-red-50 border-2 border-red-500 text-red-700 font-mono text-sm">
                                <AlertCircle size={16} />
                                {formError || 'Failed to submit. Please try again.'}
                              </div>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="name" className="sr-only">Name</label>
                                    <div className="flex items-center border-2 border-black bg-stone-100 px-2 focus-within:bg-white focus-within:ring-2 focus-within:ring-act-pink">
                                        <User size={16} className="text-stone-400" />
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="NAME"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            disabled={formStatus === 'submitting'}
                                            className="w-full p-2 bg-transparent outline-none font-mono text-sm uppercase disabled:opacity-50"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="email" className="sr-only">Email</label>
                                    <div className="flex items-center border-2 border-black bg-stone-100 px-2 focus-within:bg-white focus-within:ring-2 focus-within:ring-act-pink">
                                        <Mail size={16} className="text-stone-400" />
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="EMAIL"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            disabled={formStatus === 'submitting'}
                                            className="w-full p-2 bg-transparent outline-none font-mono text-sm uppercase disabled:opacity-50"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="org" className="sr-only">Organization</label>
                                <div className="flex items-center border-2 border-black bg-stone-100 px-2 focus-within:bg-white focus-within:ring-2 focus-within:ring-act-pink">
                                    <Building size={16} className="text-stone-400" />
                                    <input
                                        id="org"
                                        name="organization"
                                        type="text"
                                        placeholder="ORGANIZATION / ROLE"
                                        value={formData.org}
                                        onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                                        disabled={formStatus === 'submitting'}
                                        className="w-full p-2 bg-transparent outline-none font-mono text-sm uppercase disabled:opacity-50"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="message" className="sr-only">Feedback/Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    placeholder="COMMENTS / FEEDBACK / PROPOSALS..."
                                    rows={3}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    disabled={formStatus === 'submitting'}
                                    className="w-full p-2 border-2 border-black bg-stone-100 focus:bg-white outline-none focus:ring-2 focus:ring-act-pink font-mono text-sm disabled:opacity-50"
                                ></textarea>
                            </div>
                            <button
                              type="submit"
                              disabled={formStatus === 'submitting'}
                              className="w-full py-3 bg-black text-white font-display text-xl uppercase hover:bg-act-pink hover:text-black transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {formStatus === 'submitting' ? (
                                  <>
                                    <Loader2 size={20} className="animate-spin" /> TRANSMITTING...
                                  </>
                                ) : (
                                  <>
                                    <Send size={20} /> SEND TRANSMISSION
                                  </>
                                )}
                            </button>
                            <p className="text-xs font-mono text-center text-stone-600">
                                Your data is stored securely on BLKOUT-owned infrastructure. We will never share your information with third parties. You can request deletion at any time by emailing rob@blkoutuk.com.
                            </p>
                          </form>
                        )}
                    </div>
                </div>
             </div>
        </section>

      </main>

      {/* Cross-site navigation */}
      <div className="bg-stone-900 border-t border-stone-800 py-6">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div>
            <div className="font-mono text-sm text-stone-500 uppercase tracking-wider mb-1">You are viewing</div>
            <div className="font-display text-lg text-white">Critical Frequency <span className="text-act-pink">— The Creative Argument</span></div>
          </div>
          <div className="flex gap-4">
            <a href="/mental-health.html" className="px-4 py-2 border border-stone-700 text-stone-400 hover:text-white hover:border-act-pink transition-colors font-mono text-sm uppercase">
              Evidence Base →
            </a>
            <a href="https://blkoutuk.com" className="px-4 py-2 border border-stone-700 text-stone-400 hover:text-white hover:border-act-pink transition-colors font-mono text-sm uppercase">
              BLKOUT Home →
            </a>
          </div>
        </div>
      </div>

      <section aria-label="Critical Frequency links" className="bg-act-paper text-act-black py-8 border-t-4 border-act-black">
        <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-6 font-mono text-sm font-bold uppercase">
                        <a href="#relay" onClick={scrollToSection('relay')} className="hover:text-act-pink focus:text-act-pink focus:outline-none underline decoration-2 underline-offset-4">THE RELAY</a>
                        <a href="https://ivor.blkoutuk.cloud" target="_blank" rel="noopener noreferrer" className="hover:text-act-pink focus:text-act-pink focus:outline-none underline decoration-2 underline-offset-4">SUPPORT - #ASKIVOR</a>
                        <a href="https://blkoutuk.com/donate" target="_blank" rel="noopener noreferrer" className="hover:text-act-pink focus:text-act-pink focus:outline-none underline decoration-2 underline-offset-4 flex items-center gap-1"><Gift size={14} /> DONATE</a>
                        <a href="https://docs.google.com/document/d/1W-AEJX0XA0oCtIlu-POCpl3BXCio22KnARNd2TG98eM/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:text-act-pink focus:text-act-pink focus:outline-none underline decoration-2 underline-offset-4">PROJECT OUTLINE</a>
                    </div>
                    <nav aria-label="Critical Frequency briefings" className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm uppercase">
                        <span className="font-bold">BRIEFINGS:</span>
                        {[
                            ['/research-briefing.html', 'Research briefing'],
                            ['/research-briefing-prose.html', 'The evidence (essay)'],
                            ['/outcomes-paper.html', 'Outcomes paper'],
                            ['/policy-briefing.html', 'Policy briefing'],
                            ['/cost-model.html', 'Cost model'],
                            ['/user-journeys.html', 'User journeys'],
                            ['/who-are-uk-black-queer-men.html', "Who are the UK's Black queer men?"],
                            ['/podcast-pilot.html', 'Podcast pilot'],
                        ].map(([href, label]) => (
                            <a key={href} href={href} className="hover:text-act-pink focus:text-act-pink focus:outline-none underline decoration-2 underline-offset-4">{label}</a>
                        ))}
                    </nav>
        </div>
      </section>
    </div>
  );
};

export default App;
