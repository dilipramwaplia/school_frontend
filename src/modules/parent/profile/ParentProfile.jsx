import { useQuery } from "@tanstack/react-query";
import {
  User,
  Mail,
  Phone,
  Users,
  CalendarDays,
  MapPin,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Calendar,
  Clock,
  BookOpen,
  Heart,
  UserCheck,
  Link as LinkIcon,
} from "lucide-react";
import { useParentProfile } from "../../../hooks/useQueryMutations";

// ─── SKELETON LOADER ──────────────────────────────────────────────────────────
const ProfileSkeleton = () => (
  <div className="animate-pulse flex flex-col gap-6">
    <div className="h-20 bg-surface-card rounded-2xl border border-border"></div>
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="col-span-1 flex flex-col gap-6">
        <div className="h-[400px] bg-surface-card rounded-2xl border border-border"></div>
      </div>
      <div className="col-span-2 flex flex-col gap-4">
        <div className="h-40 bg-surface-card rounded-2xl border border-border"></div>
        <div className="h-40 bg-surface-card rounded-2xl border border-border"></div>
      </div>
    </div>
  </div>
);

// ─── INFO ROW HELPER ──────────────────────────────────────────────────────────
const InfoRow = ({ label, value, icon: Icon, isEmail, isDate }) => (
  <div className="flex items-start gap-3 text-sm py-1">
    {Icon && (
      <div className="mt-0.5 p-1.5 bg-primary/5 rounded-lg text-text-secondary">
        <Icon size={16} />
      </div>
    )}
    <div className="flex-1">
      <span className="text-text-secondary block text-[11px] uppercase tracking-wider font-semibold mb-0.5">
        {label}
      </span>
      <span
        className={`font-medium ${
          isEmail ? "text-primary lowercase" : "text-text-primary"
        } ${!isDate ? "capitalize" : ""}`}
      >
        {value || "Not Provided"}
      </span>
    </div>
  </div>
);

