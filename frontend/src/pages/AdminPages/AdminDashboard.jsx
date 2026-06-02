import React from "react";
import { Link } from "react-router-dom";

const actionCards = [
  {
    title: "Contact Messages",
    description: "View and manage all contact queries submitted through the website.",
    path: "/admin/contact",
    cta: "Open Messages",
  },
  {
    title: "Soil Testing Requests",
    description: "Review and manage farmer soil testing requests and submitted details.",
    path: "/admin/soil-testing",
    cta: "Open Requests",
  },
  {
    title: "Manage Blogs",
    description: "Create, edit, and organize blog content from this module.",
    path: "/admin/blogs",
    cta: "Open Blogs",
  },
  {
    title: "Manage Products",
    description: "Add, update, and remove products shown on the user product page.",
    path: "/admin/products",
    cta: "Open Products",
  },
  {
    title: "Manage Users",
    description: "View all registered users, update roles, and remove unwanted accounts.",
    path: "/admin/users",
    cta: "Open Users",
  },
  {
    title: "Manage Orders",
    description: "Track customer orders with delivery details, items and payment status.",
    path: "/admin/orders",
    cta: "Open Orders",
  },
];

const AdminDashboard = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f6fbf8] to-[#eef6f1] px-4 py-8 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-[#1f8f5f] p-6 text-white shadow-lg sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-green-100">
            Admin Panel
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Dashboard</h1>
          <p className="mt-2 max-w-3xl text-sm text-green-50 sm:text-base">
            Access core admin operations from one place. Use the quick actions
            below to manage contact messages, soil testing requests, and blog
            content efficiently.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {actionCards.map((card) => (
            <article
              key={card.title}
              className="rounded-xl border border-green-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-gray-900">{card.title}</h2>
              <p className="mt-2 text-sm text-gray-600">{card.description}</p>

              <Link
                to={card.path}
                className="mt-5 inline-flex items-center rounded-md bg-[#1f8f5f] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#18754d]"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;
