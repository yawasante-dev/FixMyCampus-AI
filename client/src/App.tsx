import { Routes, Route, Link } from "react-router-dom";
import ReportDetails from "./pages/admin/ReportDetails";
import AdminProfile from "./pages/admin/AdminProfile";
import StudentDashboard from "./pages/dashboard/StudentDashboard";
import MyReports from "./pages/dashboard/MyReports";
import ReportIssue from "./pages/dashboard/ReportIssue";
import Profile from "./pages/dashboard/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { BrandLogo, Button, ThemeToggle } from "./components/ui";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AllReports from "./pages/admin/AllReports";
import { AdminRoute } from "./components/AdminRoute";
import {
  ArrowRight,
  MapPin,
  BrainCircuit,
  Clock3,
  Zap,
  Droplets,
  Wifi,
  Trash2,
  Wrench,
  ShieldCheck,
  Check,
  Play,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-assisted triage",
    description:
      "Reports are categorized automatically and routed to the responsible campus unit.",
  },
  {
    icon: MapPin,
    title: "Location tracking",
    description:
      "Pinpoint buildings, halls, and walkways so maintenance teams arrive prepared.",
  },
  {
    icon: Zap,
    title: "Priority queue",
    description:
      "Urgent safety and utility issues surface first for faster response times.",
  },
  {
    icon: Clock3,
    title: "Status visibility",
    description:
      "Follow every submitted report from initial review through final resolution.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit a report",
    description:
      "Describe the issue, attach a photo, and note the exact campus location.",
  },
  {
    number: "02",
    title: "Automated routing",
    description:
      "The system classifies the problem, estimates urgency, and assigns a department.",
  },
  {
    number: "03",
    title: "Track resolution",
    description:
      "Receive clear status updates as facilities staff inspect and resolve the issue.",
  },
];

const categories = [
  {
    icon: Zap,
    name: "Electrical",
    detail: "Faulty wiring, lighting, and power outages",
  },
  {
    icon: Droplets,
    name: "Plumbing",
    detail: "Leaking pipes, taps, and water supply",
  },
  {
    icon: Wifi,
    name: "Internet & Wi-Fi",
    detail: "Campus network drops and access points",
  },
  {
    icon: Trash2,
    name: "Sanitation",
    detail: "Waste collection and grounds upkeep",
  },
  {
    icon: ShieldCheck,
    name: "Safety",
    detail: "Structural hazards and unsafe walkways",
  },
  {
    icon: Wrench,
    name: "Infrastructure",
    detail: "Damaged rooms, seating, and fixtures",
  },
];

