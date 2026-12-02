import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  CheckCircle2,
  Clock,
  AlertCircle,
  MapPin,
  Bell,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

function StudentDashboard() {
  const stats = [
    {
      title: "Total Reports",
      value: "12",
      icon: FileText,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Pending",
      value: "4",
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "In Progress",
      value: "3",
      icon: AlertCircle,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Resolved",
      value: "5",
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  const reports = [
    {
      id: "FC-001",
      title: "Broken streetlight near Legon Hall",
      category: "Electrical",
      location: "Legon Hall",
      status: "In Progress",
      date: "Nov 30, 2026",
    },
    {
      id: "FC-002",
      title: "Water leakage in student hostel",
      category: "Plumbing",
      location: "Commonwealth Hall",
      status: "Pending",
      date: "Nov 29, 2026",
    },
    {
      id: "FC-003",
      title: "Unstable Wi-Fi connection",
      category: "Internet & Wi-Fi",
      location: "Balme Library",
      status: "Resolved",
      date: "Nov 27, 2026",
    },
  ];

  const statusStyles: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white p-6 md:flex">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
            <MapPin size={22} />
          </div>

          <span className="text-lg font-bold text-brand-950">
            FixMyCampus<span className="text-brand-500">AI</span>
          </span>
        </Link>

        <div className="mt-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu
          </p>

          <nav className="space-y-2">
            <a
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl bg-brand-50 px-4 py-3 font-semibold text-brand-500"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </a>

            <a
              href="/dashboard/reports"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-50"
            >
              <FileText size={19} />
              My Reports
            </a>

            <a
              href="/dashboard/report-issue"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-50"
            >
              <PlusCircle size={19} />
              Report an Issue
            </a>
          </nav>
        </div>

        <div className="mt-auto rounded-2xl bg-brand-50 p-4">
          <p className="font-semibold text-brand-950">
            Help improve your campus!
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Every report brings us one step closer to a better campus.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        {/* Topbar */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
          <div>
            <h1 className="text-xl font-bold text-brand-950">
              Student Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              University of Ghana, Legon
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={21} />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-600">
              YA
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-6 lg:p-10">
          {/* Welcome */}
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-brand-950">
                Welcome back, Student!
              </h2>

              <p className="mt-2 text-slate-500">
                Here's an overview of your campus reports.
              </p>
            </div>

            <Link
              to="/dashboard/report-issue"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 font-semibold text-white transition hover:bg-brand-400"
            >
              <PlusCircle size={19} />
              Report an Issue
            </Link>
          </div>

          {/* Statistics */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-3 text-3xl font-bold text-brand-950">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={23} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Reports */}
          <div className="mt-10 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold text-brand-950">
                  Recent Reports
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Track the progress of your submitted issues.
                </p>
              </div>

              <Link
                to="/dashboard/reports"
                className="flex items-center gap-2 text-sm font-semibold text-brand-500 hover:underline"
              >
                View all
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Issue</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {reports.map((report) => (
                    <tr key={report.id}>
                      <td className="px-6 py-5">
                        <p className="font-semibold text-brand-950">
                          {report.title}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {report.id} · {report.category}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {report.location}
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {report.date}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[report.status]}`}
                        >
                          {report.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;