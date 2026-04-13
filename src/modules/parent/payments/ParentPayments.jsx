// import { useQuery } from "@tanstack/react-query";
// import {
//   Wallet,
//   ReceiptText,
//   CheckCircle2,
//   CalendarDays,
//   CreditCard,
//   AlertCircle,
//   IndianRupee,
//   User,
//   GraduationCap,
// } from "lucide-react";
// import api from "../../../api/apiConfig"; // Adjust path if necessary
// import { useParentPayments } from "../../../hooks/useQueryMutations";

// // ─── SKELETON LOADER ──────────────────────────────────────────────────────────
// const PaymentsSkeleton = () => (
//   <div className="animate-pulse space-y-8">
//     {[1, 2].map((studentIdx) => (
//       <div key={studentIdx} className="space-y-4">
//         {/* Student Header Skeleton */}
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 bg-surface-card rounded-full border border-border"></div>
//           <div className="h-5 bg-surface-card rounded w-48 border border-border"></div>
//         </div>
//         {/* Payment Cards Skeleton */}
//         <div className="grid gap-3">
//           {[1, 2].map((cardIdx) => (
//             <div
//               key={cardIdx}
//               className="h-24 bg-surface-card border border-border rounded-2xl"
//             ></div>
//           ))}
//         </div>
//       </div>
//     ))}
//   </div>
// );

// // ─── UTILS ────────────────────────────────────────────────────────────────────
// const formatCurrency = (amount) => {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(amount);
// };

// const formatDate = (dateString) => {
//   return new Date(dateString).toLocaleDateString("en-US", {
//     year: "numeric",
//     month: "short",
//     day: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

// const getStatusConfig = (status) => {
//   switch (status?.toUpperCase()) {
//     case "SUCCESS":
//     case "COMPLETED":
//       return {
//         color: "text-success",
//         bg: "bg-success/10",
//         border: "border-success/20",
//         icon: CheckCircle2,
//         text: "Success",
//       };
//     case "PENDING":
//       return {
//         color: "text-warning",
//         bg: "bg-warning/10",
//         border: "border-warning/20",
//         icon: AlertCircle,
//         text: "Pending",
//       };
//     case "FAILED":
//       return {
//         color: "text-error",
//         bg: "bg-error/10",
//         border: "border-error/20",
//         icon: AlertCircle,
//         text: "Failed",
//       };
//     default:
//       return {
//         color: "text-text-secondary",
//         bg: "bg-surface-page",
//         border: "border-border",
//         icon: ReceiptText,
//         text: status || "Unknown",
//       };
//   }
// };

// // ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

// export default function ParentPayments() {
//  const { data: response, isLoading } = useParentPayments();

//   // Assuming Axios wraps the response in `data`
//   const groupedPayments = response?.data || [];
//   console.log(groupedPayments)

//   return (
//     <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-surface-page animate-fadeUp">
//       {/* ─── HEADER ─── */}
//       <div className="mb-6 sm:mb-8">
//         <h1 className="text-xl sm:text-2xl font-['Montserrat'] font-bold text-text-heading flex items-center gap-2">
//           <Wallet className="text-primary" size={24} />
//           Fee & Payment History
//         </h1>
//         <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-lg">
//           Track all your transaction records, tuition fees, and payment statuses
//           across all your children.
//         </p>
//       </div>

//       {isLoading ? (
//         <PaymentsSkeleton />
//       ) : groupedPayments.length > 0 ? (
//         <div className="space-y-10">
//           {groupedPayments.map((studentGroup) => (
//             <div key={studentGroup.student._id} className="animate-fadeUp">
//               {/* Student Header */}
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold uppercase border border-primary/20 shadow-sm">
//                   {studentGroup.student.name.charAt(0)}
//                 </div>
//                 <h2 className="text-lg font-['Montserrat'] font-bold text-text-heading">
//                   {studentGroup.student.name}
//                 </h2>
//               </div>