const campusZones = [
  { label: "Legon Hall", italic: true },
  { label: "BALME LIBRARY", italic: false },
  { label: "Commonwealth", italic: true },
  { label: "Volta Hall", italic: false },
  { label: "ENGINEERING", italic: false },
  { label: "Night Market", italic: true },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Top announcement bar */}
      <div className="bg-ink px-4 py-2 text-center text-xs text-cream">
        <span className="mr-2 inline-block rounded-sm bg-accent px-1.5 py-0.5 text-[10px] font-medium text-cream">
          New
        </span>
        <span className="text-cream/90">
          Automated campus issue triage is now live for student reporting
        </span>
        <Link
          to="/register"
          className="ml-2 inline-flex items-center gap-1 font-medium text-cream underline decoration-accent underline-offset-4 hover:text-accent"
        >
          Try it
          <ArrowRight size={12} strokeWidth={1.5} />
        </Link>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-10">
            <BrandLogo />

            <nav className="hidden items-center gap-7 md:flex">
              <a
                href="#features"
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-accent"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-accent"
              >
                How it works
              </a>
              <a
                href="#issues"
                className="text-sm text-ink-muted transition-colors duration-150 hover:text-accent"
              >
                Categories
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/login"
              className="hidden rounded-ui px-3 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent sm:inline-block"
            >
              Log in
            </Link>
            <Link to="/register">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-14 lg:pb-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-6">
            <h1 className="text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              <span className="font-sans font-semibold">
                Campus maintenance that{" "}
              </span>
              <span className="relative inline-block font-serif font-normal italic">
                never waits.
                <svg
                  viewBox="0 0 240 12"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full"
                >
                  <path
                    d="M2 8.5C64 3.5 162 2.5 238 6.5"
                    className="stroke-accent"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-md text-base leading-relaxed text-ink-muted">
              FixMyCampus AI reads student reports, classifies the issue, and
              routes it to the right campus team—so problems get fixed instead
              of forgotten.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/register">
                <Button variant="accent" className="px-5 py-3">
                  Report an Issue
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Button>
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink">
                  <Play size={12} strokeWidth={1.5} className="ml-0.5" />
                </span>
                See how it works
              </a>
            </div>

            {/* Quiet social proof */}
            <div className="mt-10 flex items-center gap-3.5">
              <div className="flex -space-x-2">
                {["YA", "KM", "EO", "SA"].map((init) => (
                  <span
                    key={init}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-cream bg-ink text-[10px] font-medium text-cream"
                  >
                    {init}
                  </span>
                ))}
              </div>
              <p className="text-xs text-ink-muted">
                Built for{" "}
                <span className="font-medium text-ink">
                  students &amp; campus facilities
                </span>{" "}
                teams
              </p>
            </div>
          </div>

          {/* Right column: framed monochrome visual + burnt orange offset + floating cards */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Burnt orange offset block */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-ui bg-accent"
              />

              {/* Main framed image */}
              <div className="relative overflow-hidden rounded-ui border border-ink bg-ink">
                <img
                  src="/hero.png"
                  alt="Campus walkway and buildings"
                  className="h-[360px] w-full object-cover opacity-85 grayscale contrast-110 sm:h-[400px]"
                />

                {/* Top-left location badge */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-ui bg-ink/85 px-3 py-1.5 text-xs font-medium text-cream">
                  <MapPin size={13} strokeWidth={1.5} className="text-accent" />
                  University of Ghana · Legon
                </div>

                {/* Top-right metric card */}
                <div className="absolute right-4 top-4 hidden w-44 rounded-ui border border-line bg-cream p-3.5 sm:block">
                  <p className="text-[11px] text-ink-muted">
                    Resolved this week
                  </p>
                  <p className="mt-0.5 text-xl font-semibold text-ink">
                    18{" "}
                    <span className="text-xs font-normal text-ink-muted">
                      issues
                    </span>
                  </p>
                  <div className="mt-2.5 flex items-end gap-1.5">
                    {[35, 50, 42, 65, 55, 88, 60].map((height, idx) => (
                      <span
                        key={idx}
                        style={{ height: `${Math.round(height * 0.28)}px` }}
                        className={`flex-1 rounded-[2px] ${
                          idx === 5 ? "bg-ink" : "bg-line"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Overlapping bottom-left live triage checklist */}
              <div className="relative z-10 -mt-16 ml-4 mr-6 rounded-ui border border-line bg-cream p-4 sm:-ml-6 sm:mr-20">
                <div className="flex items-center justify-between border-b border-line pb-2.5">
                  <span className="text-xs font-medium text-ink">
                    While you study
                  </span>
                  <span className="text-[11px] text-ink-subtle">
                    Live routing
                  </span>
                </div>

                <ul className="mt-3 space-y-2.5 text-xs">
                  <li className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2.5 text-ink">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink text-cream">
                        <Check size={10} strokeWidth={2} />
                      </span>
                      Streetlight fault routed to Power Unit
                    </span>
                    <span className="shrink-0 text-[11px] text-ink-subtle">
                      Legon Hall
                    </span>
                  </li>

                  <li className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2.5 text-ink">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink text-cream">
                        <Check size={10} strokeWidth={2} />
                      </span>
                      Water leak flagged as high priority
                    </span>
                    <span className="shrink-0 text-[11px] text-ink-subtle">
                      Plumbing
                    </span>
                  </li>

                  <li className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2.5 text-ink">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </span>
                      Dispatching Wi-Fi technician
                    </span>
                    <span className="shrink-0 font-medium text-accent">
                      In progress
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom campus zones strip */}
        <div className="mt-14 border-t border-line pt-6">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <span className="text-xs text-ink-subtle">
              Covering campus zones
            </span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {campusZones.map((zone) => (
                <span
                  key={zone.label}
                  className={`text-sm text-ink-muted ${
                    zone.italic
                      ? "font-serif italic"
                      : "font-sans text-xs font-medium tracking-wider"
                  }`}
                >
                  {zone.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-line py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
              Built for clarity and accountability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Structured reporting between students and campus operations.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-ui border border-line bg-cream-card p-6"
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className="text-accent"
                  />
                  <h3 className="mt-4 text-base font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-t border-line bg-cream-card py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
              From report to resolution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Three steps to log an issue and follow its progress.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-ui border border-line bg-cream p-6"
              >
                <span className="text-xs font-medium text-accent">
                  Step {step.number}
                </span>
                <h3 className="mt-3 text-lg font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Issue Categories */}
      <section id="issues" className="border-t border-line py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
              One place for every campus issue
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Supported maintenance and operations categories.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.name}
                  className="flex items-start gap-4 rounded-ui border border-line bg-cream-card p-5 transition-colors duration-150 hover:border-ink"
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-ink"
                  />
                  <div>
                    <h3 className="text-sm font-medium text-ink">{cat.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {cat.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer & CTA */}
      <footer id="about" className="border-t border-ink bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col justify-between gap-8 border-b border-cream/15 pb-12 md:flex-row md:items-end">
            <div className="max-w-lg">
              <h2 className="font-serif text-3xl font-normal tracking-tight text-cream">
                A better campus starts with a single report.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">
                Join your campus community to flag maintenance issues and track
                repairs transparently.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/register">
                <Button variant="accent" className="px-5 py-3">
                  Create account
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  variant="outline"
                  className="border-cream/30 px-5 py-3 text-cream hover:border-cream hover:bg-cream/10"
                >
                  Sign in
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-cream/65 sm:flex-row sm:items-center">
            <BrandLogo inverted />
            <p>
              &copy; {new Date().getFullYear()} FixMyCampus AI. Campus issue
              reporting.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/dashboard/reports" element={<MyReports />} />
        <Route path="/dashboard/report-issue" element={<ReportIssue />} />
        <Route path="/dashboard/profile" element={<Profile />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/reports" element={<AllReports />} />
          <Route path="/admin/reports/:id" element={<ReportDetails />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
