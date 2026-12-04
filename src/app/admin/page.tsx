import React from "react";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAdminSession } from "@/lib/auth";
import { listCategories, listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  const categories = session ? listCategories(true) : [];
  const projects = session ? listProjects({ includeDrafts: true }) : [];

  return (
    <div className="flex min-h-screen flex-col bg-[#101010] text-white">
      <Navbar active="admin" />
      <main className="flex-1">
        <AdminDashboard
          initialAuthenticated={Boolean(session)}
          initialEmail={session?.email || ""}
          initialProjects={projects}
          initialCategories={categories}
        />
      </main>
      <Footer />
    </div>
  );
}
