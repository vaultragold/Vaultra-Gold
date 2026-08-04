import { useEffect, useState, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/vaultra-logo.png";
import heroImg from "@/assets/hero-digital-gold-xxxx.jpg";
import { toast } from "sonner";
import { X, Volume2, VolumeX } from "lucide-react";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vaultra — White-Label Digital Gold Apps for Jewellers" },
      {
        name: "description",
        content:
          "Vaultra lets jewellers launch their own branded digital gold app. Customers save from ₹500, accumulate grams, and redeem for real gold in store. Live in 14 days, 24×7 support.",
      },
      { property: "og:title", content: "Vaultra — The Modern Vault for Timeless Gold" },
      {
        property: "og:description",
        content:
          "Your own branded digital gold app. Customers buy from ₹500 and redeem grams for jewellery at your counter.",
      },
    ],
  }),
  component: Index,
});

const steps = [
  {
    n: "01",
    t: "Your brand, your app",
    d: "We publish an app under your jewellery house's name, logo and colours on the App Store and Play Store. Vaultra stays invisible.",
  },
  {
    n: "02",
    t: "Customers save from ₹500",
    d: "Your customers buy 24K 999.9 fine gold at live rates — from ₹500 a time, or on a monthly auto-save plan.",
  },
  {
    n: "03",
    t: "Grams accumulate, insured",
    d: "Every purchase is stored to the milligram in an audited, fully insured vault, visible in the customer's wallet.",
  },
  {
    n: "04",
    t: "They redeem at your counter",
    d: "Once enough grams are saved, the customer walks into your showroom and converts them into coins, bars or jewellery.",
  },
];

const features = [
  {
    t: "Live rate engine",
    d: "Bullion-grade pricing refreshed every few seconds, with your own margin configurable per gram.",
  },
  {
    t: "24 × 7 support",
    d: "A dedicated desk for you and a customer helpline for your buyers — every day of the year, in English and Hindi.",
  },
  {
    t: "Live in 14 days",
    d: "From brand kit to store listing. We handle build, compliance review and submission.",
  },
  {
    t: "Jeweller dashboard",
    d: "Track buyers, grams under custody, redemption requests and payouts from one console.",
  },
  {
    t: "Gifting & schemes",
    d: "Digital gold gifting, festive campaigns and modern replacements for traditional chit schemes.",
  },
  {
    t: "KYC & compliance",
    d: "Aadhaar-based KYC, AML checks, GST-ready invoicing and complete audit trails built in.",
  },
];

const stats = [
  { k: "₹500", v: "Minimum purchase" },
  { k: "999.9", v: "Fine gold purity" },
  { k: "14 days", v: "To go live" },
  { k: "24 × 7", v: "Support desk" },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="Vaultra — the modern vault for timeless gold"
      loading="eager"
      decoding="sync"
      className={`select-none object-contain [image-rendering:high-quality] ${className}`}
    />
  );
}

const BASE_RATE = 7412;

