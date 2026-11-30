import { AdminHeader, InfoNote } from "@/components/admin/AdminUI";

export default function AdminAccountPage() {
  const adminUser = process.env.ADMIN_USERNAME?.trim() || "admin";

  return (
    <>
      <AdminHeader
        title="Admin Account"
        description="Current administrator session details."
      />

      <div className="mb-6">
        <InfoNote>
          Credentials are read from the <code>ADMIN_USERNAME</code> and{" "}
          <code>ADMIN_PASSWORD</code> environment variables. Password changes
          are made in the deployment environment, not stored in the database.
        </InfoNote>
      </div>

      <div className="card-surface p-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
          Signed in as
        </p>
        <p className="mt-1 text-xl font-extrabold text-slate-900">{adminUser}</p>
        <p className="mt-4 text-sm text-slate-500">
          Session expires after 8 hours. Signing out clears the session cookie.
        </p>
      </div>
    </>
  );
}