import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";
import { DashboardLayout } from "../../components/DashboardLayout";

// Temporary sample data.
// We will connect this to Supabase when the backend is ready.
const stats = [
  {
    label: "Total Reports",
    value: "128",
    description: "All submitted reports",
    icon: ClipboardList,
  },
  {
    label: "Pending",
    value: "34",
    description: "Awaiting attention",
    icon: Clock3,
  },
  {
    label: "In Progress",
    value: "21",
    description: "Currently being handled",
    icon: AlertTriangle,
  },
  {
    label: "Resolved",
    value: "73",
    description: "Successfully completed",
    icon: CheckCircle2,
  },
];

const recentReports = [
  {
    id: "RPT-001",
    title: "Broken water pipe",
    location: "Legon Hall",
    category: "Plumbing",
    status: "Pending",
    date: "Dec 18, 2026",
  },
  {
    id: "RPT-002",
    title: "Faulty streetlights",
    location: "Commonwealth Hall",
    category: "Electrical",
    status: "In Progress",
    date: "Dec 17, 2026",
  },
  {
    id: "RPT-003",
    title: "Overflowing waste bins",
    location: "Balme Library",
    category: "Sanitation",
    status: "Resolved",
    date: "Dec 16, 2026",
  },
  {
    id: "RPT-004",
    title: "Damaged classroom chairs",
    location: "Lecture Theatre 2",
    category: "Furniture",
    status: "Pending",
    date: "Dec 15, 2026",
  },
];

function getStatusStyles(status: string) {
  switch (status) {
    case "Resolved":
      return "bg-green-100 text-green-700";

    case "In Progress":
      return "bg-blue-100 text-blue-700";

    case "Pending":
      return "bg-amber-100 text-amber-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function AdminDashboard() {
  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="space-y-8">
        {/* Welcome Section */}
        <section>
          <p className="text-sm font-medium text-accent">
            ADMINISTRATION
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-ink">
            Campus Overview
          </h2>

          <p className="mt-2 text-sm text-ink-muted">
            Monitor submitted issues and track campus maintenance progress.
          </p>
        </section>

        {/* Statistics */}
        <section>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-ui border border-line bg-cream-card p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-ui bg-cream p-2.5 text-accent">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>

                    <span className="text-xs text-ink-subtle">
                      Overview
                    </span>
                  </div>

                  <p className="mt-5 text-3xl font-semibold text-ink">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-sm font-medium text-ink">
                    {stat.label}
                  </p>

                  <p className="mt-1 text-xs text-ink-muted">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Reports */}
        <section className="rounded-ui border border-line bg-cream-card">
          <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-semibold text-ink">
                Recent Reports
              </h3>

              <p className="mt-1 text-xs text-ink-muted">
                The latest issues submitted by students.
              </p>
            </div>

            <Link
              to="/admin/reports"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-75"
            >
              View all reports
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-line text-xs text-ink-muted">
                  <th className="px-5 py-4 font-medium">Report</th>
                  <th className="px-5 py-4 font-medium">Category</th>
                  <th className="px-5 py-4 font-medium">Date</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentReports.map((report) => (
                  <tr
                    key={report.id}
                    className="border-b border-line last:border-0"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-ink">
                        {report.title}
                      </p>

                      <div className="mt-1 flex items-center gap-1 text-xs text-ink-muted">
                        <MapPin size={12} />
                        {report.location}
                      </div>

                      <p className="mt-1 text-xs text-ink-subtle">
                        {report.id}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-ink-muted">
                      {report.category}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-xs text-ink-muted">
                        <CalendarDays size={14} />
                        {report.date}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyles(
                          report.status
                        )}`}
                      >
                        {report.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h3 className="mb-4 font-semibold text-ink">
            Quick Actions
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              to="/admin/reports"
              className="group flex items-center justify-between rounded-ui border border-line bg-cream-card p-5 transition-colors hover:border-accent"
            >
              <div>
                <p className="font-medium text-ink">
                  Manage Reports
                </p>

                <p className="mt-1 text-xs text-ink-muted">
                  Review, assign and update submitted issues.
                </p>
              </div>

              <ArrowRight
                size={18}
                className="text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
              />
            </Link>

            <div className="flex items-center justify-between rounded-ui border border-line bg-cream-card p-5">
              <div>
                <p className="font-medium text-ink">
                  Campus Maintenance
                </p>

                <p className="mt-1 text-xs text-ink-muted">
                  Keep track of issues affecting campus facilities.
                </p>
              </div>

              <MapPin size={20} className="text-accent" />
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}