//               {/* Transaction List */}
//               {studentGroup.payments && studentGroup.payments.length > 0 ? (
//                 <div className="grid gap-4">
//                   {studentGroup.payments.map((payment) => {
//                     const statusConfig = getStatusConfig(payment.status);
//                     const StatusIcon = statusConfig.icon;

//                     return (
//                       <div
//                         key={payment._id}
//                         className="group bg-surface-card border border-border rounded-2xl p-4 sm:p-5 hover:shadow-md hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
//                       >
//                         {/* Hover Accent Line */}
//                         <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/20 group-hover:bg-primary transition-colors duration-300"></div>

//                         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                           {/* Left: Amount & Transaction Info */}
//                           <div className="flex items-start gap-4">
//                             <div className="w-12 h-12 rounded-xl bg-surface-page border border-border flex items-center justify-center flex-shrink-0 text-text-secondary group-hover:text-primary transition-colors">
//                               <ReceiptText size={22} />
//                             </div>

//                             <div>
//                               <div className="flex items-center gap-1 mb-1">
//                                 <IndianRupee
//                                   size={16}
//                                   className="text-text-primary"
//                                 />
//                                 <span className="text-xl sm:text-2xl font-bold font-['Montserrat'] text-text-heading leading-none tracking-tight">
//                                   {payment.amount.toLocaleString("en-IN")}
//                                 </span>
//                               </div>
//                               <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-secondary font-medium">
//                                 <span className="flex items-center gap-1.5">
//                                   <GraduationCap
//                                     size={13}
//                                     className="opacity-70"
//                                   />
//                                   Class {payment.class?.name || "N/A"}
//                                 </span>
//                                 <span className="hidden sm:inline text-border">
//                                   •
//                                 </span>
//                                 <span className="flex items-center gap-1.5">
//                                   <CreditCard
//                                     size={13}
//                                     className="opacity-70"
//                                   />
//                                   {payment.paymentMode || "N/A"}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>

//                           {/* Right: Date & Status */}
//                           <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 border-t border-border sm:border-t-0 pt-3 sm:pt-0 mt-1 sm:mt-0">
//                             <div className="flex items-center gap-1.5 text-xs text-text-secondary font-medium">
//                               <CalendarDays size={13} className="opacity-70" />
//                               {formatDate(payment.paymentDate)}
//                             </div>

//                             <div
//                               className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}
//                             >
//                               <StatusIcon size={14} />
//                               {statusConfig.text}
//                             </div>
//                           </div>
//                         </div>

