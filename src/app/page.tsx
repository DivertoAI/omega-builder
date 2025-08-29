"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Check, ChevronRight, Rocket, ShieldCheck, Timer, Zap,
  Boxes, Code2, TestTube, Package as PackageIcon, Sparkles,
  Github, Twitter, Linkedin
} from "lucide-react";

const steps = [
  { key: "plan", label: "Plan", icon: Boxes },
  { key: "design", label: "Design", icon: Sparkles },
  { key: "code", label: "Code", icon: Code2 },
  { key: "test", label: "Test", icon: TestTube },
  { key: "package", label: "Package", icon: PackageIcon },
] as const;

type StepKey = (typeof steps)[number]["key"];

const logos = [
  { name: "Flutter", src: "/logos/flutter.svg", w: 84, h: 24 },
  { name: "Next.js", src: "/logos/nextjs.svg", w: 84, h: 24 },
  { name: "FastAPI", src: "/logos/fastapi.svg", w: 84, h: 24 },
  { name: "OpenAI", src: "/logos/openai.svg", w: 84, h: 24 },
  { name: "Vercel", src: "/logos/vercel.svg", w: 84, h: 24 },
];

const showcases = [
  { title: "AI Marketplace", img: "/showcase/marketplace.png", tag: "E-commerce" },
  { title: "Pharmacy App",    img: "/showcase/pharmacy.png",   tag: "Healthcare" },
  { title: "Social Feed",     img: "/showcase/social.png",     tag: "Consumer" },
];

