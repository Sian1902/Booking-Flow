import EmptyState from "./EmptyState"

export default function TimeSlotPicker({ slots, reason, onReset, onSelectSlot, selectedSlot }) {
  if (reason) {
    return <EmptyState reason={reason} onReset={onReset} />
  }

  return (
    <div>
      <h3 style={{ margin: "0 0 16px 0", fontSize: "16px", fontWeight: 600, color: "#0f172a" }}>
        Available Slots
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "10px",
        }}
      >
        {slots.map((slot) => {
          const isSelected = slot === selectedSlot
          return (
            <button
              key={slot}
              onClick={() => onSelectSlot(slot)}
              aria-pressed={isSelected}
              aria-label={`Book slot at ${slot}`}
              style={{
                padding: "12px 8px",
                borderRadius: "8px",
                border: isSelected ? "2px solid #2563eb" : "2px solid #e2e8f0",
                backgroundColor: isSelected ? "#eff6ff" : "#fff",
                color: isSelected ? "#2563eb" : "#0f172a",
                fontSize: "14px",
                fontWeight: isSelected ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {slot}
            </button>
          )
        })}
      </div>
    </div>
  )
}