'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Film,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const VIDEO_SRC = '/demo/booked-hackathon-demo.mp4'

const CHAPTERS = [
  {
    sec: 0,
    time: '0:00',
    title: '01 · Outcome-Based AI Sales Thesis',
    desc: '$0 seat fee, graduated tier & multi-currency ROI calculator on /pitch.',
  },
  {
    sec: 15,
    time: '0:15',
    title: '02 · Autonomous Agent & Contact PII Escrow',
    desc: 'Server-side PII masking prevents $0.05 lead scraping; auto-unlocks on reply or $1.50 meter buyout.',
  },
  {
    sec: 32,
    time: '0:32',
    title: '03 · Prepaid Credits & 4 Graduated Meters',
    desc: '99.5% gross margin Credit Grant wallet + live Stripe meter emission & Upcoming Invoice Preview.',
  },
  {
    sec: 50,
    time: '0:50',
    title: '04 · Stripe Entitlements & Multi-Currency Embedded Checkout',
    desc: 'Slide-over Embedded Pro Checkout in USD, EUR, GBP, SGD & INR with Adaptive Pricing + Tax IDs.',
  },
  {
    sec: 67,
    time: '1:07',
    title: '05 · Spend Caps, Auto-Recharge & Deal Closing',
    desc: '100% [CAP] Billing Alert kill-switch, off-session top-up & autonomous Stripe Payment Links + Quotes.',
  },
  {
    sec: 85,
    time: '1:25',
    title: '06 · Dispute Refunds, 30-Day Test Clocks & 23 MCP Tools',
    desc: 'Instant MeterEventAdjustment refunds, Test Clock invoice proof & live JSON-RPC MCP tools.',
  },
  {
    sec: 102,
    time: '1:42',
    title: '07 · Zero-Login Live Sandbox Summary',
    desc: 'Instant judge access across /pitch, /stripe-demo, /booked & /billing.',
  },
]

export default function DemoVideoPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [copied, setCopied] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)

  const jumpTo = (sec: number, idx: number) => {
    setActiveIdx(idx)
    const v = videoRef.current
    if (!v) return
    v.currentTime = sec
    void v.play().catch(() => {})
  }

  const copyShareUrl = () => {
    const url =
      typeof window !== 'undefined'
        ? window.location.href
        : 'https://booked-gamma.vercel.app/demo-video'
    void navigator.clipboard?.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-sm">
              B
            </span>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                Booked × Stripe
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
                  2-MIN JUDGE WALKTHROUGH
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                1080p Live Recording · Zero-Login Production Sandbox
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyShareUrl}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied Video URL!' : 'Copy Share Link'}
            </button>
            <a
              href={VIDEO_SRC}
              download="booked-stripe-hackathon-demo-2min.mp4"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition"
            >
              <Download className="w-3.5 h-3.5 text-indigo-300" />
              Download MP4
            </a>
            <Link
              href="/stripe-demo"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition"
            >
              Open Live Interactive Demo
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
            <Film className="w-3.5 h-3.5" />
            Stripe Economic Infrastructure &amp; Agentic Commerce Submission
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            2-Minute Judge Demo: Autonomous AI Sales Governed by Stripe
          </h1>
          <p className="text-sm text-slate-300 max-w-3xl">
            Recorded live against <code className="text-emerald-300">booked-gamma.vercel.app</code> with real Stripe Billing Meters, Contact PII Escrow, Multi-Currency Embedded Checkout, Spend Alert Kill-Switches, and Agentic MCP tools.
          </p>
        </div>

        {/* Theater Player */}
        <div className="rounded-2xl overflow-hidden border border-indigo-500/40 bg-black shadow-2xl shadow-indigo-950/40">
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster="/screenshots/01-booked-command-center.png"
            controls
            playsInline
            preload="metadata"
            className="w-full aspect-video bg-slate-950"
          />
        </div>

        {/* Interactive Chapter Scrubber + Quick Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Jump to Any Scene (7 Chapters)
              </h2>
              <span className="text-[11px] text-slate-400">Click any chapter to seek &amp; play</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CHAPTERS.map((c, idx) => (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => jumpTo(c.sec, idx)}
                  className={`text-left rounded-xl p-3 border transition cursor-pointer ${
                    activeIdx === idx
                      ? 'border-indigo-500 bg-indigo-500/15'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{c.title}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 shrink-0">
                      <Play className="w-2.5 h-2.5" /> {c.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">{c.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Try Every Flow Yourself (Zero Login)
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every page below opens immediately in an incognito browser using our pre-seeded Judge Sandbox (<code className="text-emerald-300">demo@booked.agent</code>):
            </p>
            <div className="space-y-2 text-xs">
              {[
                { href: '/stripe-demo', label: '6-Station Live Stripe Command Center', badge: '/stripe-demo' },
                { href: '/booked', label: 'Autonomous Sales Agent + Contact Escrow', badge: '/booked' },
                { href: '/pitch', label: 'Interactive Pitch Deck & ROI Calculator', badge: '/pitch' },
                { href: '/billing', label: 'Prepaid Credit Wallet & Pro Plan', badge: '/billing' },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 hover:border-indigo-500/50 bg-slate-950/70 p-3 transition"
                >
                  <span className="font-semibold text-slate-100">{l.label}</span>
                  <span className="font-mono text-[11px] text-emerald-300">{l.badge} →</span>
                </Link>
              ))}
              <a
                href="https://github.com/girishgupta211/booked"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 hover:border-slate-600 bg-slate-950/70 p-3 transition text-slate-300"
              >
                <span className="font-semibold">GitHub Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