function GradientBlob() {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: shouldReduce ? 0 : 0.8 }}
      className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[480px] w-[720px] rounded-full blur-3xl"
      style={{ background: "radial-gradient(60% 60% at 50% 50%, rgba(99,102,241,0.25), rgba(59,130,246,0.15), transparent)" }}
    />
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 text-white shadow">
            <Rocket className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold">Omega Builder</span>
          <Badge variant="secondary" className="ml-2">Early Access</Badge>
        </div>
        <div className="hidden items-center gap-6 md:flex">
          <a className="text-sm text-muted-foreground hover:text-foreground" href="#features">Features</a>
          <a className="text-sm text-muted-foreground hover:text-foreground" href="#how">How it works</a>
          <a className="text-sm text-muted-foreground hover:text-foreground" href="#showcase">Showcase</a>
          <a className="text-sm text-muted-foreground hover:text-foreground" href="#pricing">Pricing</a>
          <a className="text-sm text-muted-foreground hover:text-foreground" href="#faq">FAQ</a>
        </div>
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="hidden md:inline-flex" data-cta="open-waitlist">Join waitlist</Button>
            </DialogTrigger>
            <WaitlistDialog />
          </Dialog>
          <a href="#demo" className="ml-1">
            <Button variant="outline" className="border-indigo-200" data-cta="jump-demo">Try a free demo</Button>
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const shouldReduce = useReducedMotion();
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-12 md:pt-20">
      <GradientBlob />
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduce ? 0 : 0.6 }}
            className="text-3xl font-bold tracking-tight md:text-5xl"
          >
            Generate real apps from a prompt.
          </motion.h1>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            Omega is your <span className="font-medium">AI app factory</span> — it plans → designs → codes → tests → packages.
            Start with <span className="font-medium">Flutter</span> today. Next.js & FastAPI coming soon.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="gap-2" data-cta="hero-waitlist">
                  <Sparkles className="h-4 w-4" /> Join Early Access
                </Button>
              </DialogTrigger>
              <WaitlistDialog />
            </Dialog>
            <a href="#demo">
              <Button size="lg" variant="outline" className="gap-2" data-cta="hero-demo">
                <Zap className="h-4 w-4" /> Run a free demo
              </Button>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6 opacity-80">
            {logos.map((l) => (
              <Image key={l.name} src={l.src} alt={`${l.name} logo`} width={l.w} height={l.h} loading="lazy" />
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4" />
            No-code UI scaffolds, clean code, and basic tests included.
          </div>
        </div>
        <DemoCard />
      </div>
    </section>
  );
}

function DemoCard() {
  const [prompt, setPrompt] = useState("AI marketplace with search, cart, and Stripe checkout");
  const [target, setTarget] = useState("flutter");
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState<StepKey | null>(null);
  const [result, setResult] = useState<{ zipUrl?: string; sizeKB?: number } | null>(null);
  const shouldReduce = useReducedMotion();

  function simulatePipeline() {
    setRunning(true);
    setResult(null);
    setProgress(0);
    const durations = [700, 800, 900, 800, 600];
    const increments = [12, 38, 66, 86, 100];
    function runStep(i: number) {
      if (i >= steps.length) {
        setTimeout(() => {
          const sizeKB = 420 + Math.floor(Math.random() * 180);
          setResult({ zipUrl: "#omega-demo.zip", sizeKB });
          setRunning(false);
          setProgress(100);
          setCurrentStep(null);
        }, 300);
        return;
      }
      setCurrentStep(steps[i].key as StepKey);
      setProgress((prev) => Math.max(prev, increments[i] - Math.floor(Math.random() * 5)));
      setTimeout(() => runStep(i + 1), shouldReduce ? 50 : durations[i]);
    }
    runStep(0);
  }

  async function onRunDemo(e: React.FormEvent) {
    e.preventDefault();
    simulatePipeline();
  }

  return (
    <Card id="demo" className="border-indigo-100/50 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <span className="font-semibold">Run a free demo</span>
          <Badge variant="outline" className="text-xs">no signup</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={onRunDemo} className="space-y-3" aria-label="Demo form">
          <div className="grid gap-2">
            <Label htmlFor="prompt">Describe your app</Label>
            <Textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A pharmacy app with inventory, eRx, and delivery tracking"
              rows={4}
            />
          </div>
          <div className="grid gap-2">
            <Label>Target framework</Label>
            <Select value={target} onValueChange={setTarget}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select target" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flutter">Flutter (today)</SelectItem>
                <SelectItem value="next" disabled>Next.js (soon)</SelectItem>
                <SelectItem value="fastapi" disabled>FastAPI (soon)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full gap-2" type="submit" disabled={running} data-cta="run-demo">
            <Zap className="h-4 w-4" /> {running ? "Generating…" : "Generate"}
          </Button>
        </form>

        <div className="space-y-3" aria-live="polite" aria-busy={running}>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Pipeline progress</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex flex-wrap gap-2">
            {steps.map((s) => (
              <span
                key={s.key}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
                  currentStep === s.key ? "border-indigo-400 bg-indigo-50" : "border-muted bg-background"
                }`}
              >
                <s.icon className="h-3.5 w-3.5" /> {s.label}
              </span>
            ))}
          </div>

          {result && (
            <div className="flex items-center justify-between rounded-lg border bg-muted/30 p-3">
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-green-600" />
                <span>Scaffold ready</span>
                <span className="text-muted-foreground">· ~{result.sizeKB} KB</span>
              </div>
              <a href={result.zipUrl} className="text-sm font-medium text-indigo-600 hover:underline" data-cta="download-demo">
                Download zip
              </a>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function Features() {
  const features = [
    { icon: Timer,      title: "Idea → app in minutes", desc: "Go from prompt to runnable code with sensible defaults and sample data." },
    { icon: ShieldCheck, title: "Tests included",        desc: "Generated projects ship with basic unit/UI tests so you can ship with confidence." },
    { icon: Code2,       title: "Clean, editable code",  desc: "Human-readable scaffolds that your team can extend. No lock-in." },
    { icon: Sparkles,    title: "Smart images",          desc: "Placeholders first, then one-by-one image generation to keep you moving." },
  ];
  return (
    <section id="features" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Card key={f.title} className="border-muted-foreground/10">
            <CardHeader>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <f.icon className="h-5 w-5" />
              </div>
              <CardTitle className="mt-2 text-base">{f.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{f.desc}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold md:text-3xl">How it works</h2>
        <p className="mt-2 text-muted-foreground">Omega plans, designs, codes, tests, and packages your app — end-to-end.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-5">
        {steps.map((s, i) => (
          <div key={s.key} className="relative rounded-2xl border p-4">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <s.icon className="h-5 w-5" />
            </div>
            <div className="text-sm font-medium">{s.label}</div>
            <p className="mt-1 text-sm text-muted-foreground">
              {i === 0 && "Planner converts your prompt to an OmegaSpec JSON."}
              {i === 1 && "Wireframes & assets are proposed; placeholders unblock you instantly."}
              {i === 2 && "Scaffolded code in your target framework with sensible structure."}
              {i === 3 && "Basic tests verify views and key flows before packaging."}
              {i === 4 && "You get a downloadable zip + instructions to run locally or deploy."}
            </p>
            {i < steps.length - 1 && (
              <ChevronRight aria-hidden className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-muted-foreground md:block" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">Showcase apps</h2>
          <p className="mt-2 text-muted-foreground">Real scaffolds generated by Omega. Watch and download.</p>
        </div>
        <a href="#demo" className="hidden md:block">
          <Button variant="outline">Generate yours</Button>
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {showcases.map((s) => (
          <Card key={s.title}>
            <CardHeader>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="secondary">{s.tag}</Badge>
              </div>
              <CardTitle className="text-base">{s.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video w-full overflow-hidden rounded-lg border">
                <Image
                  src={s.img}
                  alt={`${s.title} preview`}
                  width={960}
                  height={540}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline">Watch 45s</Button>
                <Button size="sm">Download</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold md:text-3xl">Simple early-access pricing</h2>
        <p className="mt-2 text-muted-foreground">Start free. Upgrade when you need more generations or support.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-muted-foreground/20">
          <CardHeader><CardTitle>Free</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> 3 demo generations/month</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> Basic scaffolds</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> Community support</li>
            </ul>
            <Button className="w-full" data-cta="pricing-free">Start free</Button>
          </CardContent>
        </Card>

        <Card className="border-indigo-300 ring-2 ring-indigo-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pro (EA)</CardTitle>
              <Badge>-30% launch</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="text-3xl font-bold">$19<span className="text-base font-medium text-muted-foreground">/mo</span></div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> 30 generations/mo</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> Private projects</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> Email support</li>
            </ul>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full" data-cta="pricing-pro">Join early access</Button>
              </DialogTrigger>
              <WaitlistDialog plan="pro" />
            </Dialog>
          </CardContent>
        </Card>

        <Card className="border-muted-foreground/20">
          <CardHeader><CardTitle>Agency</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <ul className="space-y-2">
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> Unlimited generations</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> Team seats & roles</li>
              <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4" /> Priority support & SSO</li>
            </ul>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full" data-cta="pricing-agency">Talk to sales</Button>
              </DialogTrigger>
              <WaitlistDialog plan="agency" />
            </Dialog>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "What do I get in early access?", a: "Access to Flutter generation, basic tests, image pipeline, and priority feedback loops. You’ll also get a launch discount for Pro." },
    { q: "Is the code production-ready?",  a: "You receive clean scaffolds to accelerate builds. You’re free to extend, refactor, and deploy. We’re adding templates and best-practices over time." },
    { q: "Will you support Next.js and FastAPI?", a: "Yes. Those targets are on the near-term roadmap. Early users help steer the order and details." },
    { q: "How do you handle images?", a: "We start with placeholders so you can move fast, then generate images one-by-one as needed." },
  ];

  return (
    <section id="faq" className="mx-auto mt-20 max-w-4xl px-4">
      <h2 className="text-center text-2xl font-semibold md:text-3xl">FAQ</h2>
      <Tabs defaultValue="0" className="mt-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          {items.map((item, i) => (
            <TabsTrigger key={i} value={String(i)} className="text-sm">
              {item.q}
            </TabsTrigger>
          ))}
        </TabsList>
        {items.map((item, i) => (
          <TabsContent key={i} value={String(i)}>
            <Card>
              <CardContent className="pt-6 text-sm text-muted-foreground">{item.a}</CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Rocket className="h-4 w-4" />
          <span>© {new Date().getFullYear()} Omega Builder</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="#" aria-label="GitHub" className="text-muted-foreground hover:text-foreground">
            <Github className="h-5 w-5" />
          </a>
          <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-foreground">
            <Twitter className="h-5 w-5" />
          </a>
          <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground">
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function WaitlistDialog({ plan }: { plan?: "pro" | "agency" }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [useCase, setUseCase] = useState("");
  const [agree, setAgree] = useState(true);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSaving(true);
    try {
      // Replace with your backend endpoint:
      // await fetch("/api/join-waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, name, useCase, plan }) });
      await new Promise((r) => setTimeout(r, 600));
      setDone(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <DialogContent aria-describedby={undefined}>
      <DialogHeader>
        <DialogTitle>Join the early access</DialogTitle>
        <DialogDescription>Be first to try Omega. We’ll email invites in small batches.</DialogDescription>
      </DialogHeader>
      {done ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-600">
            <Check className="h-5 w-5" /> Added to waitlist!
          </div>
          <p className="text-sm text-muted-foreground">
            Check your inbox for a confirmation in a minute. We’ll follow up when your invite is ready.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4" aria-label="Waitlist form">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="wl-name">Name</Label>
              <Input id="wl-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="wl-email">Email *</Label>
              <Input id="wl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@startup.dev" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="wl-usecase">What will you build?</Label>
            <Textarea id="wl-usecase" value={useCase} onChange={(e) => setUseCase(e.target.value)} placeholder="Tell us about your MVP or client project…" />
          </div>
          <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
            <div className="flex items-center gap-2">
              <Switch id="wl-agree" checked={agree} onCheckedChange={setAgree} />
              <Label htmlFor="wl-agree" className="text-sm">I agree to receive Omega updates.</Label>
            </div>
            <Button type="submit" disabled={!agree || saving} data-cta="submit-waitlist">
              {saving ? "Adding…" : plan ? `Join ${plan} list` : "Join waitlist"}
            </Button>
          </div>
        </form>
      )}
      <DialogFooter>
        <p className="text-xs text-muted-foreground">We’ll never share your email. Unsubscribe anytime.</p>
      </DialogFooter>
    </DialogContent>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Showcase />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}