// ─── CHILD CARD ───────────────────────────────────────────────────────────────
const ChildCard = ({ child, session }) => {
  const calculateAge = (dob) => {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const age = calculateAge(child.dob);
  const formattedDob = child.dob
    ? new Date(child.dob).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "N/A";
  const formattedLinkedAt = child.linkedAt
    ? new Date(child.linkedAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  const getRelationBadge = (relation) => {
    const badges = {
      father: { label: "Son/Daughter", icon: Heart, color: "primary" },
      mother: { label: "Son/Daughter", icon: Heart, color: "primary" },
      guardian: { label: "Ward", icon: UserCheck, color: "info" },
    };
    const badge = badges[relation] || { label: "Child", icon: Users, color: "primary" };
    return badge;
  };

  const relationBadge = getRelationBadge(child.relation);

  return (
    <div className="group bg-surface-card border border-border rounded-2xl p-5 hover:shadow-md hover:border-primary/40 transition-all duration-300 relative overflow-hidden">
      {/* Subtle accent line on the left */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary/20 group-hover:bg-primary transition-colors duration-300"></div>

      <div className="flex flex-col lg:flex-row gap-5 items-start">
        {/* Child Avatar & Name */}
        <div className="flex items-center gap-4 min-w-[220px]">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 text-primary flex items-center justify-center font-bold text-lg uppercase border border-primary/10">
            {child.firstName?.charAt(0)}
            {child.lastName?.charAt(0)}
          </div>
          <div>
            <h4 className="text-base font-bold text-text-primary capitalize group-hover:text-primary transition-colors">
              {child.firstName} {child.lastName}
            </h4>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <span className="text-xs font-semibold text-text-secondary bg-surface-page px-2 py-0.5 rounded border border-border">
                {child.admissionNumber}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-primary/5 text-primary border border-primary/10">
                {relationBadge.label}
              </span>
            </div>
          </div>
        </div>

        {/* Divider for mobile */}
        <div className="w-full h-px bg-border/50 lg:hidden"></div>

        {/* Details Grid */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-4 w-full">
          <div className="flex items-center gap-2 text-[13px] text-text-secondary">
            <GraduationCap size={14} className="text-primary/70" />
            <span className="capitalize">
              Class {child.currentEnrollment?.class?.name || "N/A"}-
              {child.currentEnrollment?.section?.name || "N/A"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-text-secondary">
            <CalendarDays size={14} className="text-primary/70" />
            <span>{formattedDob}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-text-secondary">
            <User size={14} className="text-primary/70" />
            <span className="capitalize">{child.gender || "N/A"}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-text-secondary">
            <BookOpen size={14} className="text-primary/70" />
            <span>Roll No: {child.currentEnrollment?.rollNumber || "N/A"}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-text-secondary">
            <Clock size={14} className="text-primary/70" />
            <span>Age: {age ? `${age} years` : "N/A"}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-text-secondary">
            <LinkIcon size={14} className="text-primary/70" />
            <span>Linked: {formattedLinkedAt}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-text-secondary col-span-2 md:col-span-3">
            <MapPin size={14} className="text-primary/70 flex-shrink-0" />
            <span className="truncate">{child.address || "Address not provided"}</span>
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex flex-col gap-2 self-start">
          {child.isActive && (
            <span className="px-2.5 py-1 rounded-md bg-success/10 text-success text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 border border-success/20 whitespace-nowrap">
              <ShieldCheck size={12} /> Active
            </span>
          )}
          {child.isPrimary && (
            <span className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 border border-primary/20 whitespace-nowrap">
              <Heart size={12} /> Primary Contact
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function ParentProfile() {
  // Fetch Parent Profile API
  const { data: response, isLoading } = useParentProfile();

  const parent = response?.data?.parent;
  const activeSession = response?.data?.activeSession;
  const childrenList = response?.data?.children || [];
  const childrenCount = response?.data?.childrenCount || 0;

  console.log(parent, childrenList);

  if (isLoading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-surface-page">
        <ProfileSkeleton />
      </div>
    );
  }

  if (!parent) {
    return (
      <div className="p-6 lg:p-8 min-h-screen bg-surface-page flex flex-col items-center justify-center text-center animate-fadeUp">
        <div className="w-20 h-20 bg-surface-card rounded-full flex items-center justify-center mb-4 border border-border shadow-sm">
          <User className="text-text-secondary opacity-50" size={32} />
        </div>
        <h3 className="text-lg font-bold text-text-primary mb-1">
          Profile Not Found
        </h3>
        <p className="text-sm text-text-secondary max-w-sm">
          We could not load your profile information. Please contact the school
          administration.
        </p>
      </div>
    );
  }

  // Get primary initials for the avatar
  const initials = parent.guardianName
    ? parent.guardianName.substring(0, 2).toUpperCase()
    : parent.fatherName
    ? parent.fatherName.substring(0, 2).toUpperCase()
    : "PR";

  const formattedCreatedAt = parent.createdAt
    ? new Date(parent.createdAt).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
      })
    : "N/A";

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-surface-page animate-fadeUp">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-['Syne'] font-bold text-text-heading flex items-center gap-2">
          <User className="text-primary" size={24} />
          Parent Profile
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary mt-1">
          Manage your contact information and view your children's details.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* ─── LEFT COLUMN: PARENT DETAILS ─── */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Main ID Card */}
          <div className="bg-surface-card border border-border rounded-2xl overflow-hidden shadow-sm relative">
            {/* Top color block */}
            <div className="h-24 bg-gradient-to-r from-primary/80 to-primary/40 relative">
              {/* Decorative blobs */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-surface-page/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-surface-page/10 rounded-full blur-2xl"></div>
            </div>

            <div className="px-6 pb-6 relative">
              {/* Avatar overlapping header */}
              <div className="absolute -top-20 left-6 w-20 h-20 rounded-2xl bg-surface-page border-4 border-surface-card flex items-center justify-center shadow-sm">
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 text-primary flex items-center justify-center text-2xl font-['Syne'] font-bold">
                  {initials}
                </div>
              </div>

              <div className="mt-12 flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-bold text-text-heading capitalize">
                    {parent.guardianName || parent.fatherName}
                  </h2>
                  <p className="text-xs text-text-secondary font-medium">
                    {parent.guardianName === parent.fatherName
                      ? "Father & Guardian"
                      : "Primary Guardian"}
                  </p>
                </div>
                {parent.isActive && parent.userStatus === "active" && (
                  <span className="px-2.5 py-1 rounded-md bg-success/10 text-success text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 border border-success/20">
                    <ShieldCheck size={12} /> Active
                  </span>
                )}
              </div>

              <div className="mt-8 space-y-4 border-t border-border/50 pt-5">
                <InfoRow
                  label="Email Address"
                  value={parent.email}
                  icon={Mail}
                  isEmail
                />
                <InfoRow
                  label="Mobile Number"
                  value={parent.phone ? `+91 ${parent.phone}` : null}
                  icon={Phone}
                />
                <InfoRow
                  label="Father's Name"
                  value={parent.fatherName}
                  icon={User}
                />
                <InfoRow
                  label="Mother's Name"
                  value={parent.motherName}
                  icon={User}
                />
                <InfoRow
                  label="Guardian's Name"
                  value={parent.guardianName}
                  icon={UserCheck}
                />
                <InfoRow
                  label="Occupation"
                  value={parent.occupation}
                  icon={Briefcase}
                />
                <InfoRow
                  label="Address"
                  value={parent.address}
                  icon={MapPin}
                />
                <InfoRow
                  label="Member Since"
                  value={formattedCreatedAt}
                  icon={CalendarDays}
                  isDate
                />
              </div>

              {/* Active Session Info */}
              {activeSession && (
                <div className="mt-6 pt-4 border-t border-border/50">
                  <div className="bg-primary/5 rounded-xl p-3 border border-primary/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="text-primary" size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        Current Session
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-text-primary">
                      {activeSession.name}
                    </p>
                    <p className="text-[11px] text-text-secondary mt-1">
                      {new Date(activeSession.startDate).toLocaleDateString(
                        "en-GB",
                        { day: "numeric", month: "short", year: "numeric" }
                      )}{" "}
                      -{" "}
                      {new Date(activeSession.endDate).toLocaleDateString(
                        "en-GB",
                        { day: "numeric", month: "short", year: "numeric" }
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── RIGHT COLUMN: LINKED CHILDREN ─── */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="flex items-center gap-2 mb-2">
            <Users className="text-primary" size={20} />
            <h3 className="text-lg font-['Syne'] font-bold text-text-heading">
              Children ({childrenCount})
            </h3>
          </div>

          {childrenList.length > 0 ? (
            <div className="grid gap-4">
              {childrenList.map((child) => (
                <ChildCard
                  key={child.studentId}
                  child={child}
                  session={activeSession}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-surface-card border border-dashed border-border rounded-2xl">
              <div className="w-16 h-16 bg-surface-page rounded-full flex items-center justify-center mb-4 border border-border">
                <Users className="text-text-secondary opacity-60" size={28} />
              </div>
              <h3 className="text-[16px] font-bold text-text-primary mb-1">
                No Children Linked
              </h3>
              <p className="text-sm text-text-secondary max-w-[280px]">
                There are currently no students linked to this parent account.
                Please contact the school administration.
              </p>
            </div>
          )}

          {/* Additional Info Note */}
          {childrenList.length > 0 && (
            <div className="mt-4 p-4 bg-info/5 rounded-xl border border-info/10">
              <p className="text-xs text-text-secondary flex items-center gap-2">
                <ShieldCheck size={14} className="text-info" />
                For any changes in personal information or to add a new child,
                please contact the school administration.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}