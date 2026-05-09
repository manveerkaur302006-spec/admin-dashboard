import React, { useState } from "react";

import {
  Search,
  Bell,
  ShieldCheck,
  Building2,
  Mail,
  Plus,
  Download,
  MoreVertical,
  ChevronDown,
  LayoutDashboard,
  Settings,
  CreditCard,
  Check,
  Users,
  Moon,
  Sun,
} from "lucide-react";

const organizations = [
  {
    id: 1,
    name: "CloudEdge",
    logo: "C",
    members: [
      {
        id: 1,
        name: "Rahul Kapoor",
        email: "rahul@cloudedge.com",
        role: "Manager",
      },
      {
        id: 2,
        name: "Nisha Verma",
        email: "nisha@cloudedge.com",
        role: "HR",
      },
      {
        id: 3,
        name: "Simran Kaur",
        email: "simran@cloudedge.com",
        role: "Developer",
      },
      {
        id: 4,
        name: "Arjun Patel",
        email: "arjun@cloudedge.com",
        role: "Developer",
      },
      {
        id: 5,
        name: "Priya Sharma",
        email: "priya@cloudedge.com",
        role: "Manager",
      },
      {
        id: 6,
        name: "Vikram Singh",
        email: "vikram@cloudedge.com",
        role: "Admin",
      },
    ],
  },

  {
    id: 2,
    name: "TechNova",
    logo: "T",
    members: [
      {
        id: 1,
        name: "Aarav Sharma",
        email: "aarav@technova.com",
        role: "Developer",
      },
    ],
  },

  {
    id: 3,
    name: "DataFlow",
    logo: "D",
    members: [
      {
        id: 1,
        name: "Ritika Jain",
        email: "ritika@dataflow.com",
        role: "HR",
      },
    ],
  },
];

