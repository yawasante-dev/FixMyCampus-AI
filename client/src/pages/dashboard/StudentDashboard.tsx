import { useEffect, useState } from "react";
import { PlusCircle, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/authContextValue";
import { supabase } from "../../lib/supabase";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Button } from "../../components/ui";

interface IssueRow {
  id: string;
  title: string;
  category: string;
  location: string;
  status: "Pending" | "In Progress" | "Resolved";
  created_at: string;
}

function StudentDashboard() {
  const { user, profile } = useAuth();
  const [reports, setReports] = useState<IssueRow[]>([]);
  const [loadingReports, setLoadingReports] = useState(true);

  useEffect(() => {
    if (!user) return;
    let active = true;

    supabase
      .from("issues")
      .select("id, title, category, location, status, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (!error && data) {
          setReports(data as IssueRow[]);
        }
        setLoadingReports(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const pendingCount = reports.filter((r) => r.status === "Pending").length;
  const inProgressCount = reports.filter(
    (r) => r.status === "In Progress"
  ).length;
  const resolvedCount = reports.filter((r) => r.status === "Resolved").length;

  const stats = [
    { title: "Total Reports", value: String(reports.length) },
    { title: "Pending", value: String(pendingCount) },
    { title: "In Progress", value: String(inProgressCount) },
    { title: "Resolved", value: String(resolvedCount) },
  ];

  const statusStyles: Record<string, string> = {
    Pending: "border border-line bg-cream text-ink-muted",
    "In Progress": "border border-accent bg-cream text-accent",
    Resolved: "border border-ink bg-ink text-cream",
  };

  const displayName =
    profile?.full_name ||
    (user?.user_metadata?.full_name as string | undefined) ||
    "Student";
  const displayInstitution =
    profile?.institution ||
    (user?.user_metadata?.institution as string | undefined) ||
    "Your Campus";

  return (
    <DashboardLayout title="Student Dashboard">
      {/* Welcome */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
            Welcome back, {displayName}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Overview of your submitted campus reports at {displayInstitution}.
          </p>
        </div>

        <Link to="/dashboard/report-issue">
          <Button variant="accent">
            <PlusCircle size={16} strokeWidth={1.5} />
            Report an Issue
          </Button>
        </Link>
      </div>

      {/* Statistics */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-ui border border-line bg-cream-card p-5"
          >
            <p className="text-xs font-medium text-ink-muted">{stat.title}</p>
            <p className="mt-3 font-serif text-3xl font-normal text-ink">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Reports */}
      <div className="mt-8 rounded-ui border border-line bg-cream-card">
        <div className="flex flex-col justify-between gap-3 border-b border-line p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-medium text-ink">Recent Reports</h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Track the progress of your submitted issues.
            </p>
          </div>

          <Link
            to="/dashboard/reports"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
          >
            View all
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="border-b border-line text-xs font-medium text-ink-subtle">
              <tr>
                <th className="px-6 py-3.5 font-medium">Issue</th>
                <th className="px-6 py-3.5 font-medium">Location</th>
                <th className="px-6 py-3.5 font-medium">Date</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-line">
              {loadingReports ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-sm text-ink-muted"
                  >
                    Loading your reports...
                  </td>
                </tr>
              ) : reports.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-sm text-ink-muted"
                  >
                    No reports submitted yet. Select &ldquo;Report an
                    Issue&rdquo; to submit your first campus report.
                  </td>
                </tr>
              ) : (
                reports.slice(0, 5).map((report) => (
                  <tr
                    key={report.id}
                    className="transition-colors duration-150 hover:bg-cream-hover/50"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-ink">
                        {report.title}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-subtle">
                        {report.id.slice(0, 8).toUpperCase()} ·{" "}
                        {report.category}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-ink-muted">
                      {report.location}
                    </td>

                    <td className="px-6 py-4 text-sm text-ink-muted">
                      {new Date(report.created_at).toLocaleDateString(
                        undefined,
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-sm px-2.5 py-1 text-xs font-medium ${statusStyles[report.status]}`}
                      >
                        {report.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default StudentDashboard;
