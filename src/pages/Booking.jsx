
import { motion } from "motion/react";
import { CalendarCheck, ExternalLink } from "lucide-react";
import { useEffect } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Booking() {
  useEffect(() => {
    document.title = "Book Your Slot | Maverick IT Support";
  }, []);

  const googleFormUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSczLptlUsmqBns7E-geODT9i3EEQDYXlr14Dmuk3R_mECamvA/viewform?embedded=true";

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <Navbar />


      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-40"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260419_065931_e3ca7b53-d32e-4ad5-81de-dc9d6fcfda6d.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-black/20" />


      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-40 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
      </div>

      {/* Booking Header */}
      <section className="relative z-10 px-6 pb-10 pt-36">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
            <CalendarCheck size={16} />
            Book Your Slot
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl font-black tracking-tight sm:text-6xl"
          >
            Book Your
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Session.
            </span>
          </motion.h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Ready to get started with Maverick IT Support?
            Fill out the booking form below and submit your request.
          </p>
        </div>
      </section>

      {/* Google Booking Form */}
      <section className="relative z-10 px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-cyan-400/20 bg-white p-2 shadow-[0_0_50px_rgba(34,211,238,0.08)]">

          <iframe
            src={googleFormUrl}
            title="Maverick IT Support Booking Form"
            width="100%"
            height="1900"
            loading="lazy"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            className="w-full rounded-2xl"
          >
            Loading booking form...
          </iframe>

        </div>

        <div className="mt-6 text-center">
          <a
            href="https://forms.gle/JJ7G3G44zUfnipvT6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-cyan-300 transition hover:text-cyan-200"
          >
            Open Form in New Tab
            <ExternalLink size={15} />
          </a>
        </div>
      </section>
      <div className="relative z-10">
      <Footer />
    </div>
    </div>

  );
}

export default Booking;
