import { CalendarDaysIcon, LockClosedIcon, ClockIcon } from "@heroicons/react/24/outline"

const states = {
  fully_booked: {
    title: "No slots available",
    message: "This room is fully booked for the selected date. Try picking a different day.",
    suggestion: "Choose another date",
    icon: CalendarDaysIcon,
    bg: "#fee2e2",
    color: "#dc2626",
  },
  venue_closed: {
    title: "Venue is closed",
    message: "This venue isn't open on the selected date. Check their opening days and try again.",
    suggestion: "Check another date",
    icon: LockClosedIcon,
    bg: "#fef9c3",
    color: "#ca8a04",
  },
  outside_hours: {
    title: "Outside opening hours",
    message: "Your selected time falls outside this venue's operating hours (09:00 – 17:00).",
    suggestion: "Pick a time between 09:00 and 17:00",
    icon: ClockIcon,
    bg: "#dbeafe",
    color: "#2563eb",
  },
}

export default function EmptyState({ reason, onReset }) {
  const state = states[reason]

  if (!state) return null

  const { title, message, suggestion, icon: Icon, bg, color } = state

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
        padding: "40px 24px",
        textAlign: "center",
        backgroundColor: "#f8fafc",
        borderRadius: "12px",
        border: "1px solid #e2e8f0",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          backgroundColor: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon style={{ width: "24px", height: "24px", color }} />
      </div>
      <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: "#0f172a" }}>
        {title}
      </h2>
      <p style={{ margin: 0, fontSize: "14px", color: "#64748b", maxWidth: "280px" }}>
        {message}
      </p>
      <div
        style={{
          marginTop: "4px",
          padding: "8px 16px",
          backgroundColor: "#eff6ff",
          borderRadius: "8px",
          fontSize: "13px",
          color: "#2563eb",
          fontWeight: 500,
        }}
      >
        {suggestion}
      </div>
      <button
        onClick={onReset}
        style={{
          marginTop: "8px",
          padding: "10px 24px",
          backgroundColor: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "14px",
          fontWeight: 500,
          cursor: "pointer",
        }}
      >
        Try Again
      </button>
    </div>
  )
}