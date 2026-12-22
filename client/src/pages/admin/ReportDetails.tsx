import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  User,
  BrainCircuit,
  Clock3,
  FileText,
  Save,
} from "lucide-react";
import toast from "react-hot-toast";
import { DashboardLayout } from "../../components/DashboardLayout";

type ReportStatus = "Pending" | "In Progress" | "Resolved" | "Rejected";

const sampleReports = [
  {
    id: "RPT-001",
    title: "Broken water pipe",
    description:
      "There is a broken water pipe near the entrance of Legon Hall. Water has been leaking continuously and flooding part of the walkway. This makes it difficult for students to pass safely.",
    location: "Legon Hall",
    category: "Plumbing",
    priority: "Critical",
    status: "Pending" as ReportStatus,
    student: "Kwame Mensah",
    email: "kwame@example.com",
    date: "December 18, 2026",
    department: "Plumbing and Water Services",
  },
  {
    id: "RPT-002",
    title: "Faulty streetlights",
    description:
      "Several streetlights around Commonwealth Hall are not functioning. The area becomes very dark at night, making movement difficult for students.",
    location: "Commonwealth Hall",
    category: "Electrical",
    priority: "High",
    status: "In Progress" as ReportStatus,
    student: "Ama Boateng",
    email: "ama@example.com",
    date: "December 17, 2026",
    department: "Electrical Department",
  },
  {
    id: "RPT-003",
    title: "Overflowing waste bins",
    description:
      "Waste bins around Balme Library have not been emptied. Waste is accumulating around the bins and creating an unpleasant environment.",
    location: "Balme Library",
    category: "Sanitation",
    priority: "Medium",
    status: "Resolved" as ReportStatus,
    student: "Kojo Asare",
    email: "kojo@example.com",
    date: "December 16, 2026",
    department: "Sanitation Department",
  },
];

const departments = [
  "Unassigned",
  "Plumbing and Water Services",
  "Electrical Department",
  "Sanitation Department",
  "Facilities Management",
  "Security Department",
  "ICT Department",
];

