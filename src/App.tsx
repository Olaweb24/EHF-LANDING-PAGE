import { motion } from "motion/react";
import { BookOpen, CheckCircle, Users, ShieldCheck, MessageCircle, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { cn } from "./lib/utils";

// --- Types & Schemas ---

const leadSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  whatsapp: z.string().min(10, "Please enter a valid WhatsApp number"),
});

type LeadFormValues = z.infer<typeof leadSchema>;

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
      <div className="flex flex-col items-center gap-1">
        <img 
          src="https://lh3.googleusercontent.com/d/1lI8q5LQqq-3nMfQS5PMhq1gnkKOIgyxp" 
          alt="EnglishPro Logo" 
          className="h-24 w-auto drop-shadow-xl"
          referrerPolicy="no-referrer"
        />
        <span className="text-[10px] font-bold text-[#002147] tracking-widest uppercase">
          Educrest Humanitarian Foundation
        </span>
      </div>
      <a 
        href="https://docs.google.com/forms/d/e/1FAIpQLSeNctVfYI_VR6lgjBUGZtoV_cFadGMCqaQBtaZ1-NFu9J1zCg/viewform?usp=header" 
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:block bg-[#002147] text-white px-6 py-2 rounded-full font-medium hover:bg-[#003366] transition-colors"
      >
        Free Download
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C5A059]/10 text-[#C5A059] font-semibold text-sm mb-6 uppercase tracking-wider">
            Free Educational eBook
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-[#002147] leading-tight mb-6">
            Write English <br />
            <span className="text-[#C5A059]">Like a Pro</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
            Learn to write clearly, avoid mistakes, and succeed in English effortlessly. 
            The ultimate guide for students and professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSeNctVfYI_VR6lgjBUGZtoV_cFadGMCqaQBtaZ1-NFu9J1zCg/viewform?usp=header" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#002147] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#003366] transition-all transform hover:scale-105 shadow-xl shadow-[#002147]/20 text-center"
            >
              Download Free eBook
            </a>
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="User" 
                    className="w-10 h-10 rounded-full border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500 font-medium">Joined by 2,500+ learners</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 bg-[#002147] rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="aspect-[3/4] bg-white rounded-lg flex flex-col items-center justify-center p-8 text-center border-8 border-[#C5A059]">
              <BookOpen className="w-20 h-20 text-[#002147] mb-6" />
              <h2 className="text-3xl font-black text-[#002147] mb-4">WRITE ENGLISH LIKE A PRO</h2>
              <div className="w-16 h-1 bg-[#C5A059] mb-4"></div>
              <p className="text-gray-500 italic">Master the art of clear communication</p>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C5A059]/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#002147]/10 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Description = () => (
  <section className="py-20 bg-white">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-3xl font-bold text-[#002147] mb-8">Why This Guide?</h2>
      <p className="text-xl text-gray-600 leading-relaxed italic">
        "Write English Like a Pro is a practical guide that helps you improve your grammar, 
        write clearly, avoid common mistakes, and communicate with confidence. 
        It is simple, easy to follow, and perfect for students and everyday learners."
      </p>
    </div>
  </section>
);

const Benefits = () => {
  const benefits = [
    "Improve your grammar instantly",
    "Write clear and correct sentences",
    "Avoid common English mistakes",
    "Boost your confidence in writing",
    "Perform better in exams (UTME, WASSCE, NECO, NABTEB)"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#002147] mb-4">What You'll Achieve</h2>
          <p className="text-gray-500">Transform your writing skills with these key benefits</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4"
            >
              <div className="bg-[#C5A059]/10 p-2 rounded-lg">
                <CheckCircle className="w-6 h-6 text-[#C5A059]" />
              </div>
              <p className="text-lg font-medium text-gray-800">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TargetAudience = () => {
  const audiences = [
    { title: "Students", icon: <Users className="w-8 h-8" /> },
    { title: "Exam Candidates", icon: <BookOpen className="w-8 h-8" /> },
    { title: "Learners", icon: <Users className="w-8 h-8" /> },
    { title: "Professionals", icon: <ShieldCheck className="w-8 h-8" /> }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#002147] mb-4">Who This Is For</h2>
          <p className="text-gray-500">Perfect for anyone looking to master English communication</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((audience, index) => (
            <div key={index} className="text-center p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#C5A059] transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#002147] text-white mb-4">
                {audience.icon}
              </div>
              <h3 className="text-xl font-bold text-[#002147]">{audience.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#C5A059] text-white py-3 px-6 rounded-full inline-flex items-center gap-4 font-bold shadow-lg">
      <Clock className="w-5 h-5" />
      <span>Limited Free Access:</span>
      <div className="flex gap-2 font-mono">
        <span>{String(timeLeft.h).padStart(2, '0')}h</span>
        <span>:</span>
        <span>{String(timeLeft.m).padStart(2, '0')}m</span>
        <span>:</span>
        <span>{String(timeLeft.s).padStart(2, '0')}s</span>
      </div>
    </div>
  );
};

const LeadForm = () => {
  // The provided Google Form URL
  const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeNctVfYI_VR6lgjBUGZtoV_cFadGMCqaQBtaZ1-NFu9J1zCg/viewform?usp=header";

  return (
    <section id="download-section" className="py-24 bg-[#002147] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#C5A059] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Get Your Free Copy <br />
              <span className="text-[#C5A059]">Instantly</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of learners who have already transformed their writing. 
              Click the button below to fill out our quick form and receive your eBook via email.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
                <span>Your details are safe and will not be shared</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
                <span>Instant access after submission</span>
              </div>
            </div>
            <div className="mt-10">
              <Countdown />
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 sm:p-12 rounded-3xl shadow-2xl text-center"
          >
            <div className="w-20 h-20 bg-[#C5A059]/10 text-[#C5A059] rounded-full flex items-center justify-center mx-auto mb-8">
              <BookOpen className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-bold text-[#002147] mb-4">Ready to Download?</h3>
            <p className="text-gray-600 mb-10 text-lg">
              We use Google Forms to securely capture your details and send you the eBook automatically.
            </p>
            
            <a 
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full bg-[#C5A059] text-white py-5 rounded-xl font-black text-xl hover:bg-[#B08D4A] transition-all transform active:scale-95 shadow-lg shadow-[#C5A059]/20 items-center justify-center gap-3"
            >
              Open Download Form
              <MessageCircle className="w-6 h-6" />
            </a>
            
            <p className="mt-6 text-sm text-gray-400">
              The form will open in a new tab. After submitting, check your email for the download link!
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Trust = () => (
  <section className="py-12 bg-white border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 sm:gap-16 opacity-50 grayscale">
      <div className="flex items-center gap-2 font-bold text-xl">UTME</div>
      <div className="flex items-center gap-2 font-bold text-xl">WASSCE</div>
      <div className="flex items-center gap-2 font-bold text-xl">NECO</div>
      <div className="flex items-center gap-2 font-bold text-xl">NABTEB</div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 bg-white text-center">
    <div className="max-w-4xl mx-auto px-4">
      <h2 className="text-4xl sm:text-5xl font-extrabold text-[#002147] mb-8">
        Start writing better English today!
      </h2>
      <a 
        href="https://docs.google.com/forms/d/e/1FAIpQLSeNctVfYI_VR6lgjBUGZtoV_cFadGMCqaQBtaZ1-NFu9J1zCg/viewform?usp=header" 
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-[#C5A059] text-white px-10 py-5 rounded-2xl font-black text-2xl hover:bg-[#B08D4A] transition-all transform hover:scale-105 shadow-xl shadow-[#C5A059]/30"
      >
        Get Your Free Copy Now
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-50 py-12 border-t border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <img 
            src="https://lh3.googleusercontent.com/d/1lI8q5LQqq-3nMfQS5PMhq1gnkKOIgyxp" 
            alt="EnglishPro Logo" 
            className="h-20 w-auto drop-shadow-md"
            referrerPolicy="no-referrer"
          />
          <span className="text-[10px] font-bold text-[#002147] tracking-widest uppercase">
            Educrest Humanitarian Foundation
          </span>
        </div>
        <div className="flex gap-8 text-sm text-gray-500 font-medium">
          <a href="#" className="hover:text-[#002147]">Privacy Policy</a>
          <a href="#" className="hover:text-[#002147]">Terms of Service</a>
          <a href="#" className="hover:text-[#002147]">Contact Us</a>
        </div>
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Educrest Humanitarian Foundation (EHF). All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

const WhatsAppButton = () => (
  <a 
    href="https://wa.me/yournumber" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center"
  >
    <MessageCircle className="w-8 h-8" />
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#C5A059] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Description />
        <Benefits />
        <TargetAudience />
        <LeadForm />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