export default function App() {
  const [selectedOrg, setSelectedOrg] = useState(
    organizations[0]
  );

  const [memberSearch, setMemberSearch] =
    useState("");

  const [orgSearch, setOrgSearch] =
    useState("");

  const [activeFilter, setActiveFilter] =
    useState("All");

  const [selectedMembers, setSelectedMembers] =
    useState([]);

  const [darkMode, setDarkMode] =
    useState(false);

  const filters = [
    "All",
    "Admin",
    "Developer",
    "Manager",
    "HR",
  ];

  const filteredOrganizations =
    organizations.filter((org) =>
      org.name
        .toLowerCase()
        .includes(orgSearch.toLowerCase())
    );

  const filteredMembers =
    selectedOrg.members.filter((member) => {
      const matchesSearch = member.name
        .toLowerCase()
        .includes(memberSearch.toLowerCase());

      const matchesFilter =
        activeFilter === "All" ||
        member.role === activeFilter;

      return matchesSearch && matchesFilter;
    });

  const toggleMember = (id) => {
    if (selectedMembers.includes(id)) {
      setSelectedMembers(
        selectedMembers.filter(
          (memberId) => memberId !== id
        )
      );
    } else {
      setSelectedMembers([
        ...selectedMembers,
        id,
      ]);
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("");
  };

  const getRoleStyle = (role) => {
    switch (role) {
      case "Manager":
        return "bg-green-100 text-green-700";

      case "Developer":
        return "bg-indigo-100 text-indigo-700";

      case "HR":
        return "bg-pink-100 text-pink-700";

      case "Admin":
        return "bg-emerald-100 text-emerald-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div
      className={`min-h-screen flex overflow-hidden transition-all duration-300 ${
        darkMode
          ? "bg-[#0F172A] text-white"
          : "bg-[#F5F7FA] text-slate-900"
      }`}
    >
      {/* Sidebar */}
      <div
        className={`w-[280px] flex-shrink-0 min-h-screen flex flex-col transition-all duration-300 ${
          darkMode
            ? "bg-[#111827]"
            : "bg-[#2B2E5B]"
        }`}
      >
        {/* Logo */}
        <div className="px-7 py-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
              <ShieldCheck
                size={22}
                className="text-white"
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                Admin Panel
              </h1>

              <p className="text-white/60 text-sm mt-1">
                Enterprise Console
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="px-5 pt-8 space-y-3">
          {[
            {
              icon: LayoutDashboard,
              label: "Dashboard",
            },
            {
              icon: Building2,
              label: "Organizations",
            },
            {
              icon: Users,
              label: "Admins",
            },
            {
              icon: CreditCard,
              label: "Billing",
            },
            {
              icon: Settings,
              label: "Settings",
            },
          ].map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all ${
                index === 0
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <item.icon size={20} />

              <span className="font-medium">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Organizations */}
        <div className="px-5 mt-10">
          <div className="flex items-center justify-between mb-5">
            <p className="text-xs tracking-[0.2em] uppercase text-white/40 font-bold">
              Organizations
            </p>

            <Plus
              size={18}
              className="text-white/60 cursor-pointer"
            />
          </div>

          {/* Search Organizations */}
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl mb-5 bg-white/10">
            <Search
              size={16}
              className="text-white/50"
            />

            <input
              type="text"
              placeholder="Search organizations..."
              value={orgSearch}
              onChange={(e) =>
                setOrgSearch(e.target.value)
              }
              className="bg-transparent outline-none text-sm text-white placeholder:text-white/40 w-full"
            />
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {filteredOrganizations.map((org) => (
              <button
                key={org.id}
                onClick={() =>
                  setSelectedOrg(org)
                }
                className={`w-full relative flex items-center gap-4 px-4 py-4 rounded-xl transition-all ${
                  selectedOrg.id === org.id
                    ? "bg-white/10 border border-white/10"
                    : "hover:bg-white/5"
                }`}
              >
                {selectedOrg.id === org.id && (
                  <div className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-indigo-400"></div>
                )}

                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {org.logo}
                </div>

                <div className="text-left min-w-0">
                  <p className="text-white font-medium truncate">
                    {org.name}
                  </p>

                  <p className="text-white/50 text-sm mt-1">
                    {org.members.length} Members
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Admins */}
        <div className="px-5 mt-10">
          <p className="text-xs tracking-[0.2em] uppercase text-white/40 font-bold mb-5">
            Dashboard Admins
          </p>

          <div className="space-y-4">
            {[
              {
                name: "Manveer Kaur",
                role: "Super Admin",
                initials: "MK",
                color:
                  "from-orange-500 to-pink-500",
              },

              {
                name: "Rahul Kapoor",
                role: "Admin",
                initials: "RK",
                color:
                  "from-pink-500 to-purple-500",
              },
            ].map((admin, index) => (
              <div
                key={index}
                className="flex items-center gap-4"
              >
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${admin.color} flex items-center justify-center text-white font-semibold`}
                >
                  {admin.initials}
                </div>

                <div className="min-w-0">
                  <p className="text-white font-medium truncate">
                    {admin.name}
                  </p>

                  <p className="text-white/50 text-sm">
                    {admin.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Profile */}
        <div className="mt-auto border-t border-white/10 px-5 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                MK
              </div>

              <div className="min-w-0">
                <p className="text-white font-medium truncate">
                  Manveer Kaur
                </p>

                <p className="text-white/50 text-sm">
                  Super Admin
                </p>
              </div>
            </div>

            <ChevronDown
              size={18}
              className="text-white/60"
            />
          </div>
        </div>
      </div>

      {/* Main */}
      <div
        className={`flex-1 min-w-0 overflow-auto transition-all duration-300 ${
          darkMode ? "bg-[#0F172A]" : ""
        }`}
      >
        {/* Navbar */}
        <div className="px-6 md:px-10 py-7 flex items-center justify-between gap-6">
          {/* Search */}
          <div
            className={`flex items-center gap-4 min-w-0 flex-1 ${
              darkMode
                ? "text-slate-400"
                : "text-slate-400"
            }`}
          >
            <Search
              size={22}
              className="flex-shrink-0"
            />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-base w-full"
            />
          </div>

          {/* Right */}
          <div className="flex items-center gap-6 flex-shrink-0">
            {/* Theme Toggle */}
            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                darkMode
                  ? "bg-white/10 hover:bg-white/20 text-white"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {darkMode ? (
                <Sun size={20} />
              ) : (
                <Moon size={20} />
              )}
            </button>

            {/* Notification */}
            <button className="relative">
              <Bell
                size={22}
                className={
                  darkMode
                    ? "text-slate-300"
                    : "text-slate-500"
                }
              />

              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
            </button>

            {/* Profile */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                MK
              </div>

              <div className="hidden md:block">
                <p className="font-semibold">
                  Manveer Kaur
                </p>

                <p
                  className={`text-sm ${
                    darkMode
                      ? "text-slate-400"
                      : "text-slate-500"
                  }`}
                >
                  Super Admin
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="px-6 md:px-10">
          <div className="flex flex-wrap items-center gap-4">
            <h1
              className={`text-3xl md:text-5xl font-bold tracking-tight ${
                darkMode
                  ? "text-white"
                  : "text-slate-900"
              }`}
            >
              {selectedOrg.name}
            </h1>

            <div className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-medium">
              {selectedOrg.members.length} Members
            </div>
          </div>

          <p
            className={`text-base md:text-lg mt-4 ${
              darkMode
                ? "text-slate-400"
                : "text-slate-500"
            }`}
          >
            Manage organization members and
            permissions
          </p>
        </div>

        {/* Stats */}
        <div className="px-6 md:px-10 mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[
            {
              title: "Total Members",
              value: "12",
              icon: Users,
              badge: "+2 this month",
              gradient:
                "from-indigo-500 to-purple-600",
            },

            {
              title: "Active Projects",
              value: "5",
              icon: Building2,
              badge: "+1 this week",
              gradient:
                "from-purple-500 to-pink-500",
            },

            {
              title: "Administrators",
              value: "2",
              icon: ShieldCheck,
              gradient:
                "from-blue-500 to-indigo-600",
            },
          ].map((card, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 shadow-[0_6px_24px_rgba(0,0,0,0.05)] border ${
                darkMode
                  ? "bg-[#1E293B] border-slate-700"
                  : "bg-white border-slate-100"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg`}
                >
                  <card.icon
                    size={24}
                    className="text-white"
                  />
                </div>

                {card.badge && (
                  <div className="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-600">
                    ↗ {card.badge}
                  </div>
                )}
              </div>

              <p
                className={`mt-8 ${
                  darkMode
                    ? "text-slate-400"
                    : "text-slate-500"
                }`}
              >
                {card.title}
              </p>

              <h2 className="text-5xl font-bold mt-3">
                {card.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="px-6 md:px-10 mt-10 pb-10">
          <div
            className={`rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border overflow-x-auto ${
              darkMode
                ? "bg-[#1E293B] border-slate-700"
                : "bg-white border-slate-100"
            }`}
          >
            <div className="min-w-[950px]">
              {/* Toolbar */}
              <div
                className={`p-6 border-b ${
                  darkMode
                    ? "border-slate-700"
                    : "border-slate-100"
                }`}
              >
                {/* Search */}
                <div
                  className={`flex items-center gap-4 px-5 py-4 rounded-2xl ${
                    darkMode
                      ? "bg-[#0F172A]"
                      : "bg-[#F4F6FA]"
                  }`}
                >
                  <Search
                    size={20}
                    className="text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Search members..."
                    value={memberSearch}
                    onChange={(e) =>
                      setMemberSearch(
                        e.target.value
                      )
                    }
                    className="bg-transparent outline-none w-full text-base"
                  />
                </div>

                {/* Toolbar Bottom */}
                <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
                  {/* Filters */}
                  <div className="flex flex-wrap items-center gap-3">
                    {filters.map((filter) => (
                      <button
                        key={filter}
                        onClick={() =>
                          setActiveFilter(filter)
                        }
                        className={`px-5 py-3 rounded-xl font-medium transition-all ${
                          activeFilter === filter
                            ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
                            : darkMode
                            ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-4">
                    <button
                      className={`px-5 py-3 border shadow-sm rounded-xl transition-all ${
                        darkMode
                          ? "border-slate-700 bg-slate-800 hover:bg-slate-700"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Download size={18} />
                        Export CSV
                      </div>
                    </button>

                    <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 shadow-lg text-white font-medium transition-all">
                      Add Member
                    </button>
                  </div>
                </div>
              </div>

              {/* Header */}
              <div
                className={`grid grid-cols-[50px_minmax(180px,2fr)_minmax(220px,2fr)_140px_50px] px-8 py-5 border-b ${
                  darkMode
                    ? "border-slate-700"
                    : "border-slate-100"
                }`}
              >
                <div></div>

                <div
                  className={`text-[11px] uppercase tracking-[0.2em] font-bold ${
                    darkMode
                      ? "text-slate-400"
                      : "text-slate-500"
                  }`}
                >
                  Name
                </div>

                <div
                  className={`text-[11px] uppercase tracking-[0.2em] font-bold ${
                    darkMode
                      ? "text-slate-400"
                      : "text-slate-500"
                  }`}
                >
                  Email
                </div>

                <div
                  className={`text-[11px] uppercase tracking-[0.2em] font-bold ${
                    darkMode
                      ? "text-slate-400"
                      : "text-slate-500"
                  }`}
                >
                  Role
                </div>

                <div
                  className={`text-[11px] uppercase tracking-[0.2em] font-bold text-right ${
                    darkMode
                      ? "text-slate-400"
                      : "text-slate-500"
                  }`}
                >
                  Actions
                </div>
              </div>

              {/* Rows */}
              {filteredMembers.map((member) => (
                <div
                  key={member.id}
                  className={`grid grid-cols-[50px_minmax(180px,2fr)_minmax(220px,2fr)_140px_50px] items-center px-8 py-6 border-b transition-all ${
                    darkMode
                      ? "border-slate-700 hover:bg-slate-800/50"
                      : "border-slate-100 hover:bg-slate-50/50"
                  }`}
                >
                  {/* Checkbox */}
                  <div className="flex items-center justify-center">
                    <button
                      onClick={() =>
                        toggleMember(member.id)
                      }
                      className={`w-[16px] h-[16px] rounded-[5px] border flex items-center justify-center transition-all ${
                        selectedMembers.includes(
                          member.id
                        )
                          ? "bg-indigo-600 border-indigo-600"
                          : darkMode
                          ? "border-slate-600"
                          : "border-slate-300"
                      }`}
                    >
                      {selectedMembers.includes(
                        member.id
                      ) && (
                        <Check
                          size={10}
                          strokeWidth={3}
                          className="text-white"
                        />
                      )}
                    </button>
                  </div>

                  {/* Name */}
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                        member.role === "Manager"
                          ? "bg-blue-500"
                          : member.role === "HR"
                          ? "bg-purple-500"
                          : member.role === "Admin"
                          ? "bg-red-500"
                          : "bg-green-500"
                      }`}
                    >
                      {getInitials(member.name)}
                    </div>

                    <p
                      className={`font-medium truncate ${
                        darkMode
                          ? "text-white"
                          : "text-slate-800"
                      }`}
                    >
                      {member.name}
                    </p>
                  </div>

                  {/* Email */}
                  <div
                    className={`flex items-center gap-3 min-w-0 ${
                      darkMode
                        ? "text-slate-400"
                        : "text-slate-500"
                    }`}
                  >
                    <Mail size={16} />

                    <span className="truncate">
                      {member.email}
                    </span>
                  </div>

                  {/* Role */}
                  <div>
                    <div
                      className={`inline-flex px-4 py-2 rounded-full text-sm font-medium ${getRoleStyle(
                        member.role
                      )}`}
                    >
                      {member.role}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end">
                    <button
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        darkMode
                          ? "hover:bg-slate-700"
                          : "hover:bg-slate-100"
                      }`}
                    >
                      <MoreVertical
                        size={18}
                        className={
                          darkMode
                            ? "text-slate-400"
                            : "text-slate-500"
                        }
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}