//                         {/* Remark Section (Optional) */}
//                         {payment.remark && (
//                           <div className="mt-3 text-xs text-text-secondary bg-surface-page p-2.5 rounded-lg border border-border/50 italic">
//                             <span className="font-semibold not-italic mr-1">
//                               Note:
//                             </span>{" "}
//                             {payment.remark}
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               ) : (
//                 <div className="p-6 bg-surface-card border border-border rounded-2xl text-center shadow-sm">
//                   <p className="text-sm text-text-secondary">
//                     No payment records found for this student.
//                   </p>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       ) : (
//         /* ─── EMPTY STATE ─── */
//         <div className="flex flex-col items-center justify-center py-20 text-center bg-surface-card border border-dashed border-border rounded-2xl animate-fadeUp shadow-sm">
//           <div className="w-16 h-16 bg-surface-page rounded-full flex items-center justify-center mb-4 border border-border">
//             <ReceiptText className="text-text-secondary opacity-50" size={32} />
//           </div>
//           <h3 className="text-[16px] font-bold text-text-primary mb-1">
//             No Payment History
//           </h3>
//           <p className="text-sm text-text-secondary max-w-[280px]">
//             You do not have any recorded transactions or fee payments at this
//             time.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }
import { useQuery } from "@tanstack/react-query";
import {
  Wallet,
  ReceiptText,
  CheckCircle2,
  CalendarDays,
  CreditCard,
  AlertCircle,
  IndianRupee,
  User,
  GraduationCap,
  TrendingUp,
  Clock,
  DollarSign,
  PieChart,
} from "lucide-react";
import api from "../../../api/apiConfig";
import { useParentPayments } from "../../../hooks/useQueryMutations";

// ─── SKELETON LOADER ──────────────────────────────────────────────────────────
const PaymentsSkeleton = () => (
  <div className="animate-pulse space-y-8">
    {[1].map((studentIdx) => (
      <div key={studentIdx} className="space-y-4">
        {/* Student Header Skeleton */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-surface-card rounded-full border border-border"></div>
          <div className="h-5 bg-surface-card rounded w-48 border border-border"></div>
        </div>
        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((cardIdx) => (
            <div key={cardIdx} className="h-24 bg-surface-card border border-border rounded-2xl"></div>
          ))}
        </div>
        {/* Payment Cards Skeleton */}
        <div className="grid gap-3">
          {[1, 2, 3].map((cardIdx) => (
            <div key={cardIdx} className="h-24 bg-surface-card border border-border rounded-2xl"></div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// ─── UTILS ────────────────────────────────────────────────────────────────────
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusConfig = (status) => {
  switch (status?.toUpperCase()) {
    case "SUCCESS":
    case "COMPLETED":
      return {
        color: "text-green-600",
        bg: "bg-green-50",
        border: "border-green-200",
        icon: CheckCircle2,
        text: "Success",
      };
    case "PENDING":
      return {
        color: "text-yellow-600",
        bg: "bg-yellow-50",
        border: "border-yellow-200",
        icon: Clock,
        text: "Pending",
      };
    case "FAILED":
      return {
        color: "text-red-600",
        bg: "bg-red-50",
        border: "border-red-200",
        icon: AlertCircle,
        text: "Failed",
      };
    default:
      return {
        color: "text-gray-600",
        bg: "bg-gray-50",
        border: "border-gray-200",
        icon: ReceiptText,
        text: status || "Unknown",
      };
  }
};

const getPaymentStatusBadge = (status) => {
  switch (status?.toLowerCase()) {
    case "paid":
      return {
        color: "text-green-600",
        bg: "bg-green-100",
        text: "Fully Paid",
        icon: CheckCircle2,
      };
    case "partial":
      return {
        color: "text-orange-600",
        bg: "bg-orange-100",
        text: "Partial Payment",
        icon: Clock,
      };
    case "unpaid":
      return {
        color: "text-red-600",
        bg: "bg-red-100",
        text: "Unpaid",
        icon: AlertCircle,
      };
    default:
      return {
        color: "text-gray-600",
        bg: "bg-gray-100",
        text: status || "Unknown",
        icon: ReceiptText,
      };
  }
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function ParentPayments() {
  const { data: response, isLoading } = useParentPayments();

  // Extract the data array from the response structure
  const studentsData = response?.data?.data || [];

  console.log("Students Data:", studentsData);

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ─── HEADER ─── */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="p-2 bg-blue-500 rounded-xl shadow-lg">
            <Wallet className="text-white" size={24} />
          </div>
          Fee & Payment Dashboard
        </h1>
        <p className="text-sm text-gray-600 mt-2 max-w-lg">
          Comprehensive view of your children's fee structure, payment history, and transaction details.
        </p>
      </div>

      {isLoading ? (
        <PaymentsSkeleton />
      ) : studentsData.length > 0 ? (
        <div className="space-y-8">
          {studentsData.map((studentGroup, index) => {
            const paymentStatusBadge = getPaymentStatusBadge(studentGroup.paymentStatus);
            const StatusIcon = paymentStatusBadge.icon;

            return (
              <div key={studentGroup.student?.userId || index} className="animate-fadeIn">
                {/* Student Header with Profile */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center font-bold text-xl border-2 border-white/30 shadow-lg">
                          {studentGroup.student?.name?.charAt(0) || "S"}
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-white">
                            {studentGroup.student?.name || "Unknown Student"}
                          </h2>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-blue-100 mt-1">
                            <span>📧 {studentGroup.student?.email || "No email"}</span>
                            <span>📞 {studentGroup.student?.phone || "No phone"}</span>
                            <span>🎓 Class {studentGroup.student?.className || "N/A"}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Payment Status Badge */}
                      <div className={`px-4 py-2 rounded-lg ${paymentStatusBadge.bg} border ${paymentStatusBadge.border} flex items-center gap-2`}>
                        <StatusIcon size={18} className={paymentStatusBadge.color} />
                        <span className={`font-semibold ${paymentStatusBadge.color}`}>
                          {paymentStatusBadge.text}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Fee Statistics Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-gray-50 border-b border-gray-200">
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 font-medium">Total Fee</span>
                        <DollarSign size={20} className="text-blue-500" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(studentGroup.totalFee)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Annual tuition fee</div>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 font-medium">Total Paid</span>
                        <TrendingUp size={20} className="text-green-500" />
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        {formatCurrency(studentGroup.totalPaid)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {((studentGroup.totalPaid / studentGroup.totalFee) * 100).toFixed(1)}% of total
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 font-medium">Pending Amount</span>
                        <Clock size={20} className="text-orange-500" />
                      </div>
                      <div className="text-2xl font-bold text-orange-600">
                        {formatCurrency(studentGroup.pendingAmount)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Due for payment</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="px-6 pt-4 pb-2">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Payment Progress</span>
                      <span>{((studentGroup.totalPaid / studentGroup.totalFee) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(studentGroup.totalPaid / studentGroup.totalFee) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Transaction History Section */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                      <ReceiptText size={20} className="text-blue-500" />
                      Transaction History
                      <span className="text-sm font-normal text-gray-500">
                        ({studentGroup.payments?.length || 0} transactions)
                      </span>
                    </h3>
                    <div className="text-sm text-gray-500">
                      Total: {formatCurrency(studentGroup.totalPaid)}
                    </div>
                  </div>

                  {studentGroup.payments && studentGroup.payments.length > 0 ? (
                    <div className="grid gap-3">
                      {studentGroup.payments.map((payment, paymentIndex) => {
                        const statusConfig = getStatusConfig(payment.status);
                        const StatusIconComponent = statusConfig.icon;

                        return (
                          <div
                            key={paymentIndex}
                            className="group bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
                          >
                            {/* Hover Accent Line */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              {/* Left: Amount & Transaction Info */}
                              <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0 text-gray-400 group-hover:text-blue-500 transition-colors">
                                  <ReceiptText size={22} />
                                </div>

                                <div>
                                  <div className="flex items-center gap-1 mb-1">
                                    <IndianRupee size={18} className="text-gray-600" />
                                    <span className="text-2xl font-bold text-gray-900 leading-none tracking-tight">
                                      {payment.amount?.toLocaleString("en-IN") || 0}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 font-medium">
                                    <span className="flex items-center gap-1.5">
                                      <CreditCard size={13} className="opacity-70" />
                                      {payment.paymentMode || "N/A"}
                                    </span>
                                    <span className="hidden sm:inline text-gray-300">•</span>
                                    <span className="flex items-center gap-1.5">
                                      <CalendarDays size={13} className="opacity-70" />
                                      {formatDate(payment.paymentDate)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Status Badge */}
                              <div
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider border ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}
                              >
                                <StatusIconComponent size={14} />
                                {statusConfig.text}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-8 bg-white border border-gray-200 rounded-xl text-center shadow-sm">
                      <div className="flex flex-col items-center gap-3">
                        <ReceiptText className="text-gray-300" size={48} />
                        <p className="text-gray-500">No payment records found</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* ─── EMPTY STATE ─── */
        <div className="flex flex-col items-center justify-center py-20 text-center bg-white border border-dashed border-gray-300 rounded-2xl shadow-sm">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-200">
            <ReceiptText className="text-gray-400" size={40} />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            No Payment History
          </h3>
          <p className="text-sm text-gray-500 max-w-xs">
            You don't have any recorded transactions or fee payments at this time.
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}