function PhoneMockup() {
  const [rate, setRate] = useState(BASE_RATE);
  const [changePct, setChangePct] = useState(0.42);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const next = BASE_RATE + Math.round((Math.random() - 0.5) * 24);
      setRate(next);
      setChangePct(Number((((next - BASE_RATE) / BASE_RATE) * 100 + 0.42).toFixed(2)));
      setUpdatedAt(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
    };
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  const up = changePct >= 0;

  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <div className="absolute -inset-4 rounded-[2.6rem] border border-gold/30" aria-hidden="true" />
      <div className="relative rounded-[2.2rem] border border-gold/40 bg-ivory p-3 shadow-[var(--shadow-vault)]">
        <div className="overflow-hidden rounded-[1.7rem] bg-parchment">
          <div className="flex items-center justify-between bg-emerald px-5 pt-3 pb-2 text-[9px] text-champagne/70">
            <span>9:41</span>
            <span className="tracked" />
          </div>

          <div className="bg-emerald px-5 pb-7">
            <p className="font-display text-xl leading-tight text-ivory">Your Showroom</p>
            <p className="mt-1 text-[9px] tracked text-champagne/70">Digital Gold · 24K 999.9</p>

            <div className="mt-5 rounded-sm border border-gold/40 bg-forest/40 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[9px] tracked text-champagne/70">Live MCX gold rate</p>
                <span className="flex items-center gap-1 text-[8px] tracked text-champagne">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> LIVE
                </span>
              </div>
              <p className="mt-1 font-display text-3xl text-gold-foil">
                ₹{rate.toLocaleString("en-IN")}
              </p>
              <div className="mt-1 flex items-center justify-between text-[10px]">
                <span className="text-champagne/70">per gram · MCX spot</span>
                <span className="text-champagne">
                  {up ? "▲" : "▼"} {Math.abs(changePct).toFixed(2)}%
                </span>
              </div>
              <p className="mt-2 text-[8px] tracked text-champagne/60">
                {updatedAt ? `Updated ${updatedAt} IST · refreshes every 5s` : "Fetching live rate…"}
              </p>
            </div>


            <div className="mt-4 flex items-end justify-between rounded-sm bg-forest/30 px-4 py-3">
              <div>
                <p className="text-[9px] tracked text-champagne/70">Your gold wallet</p>
                <p className="mt-1 font-display text-2xl text-ivory">4.286 g</p>
              </div>
              <p className="text-[10px] text-champagne/70">≈ ₹31,767</p>
            </div>
          </div>

          <div className="px-5 py-5">
            <div className="h-1 w-full rounded-full bg-champagne">
              <div className="h-1 w-[62%] rounded-full bg-gold" />
            </div>
            <p className="mt-2 text-[9px] text-muted-foreground">
              1.714 g more to redeem a 6 g coin in store
            </p>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                className="w-full rounded-sm bg-primary py-3 text-[10px] tracked text-primary-foreground"
              >
                Buy gold · from ₹500
              </button>
              <button
                type="button"
                className="w-full rounded-sm border border-gold bg-card py-3 text-[10px] tracked text-emerald"
              >
                Start a gold SIP
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              {["Gift gold", "Redeem", "History"].map((a) => (
                <div key={a} className="rounded-sm bg-champagne/50 py-2.5 text-[9px] text-emerald">
                  {a}
                </div>
              ))}
            </div>

            <div className="hairline mt-5" />
            <p className="mt-3 text-[9px] leading-relaxed text-muted-foreground">
              Stored in an insured vault · Redeem at your showroom
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


function Index() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [showroom, setShowroom] = useState("");
  const [city, setCity] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideoPopup, setShowVideoPopup] = useState(true);
  const [canClickOutsideToClose, setCanClickOutsideToClose] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(true);

  useEffect(() => {
    if (!showVideoPopup) return;

    // 6-second timer to enable click outside to close
    const closeTimer = setTimeout(() => {
      setCanClickOutsideToClose(true);
    }, 6000);

    // Global interaction listener to unmute on first click/touch anywhere
    const handleGlobalInteraction = () => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        setIsMuted(false);
      }
      cleanupListeners();
    };

    const cleanupListeners = () => {
      document.removeEventListener("click", handleGlobalInteraction);
      document.removeEventListener("touchstart", handleGlobalInteraction);
    };

    document.addEventListener("click", handleGlobalInteraction);
    document.addEventListener("touchstart", handleGlobalInteraction);

    // Autoplay handling
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          // Attempt to play with sound
          videoRef.current.muted = false;
          setIsMuted(false);
          await videoRef.current.play();
          cleanupListeners();
        } catch (error) {
          console.log("Autoplay with sound blocked, playing muted: ", error);
          // If blocked, fallback to muted autoplay
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            try {
              await videoRef.current.play();
            } catch (muteError) {
              console.error("Muted autoplay failed: ", muteError);
            }
          }
        }
      }
    };

    // Delay play slightly to allow DOM binding
    const playTimer = setTimeout(playVideo, 100);

    return () => {
      clearTimeout(closeTimer);
      clearTimeout(playTimer);
      cleanupListeners();
    };
  }, [showVideoPopup]);

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !videoRef.current.muted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && canClickOutsideToClose) {
      handleClosePopup();
    }
  };

  const handleClosePopup = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setShowVideoPopup(false);
  };



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL || "https://script.google.com/macros/s/AKfycbxEZv5z-dS7Vcc--oCznDt6vwnwNizkc5P0uSYZdnly7Pu0Be6WqO7mQUqfFD6iYILamg/exec";
    if (!sheetUrl) {
      toast.error("Google Sheet webhook URL is not configured. Please add VITE_GOOGLE_SHEET_URL to your environment.");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Submitting inquiry...");

    try {
      // Apps Script web app endpoint requires text/plain body to avoid preflight CORS check
      await fetch(sheetUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain"
        },
        body: JSON.stringify({
          name,
          number,
          showroom,
          city
        })
      });

      toast.success("Inquiry submitted successfully! We will contact you soon.", { id: toastId });
      setName("");
      setNumber("");
      setShowroom("");
      setCity("");
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      toast.error("Failed to submit inquiry. Please try again.", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {showVideoPopup && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-all duration-300"
          onClick={handleBackdropClick}
        >
          <div className="relative flex flex-col items-center">
            {/* Mobile Format Frame (Phone Mockup) */}
            <div className="relative w-[280px] sm:w-[320px] aspect-[9/16] bg-black rounded-[36px] border-[6px] sm:border-[8px] border-neutral-800 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-center items-center">
              {/* Home Indicator / Notch styling for realism */}
              <div className="absolute top-3 z-10 w-28 h-4 bg-neutral-900 rounded-full flex justify-center items-center">
                <div className="w-12 h-1 bg-neutral-800 rounded-full" />
              </div>

              <video
                ref={videoRef}
                src="/vaultra-video.mp4"
                playsInline
                autoPlay
                preload="auto"
                onPlaying={() => setIsVideoLoading(false)}
                onWaiting={() => setIsVideoLoading(true)}
                className="w-full h-full object-cover"
              />

              {/* Gold Loading Spinner Overlay */}
              {isVideoLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/90">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-gold/30 border-t-gold" />
                  <p className="mt-3 text-[10px] tracking-widest text-gold animate-pulse">LOADING VIDEO</p>
                </div>
              )}



              {/* Controls inside video (Mute toggle, close) */}
              <div className="absolute top-5 right-5 z-20 flex gap-2">
                <button
                  onClick={toggleMute}
                  className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  onClick={handleClosePopup}
                  className="p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                  aria-label="Close video"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Bottom Home bar mockup */}
              <div className="absolute bottom-2 z-10 w-24 h-1 bg-neutral-700 rounded-full" />
            </div>

            {/* Helper message below phone */}
            <p className="mt-4 text-xs text-white/60 tracking-wider transition-opacity duration-300">
              {canClickOutsideToClose ? "Click outside to skip" : "Closing enabled in 6s..."}
            </p>
          </div>
        </div>
      )}

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo className="h-28 w-auto md:h-40" />
          <div className="hidden items-center gap-10 text-xs tracked text-bronze md:flex">
            <a href="#how" className="transition-colors hover:text-emerald">
              How it works
            </a>
            <a href="#platform" className="transition-colors hover:text-emerald">
              Platform
            </a>
            <a href="#pricing" className="transition-colors hover:text-emerald">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-emerald">
              FAQ
            </a>
          </div>
          <a
            href="#demo"
            className="rounded-sm bg-primary px-5 py-2.5 text-[11px] tracked text-primary-foreground transition-colors hover:bg-forest"
          >
            Inquiry Now
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="text-[11px] tracked text-gold">For jewellery houses · India</p>
          <h1 className="mt-6 text-5xl leading-[1.05] text-emerald md:text-7xl">
            Your Showroom
            <br />
            Your Customers
            <br />
            Your <span className="text-gold-foil">Digital Gold App</span>.
          </h1>
          <p className="mt-5 font-display text-lg italic tracking-wide text-gold md:text-xl">
            The Modern Vault For Timeless Gold
          </p>
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Vaultra gives every jeweller their own digital gold app — under their own name. Your
            customers begin saving from ₹500, watch their grams grow, and return to your counter to
            take it home as jewellery.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#demo"
              className="rounded-sm bg-primary px-7 py-3.5 text-[11px] tracked text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-forest"
            >
              Launch your app
            </a>
            <a
              href="#how"
              className="rounded-sm border border-gold/50 px-7 py-3.5 text-[11px] tracked text-emerald transition-colors hover:bg-champagne/40"
            >
              See how it works
            </a>
          </div>
          <p className="mt-8 text-xs text-muted-foreground">
            Trusted by family jewellers Pan India.
          </p>
        </div>
        <div className="relative">
          <div className="absolute -inset-3 rounded-sm border border-gold/30" aria-hidden="true" />
          <img
            src={heroImg}
            alt="Your showroom's own digital gold app on a phone showing the live MCX 24K gold rate of ₹7,412 per gram"
            width={1280}
            height={1600}
            className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-[var(--shadow-vault)]"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-parchment">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 py-14 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.v} className="text-center">
              <p className="font-display text-4xl text-emerald">{s.k}</p>
              <p className="mt-2 text-[10px] tracked text-bronze">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-[11px] tracked text-gold">How it works</p>
        <h2 className="mt-5 max-w-xl text-4xl leading-tight text-emerald md:text-5xl">
          From a ₹500 purchase to a piece in your hands.
        </h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-border md:grid-cols-2">
          {steps.map((s) => (
            <div key={s.n} className="bg-card p-10">
              <span className="font-display text-3xl text-gold">{s.n}</span>
              <h3 className="mt-5 text-2xl text-emerald">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* App showcase */}
      <section id="platform" className="bg-emerald text-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2">
          <PhoneMockup />
          <div>
            <p className="text-[11px] tracked text-champagne">The white-label app</p>
            <h2 className="mt-5 text-4xl leading-tight text-ivory md:text-5xl">
              It carries your name. Not ours.
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-champagne/85">
              Your logo on the icon, your palette on every screen, your showroom on the redemption
              page. Customers save with the jeweller they already trust — and every gram brings them
              back through your door.
            </p>
            <ul className="mt-10 space-y-4 text-sm text-ivory/90">
              {[
                "Branded iOS & Android apps, published under your developer identity",
                "Auto-save plans that replace the old monthly gold scheme register",
                "Redemption vouchers redeemable only at your counters",
                "Push campaigns for Akshaya Tritiya, Dhanteras and wedding season",
              ].map((li) => (
                <li key={li} className="flex gap-4">
                  <span className="mt-2 h-px w-6 shrink-0 bg-gold" aria-hidden="true" />
                  {li}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-[11px] tracked text-gold">The platform</p>
        <h2 className="mt-5 max-w-xl text-4xl leading-tight text-emerald md:text-5xl">
          Everything behind the counter, handled.
        </h2>
        <div className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.t}>
              <div className="hairline" />
              <h3 className="mt-5 text-xl text-emerald">{f.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-parchment">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <blockquote className="text-3xl leading-snug text-emerald md:text-4xl">
            Your Showroom
            <br />
            Your Customers
            <br />
            Your <span className="text-gold-foil">Digital Gold App</span>.
          </blockquote>
          <p className="mt-8 text-[10px] tracked text-bronze">Vaultra · Formerly DIGI Gold white label App developer</p>
        </div>
      </section>

      {/* Partnership */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-[11px] tracked text-gold">Partnership</p>
        <h2 className="mt-5 max-w-3xl text-4xl leading-tight text-emerald md:text-5xl">
          Everything you need to launch your own branded digital gold app under your name, with your
          customers, and your counters.
        </h2>
        <ul className="mt-16 grid gap-4 text-sm text-emerald sm:grid-cols-2 lg:grid-cols-3">
          {[
            "iOS + Android apps",
            "Live rates & wallet",
            "Auto-save & gifting",
            "Multi-store redemption",
            "24 × 7 priority desk",
            "In-store redemption",
            "Email & call support",
            "Custom features & API",
            "Doorstep delivery",
            "Dedicated success manager",
            "AI video for your store",
            "Meta Ads launch in your area",
          ].map((x) => (
            <li key={x} className="flex items-start gap-3 rounded-sm border border-border bg-card p-5">
              <span className="mt-2 h-px w-4 shrink-0 bg-gold" aria-hidden="true" />
              {x}
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-border bg-parchment">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="text-4xl leading-tight text-emerald">Questions jewellers ask.</h2>
          <div className="mt-12 space-y-8">
            {[
              {
                q: "Whose brand do customers see?",
                a: "Only yours. The app name, icon, colours and store listing belong to your jewellery house. Vaultra runs quietly underneath as the technology and vaulting partner.",
              },
              {
                q: "What happens when a customer redeems?",
                a: "They raise a redemption request in the app and choose your showroom. You receive the request on your dashboard, hand over coins, bars or jewellery of equal value, and we settle the gold with you.",
              },
              {
                q: "What is the minimum a customer can buy?",
                a: "₹500. There is no upper limit, and purchases are recorded to the milligram at the live rate.",
              },
              {
                q: "How long does the launch take?",
                a: "Typically 14 days from receiving your brand assets — including build, compliance review and store submission.",
              },
            ].map((f) => (
              <div key={f.q}>
                <div className="hairline" />
                <h3 className="mt-5 text-xl text-emerald">{f.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="demo" className="mx-auto max-w-3xl px-6 py-28 text-center">
        <p className="text-[11px] tracked text-gold">Begin</p>
        <h2 className="mt-5 text-4xl leading-tight text-emerald md:text-5xl">
          Let your customers save with you, not elsewhere.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
          Send your details and we will call you back within one business day to show a live jeweller
          app, the dashboard behind it, and what your own vault would look like.
        </p>
        <form
          className="mx-auto mt-10 grid max-w-lg gap-4 text-left"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-[11px] tracked text-bronze">
                Your name
              </label>
              <input
                id="name"
                type="text"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isSubmitting}
                className="mt-1.5 w-full rounded-sm border border-input bg-card px-4 py-3.5 text-sm outline-none placeholder:text-muted-foreground focus:border-gold disabled:opacity-55"
              />
            </div>
            <div>
              <label htmlFor="number" className="block text-[11px] tracked text-bronze">
                Phone number
              </label>
              <input
                id="number"
                type="tel"
                required
                maxLength={20}
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                disabled={isSubmitting}
                className="mt-1.5 w-full rounded-sm border border-input bg-card px-4 py-3.5 text-sm outline-none placeholder:text-muted-foreground focus:border-gold disabled:opacity-55"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="showroom" className="block text-[11px] tracked text-bronze">
                Showroom name
              </label>
              <input
                id="showroom"
                type="text"
                required
                maxLength={120}
                value={showroom}
                onChange={(e) => setShowroom(e.target.value)}
                disabled={isSubmitting}
                className="mt-1.5 w-full rounded-sm border border-input bg-card px-4 py-3.5 text-sm outline-none placeholder:text-muted-foreground focus:border-gold disabled:opacity-55"
              />
            </div>
            <div>
              <label htmlFor="city" className="block text-[11px] tracked text-bronze">
                City
              </label>
              <input
                id="city"
                type="text"
                required
                maxLength={80}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                disabled={isSubmitting}
                className="mt-1.5 w-full rounded-sm border border-input bg-card px-4 py-3.5 text-sm outline-none placeholder:text-muted-foreground focus:border-gold disabled:opacity-55"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-sm bg-primary px-7 py-3.5 text-[11px] tracked text-primary-foreground transition-colors hover:bg-forest disabled:opacity-55"
          >
            {isSubmitting ? "Submitting..." : "Inquiry Now"}
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-emerald text-ivory">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3 md:items-start">
          <div className="max-w-xs">
            <p className="font-display text-2xl tracking-[0.3em] text-ivory">VAULTRA</p>
            <p className="mt-4 text-xs leading-relaxed text-champagne/80">
              The modern vault for timeless gold. White-label digital gold infrastructure for
              jewellers. Formerly DIGI Gold white label App developer · Est. 2026.
            </p>
          </div>
          <div>
            <p className="text-[10px] tracked text-gold">Address</p>
            <address className="mt-3 not-italic text-xs leading-relaxed text-champagne/80">
              <strong className="block text-ivory">VAULTRA GOLD PVT LTD</strong>
              209, The Keshavbaug Capital
              <br />
              Near ITC NARMADA HOTEL,
              <br />
              132 feet ring road, Satellite,
              <br />
              Ahmedabad - 380015
            </address>
          </div>
          <div>
            <p className="text-[10px] tracked text-gold">Contact</p>
            <p className="mt-3 text-xs leading-relaxed text-champagne/80">
              <a href="tel:+919974864441" className="text-ivory hover:text-gold">
                +91 99748 64441
              </a>
              <br />
              <a href="mailto:Info@vaultragold.com" className="hover:text-gold">
                Info@vaultragold.com
              </a>
            </p>
            <div className="mt-6 grid grid-cols-2 gap-x-12 gap-y-2 text-xs text-champagne/80">
              <a href="#how" className="hover:text-gold">
                How it works
              </a>
              <a href="#platform" className="hover:text-gold">
                Platform
              </a>
              <a href="#pricing" className="hover:text-gold">
                Pricing
              </a>
              <a href="#faq" className="hover:text-gold">
                FAQ
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-ivory/10">
          <p className="mx-auto max-w-6xl px-6 py-6 text-[10px] tracked text-champagne/60">
            © 2026 Vaultra · Gold prices are market linked · Investments carry risk
          </p>
        </div>
      </footer>
    </div>
  );
}
