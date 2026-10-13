import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  FileCheck,
  Clock,
  ShieldCheck,
  Phone,
  ArrowRight,
  Home,
  MessageSquare,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/company";
import OurGroupBrands from "@/components/OurGroupBrands";

export const metadata: Metadata = {
  title: "Thank You — Enquiry Received",
  description:
    "Thank you for contacting Vector Food Equipments. Our commercial kitchen engineering team has received your project details and will connect with you shortly.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <div className="bg-white">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Commercial Project Desk</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Thank You for Your Enquiry
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal">
            Your commercial kitchen requirements have been recorded and assigned to our technical engineering team.
          </p>
        </div>
      </section>

      {/* 2. Main Confirmation Content */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Callout Box */}
          <div className="bg-gradient-to-br from-emerald-50/50 via-white to-slate-50 border border-emerald-200/80 rounded-3xl p-8 sm:p-12 text-center shadow-xs">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xs ring-8 ring-emerald-50">
              <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              We&apos;ve Received Your Equipment & Project Request
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              A Vector Food Equipments commercial kitchen specialist is reviewing your facility requirements. We will coordinate with your team to deliver layout guidance, MEP utility specs, and an itemized BOQ estimate.
            </p>

            {/* Quick Status Cards */}
            <div className="mt-8 pt-8 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex items-start gap-3">
                <FileCheck className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Status</span>
                  <span className="text-sm font-bold text-slate-900">Enquiry Confirmed</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex items-start gap-3">
                <Clock className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Response Window</span>
                  <span className="text-sm font-bold text-slate-900">Within 1 Business Day</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Assurance</span>
                  <span className="text-sm font-bold text-slate-900">Maxwell Group Quality</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. What Happens Next Roadmap */}
          <div className="mt-14 space-y-6">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">Next Steps</span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                What Happens Next?
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-red-600 text-white font-extrabold text-sm flex items-center justify-center">
                  1
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Engineering Assessment
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We review your menu flow, seating capacity, kitchen footprint, and MEP utility requirements (Gas, Electricity, Exhaust).
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-red-600 text-white font-extrabold text-sm flex items-center justify-center">
                  2
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Consultation Call / WhatsApp
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Our commercial project engineer contacts you to confirm appliance ratings, custom SS fabrication sizing, and delivery schedules.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-red-600 text-white font-extrabold text-sm flex items-center justify-center">
                  3
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Detailed BOQ & Layout Quote
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Receive an itemized Bill of Quantities with transparent commercial pricing, technical equipment datasheets, and execution milestones.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Urgent Assistance Bar */}
          <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="text-lg font-bold text-slate-900">
                Need Immediate Assistance?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                For active kitchen fit-outs, emergency breakdowns, or tender BOQ deadlines, connect directly with our Chennai project desk.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-900 hover:bg-slate-800 text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-red-500" />
                <span>Call {SITE_CONFIG.contact.phone}</span>
              </a>

              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#25D366] hover:bg-[#20ba59] text-white transition-colors shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 5. Navigation CTAs */}
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-red-600 hover:bg-red-700 text-white transition-colors shadow-xs"
            >
              <span>Explore Equipment Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Group Brands Synergy */}
      <OurGroupBrands />
    </div>
  );
}