function getStatusStyles(status: ReportStatus) {
  const styles: Record<ReportStatus, string> = {
    Pending: "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return styles[status];
}

function getPriorityStyles(priority: string) {
  switch (priority) {
    case "Critical":
      return "bg-red-100 text-red-700";
    case "High":
      return "bg-orange-100 text-orange-700";
    case "Medium":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function ReportDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const report = sampleReports.find((item) => item.id === id);

  const [status, setStatus] = useState<ReportStatus>(
    report?.status ?? "Pending"
  );

  const [department, setDepartment] = useState(
    report?.department ?? "Unassigned"
  );

  const [adminNote, setAdminNote] = useState("");

  if (!report) {
    return (
      <DashboardLayout title="Report Details">
        <div className="py-16 text-center">
          <FileText size={40} className="mx-auto text-ink-subtle" />

          <h2 className="mt-4 text-xl font-semibold text-ink">
            Report not found
          </h2>

          <p className="mt-2 text-sm text-ink-muted">
            The report you're looking for could not be found.
          </p>

          <Link
            to="/admin/reports"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
          >
            <ArrowLeft size={16} />
            Back to reports
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const handleSave = () => {
    // Temporary frontend demonstration.
    // This will be replaced with a Supabase update.
    toast.success("Report changes saved successfully!");

    console.log({
      reportId: report.id,
      status,
      department,
      adminNote,
    });

    navigate("/admin/reports");
  };

  return (
    <DashboardLayout title="Report Details">
      <div className="space-y-7">
        {/* Header */}
        <section>
          <Link
            to="/admin/reports"
            className="mb-5 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={16} />
            Back to all reports
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-accent">
                REPORT MANAGEMENT
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-ink">
                {report.title}
              </h2>

              <p className="mt-2 text-sm text-ink-muted">
                Report ID: {report.id}
              </p>
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-xs font-medium ${getStatusStyles(
                status
              )}`}
            >
              {status}
            </span>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Report Information */}
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-ui border border-line bg-cream-card p-6">
              <h3 className="flex items-center gap-2 font-semibold text-ink">
                <FileText size={18} className="text-accent" />
                Issue Description
              </h3>

              <p className="mt-4 text-sm leading-7 text-ink-muted">
                {report.description}
              </p>

              <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-ink-subtle">Category</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {report.category}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-ink-subtle">Location</p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-ink">
                    <MapPin size={15} />
                    {report.location}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-ink-subtle">Date submitted</p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-ink">
                    <CalendarDays size={15} />
                    {report.date}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-ink-subtle">Priority</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyles(
                      report.priority
                    )}`}
                  >
                    {report.priority}
                  </span>
                </div>
              </div>
            </section>

            {/* Image Attachment Placeholder */}
            <section className="rounded-ui border border-line bg-cream-card p-6">
              <h3 className="font-semibold text-ink">
                Uploaded Evidence
              </h3>

              <div className="mt-4 flex min-h-40 flex-col items-center justify-center rounded-ui border border-dashed border-line bg-cream p-6 text-center">
                <FileText size={30} className="text-ink-subtle" />

                <p className="mt-3 text-sm font-medium text-ink">
                  No image preview available
                </p>

                <p className="mt-1 text-xs text-ink-muted">
                  Uploaded report images will appear here when connected to Supabase Storage.
                </p>
              </div>
            </section>

            {/* AI Classification */}
            <section className="rounded-ui border border-line bg-cream-card p-6">
              <h3 className="flex items-center gap-2 font-semibold text-ink">
                <BrainCircuit size={18} className="text-accent" />
                AI Classification
              </h3>

              <p className="mt-2 text-sm text-ink-muted">
                Preliminary classification information.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-ui bg-cream p-4">
                  <p className="text-xs text-ink-subtle">
                    Detected category
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {report.category}
                  </p>
                </div>

                <div className="rounded-ui bg-cream p-4">
                  <p className="text-xs text-ink-subtle">
                    Estimated urgency
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {report.priority}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-ink-subtle">
                These are demonstration values, not results from the AI service.
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Student Information */}
            <section className="rounded-ui border border-line bg-cream-card p-6">
              <h3 className="font-semibold text-ink">
                Submitted By
              </h3>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-medium text-cream">
                  {report.student
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>

                <div>
                  <p className="text-sm font-medium text-ink">
                    {report.student}
                  </p>
                  <p className="text-xs text-ink-muted">
                    Student
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <p className="flex items-center gap-2 text-xs text-ink-muted">
                  <User size={14} />
                  {report.email}
                </p>
              </div>
            </section>

            {/* Management Form */}
            <section className="rounded-ui border border-line bg-cream-card p-6">
              <h3 className="font-semibold text-ink">
                Manage Report
              </h3>

              <div className="mt-5 space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-medium text-ink">
                    Report Status
                  </label>

                  <select
                    value={status}
                    onChange={(event) =>
                      setStatus(event.target.value as ReportStatus)
                    }
                    className="w-full rounded-ui border border-line bg-cream px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-ink">
                    Assign Department
                  </label>

                  <select
                    value={department}
                    onChange={(event) =>
                      setDepartment(event.target.value)
                    }
                    className="w-full rounded-ui border border-line bg-cream px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
                  >
                    {departments.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-ink">
                    Administrative Note
                  </label>

                  <textarea
                    rows={4}
                    value={adminNote}
                    onChange={(event) =>
                      setAdminNote(event.target.value)
                    }
                    placeholder="Add an internal note about this report..."
                    className="w-full resize-none rounded-ui border border-line bg-cream px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-subtle focus:border-accent"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSave}
                  className="flex w-full items-center justify-center gap-2 rounded-ui bg-accent px-4 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </section>

            {/* Reminder */}
            <div className="rounded-ui border border-line bg-cream p-4">
              <div className="flex items-center gap-2 text-ink">
                <Clock3 size={16} />
                <p className="text-sm font-medium">
                  Management reminder
                </p>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Keep report statuses updated so students can follow the progress of their submissions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}