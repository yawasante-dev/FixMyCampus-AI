import {
  UserRound,
  Mail,
  Building2,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import { DashboardLayout } from "../../components/DashboardLayout";
import { useAuth } from "../../context/authContextValue";

function AdminProfile() {
  const { profile } = useAuth();

  if (!profile) {
    return (
      <DashboardLayout title="Admin Profile">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <p className="text-gray-500">
            Unable to load your profile information.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  const initials = profile.full_name
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const createdDate = profile.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not available";

  const profileDetails = [
    {
      label: "Full Name",
      value: profile.full_name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: profile.email,
      icon: Mail,
    },
    {
      label: "Institution",
      value: profile.institution,
      icon: Building2,
    },
    {
      label: "Account Role",
      value: "Administrator",
      icon: ShieldCheck,
    },
    {
      label: "Member Since",
      value: createdDate,
      icon: CalendarDays,
    },
  ];

  return (
    <DashboardLayout title="Admin Profile">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Page Introduction */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            My Profile
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            View your administrator account information.
          </p>
        </div>

        {/* Profile Header */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="h-28 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500" />

          <div className="px-6 pb-6">
            <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-2xl font-bold text-blue-900 shadow-sm">
                  {initials}
                </div>

                <div className="pb-1">
                  <h3 className="text-xl font-bold text-gray-900">
                    {profile.full_name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {profile.email}
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                <ShieldCheck size={16} />
                Administrator
              </span>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Account Information
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Your registered account details.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {profileDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div
                  key={detail.label}
                  className="flex items-start gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4"
                >
                  <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      {detail.label}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold text-gray-900">
                      {detail.value || "Not available"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Administrator Notice */}
        <div className="flex gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5">
          <ShieldCheck
            size={24}
            className="shrink-0 text-blue-700"
          />

          <div>
            <h3 className="font-semibold text-blue-900">
              Administrator Account
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-blue-800">
              Your administrator account gives you access to campus
              issue management features, including reviewing reports,
              monitoring their progress, and managing resolutions.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminProfile;