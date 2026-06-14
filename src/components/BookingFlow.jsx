import { useState, useEffect } from "react"
import { fetchAvailability } from "../mocks/fetchAvailability"
import TimeSlotPicker from "./TimeSlotPicker"
import Loader from "./Loader"

const VENUES = [
  { id: "venue-1", name: "The Grand Hall" },
  { id: "venue-2", name: "The Oak Room" },
  { id: "venue-3", name: "The Rooftop" },
  { id: "venue-4", name: "The Cellar" },
]


const LAST_VENUE_KEY = "hearth_last_venue"

export default function BookingFlow() {
  const [venueId, setVenueId] = useState(
    () => localStorage.getItem(LAST_VENUE_KEY) ?? VENUES[0].id
  )
  const [slots, setSlots] = useState([])
  const [reason, setReason] = useState(null)
  const [loading, setLoading] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    localStorage.setItem(LAST_VENUE_KEY, venueId)
    setSelectedSlot(null)
    setConfirmed(false)
    setLoading(true)

    fetchAvailability(venueId).then((data) => {
      setSlots(data.available_slots)
      setReason(data.reason)
      setLoading(false)
    })
  }, [venueId])

  function handleReset() {
    setVenueId(VENUES[0].id)
  }

  function handleConfirm() {
    setConfirmed(true)
  }

  return (
    <div
      style={{
        maxWidth: "480px",
        margin: "40px auto",
        padding: "32px",
        borderRadius: "16px",
        border: "1px solid #e2e8f0",
        backgroundColor: "#fff",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ margin: "0 0 24px 0", fontSize: "22px", fontWeight: 700, color: "#0f172a" }}>
        Book a Venue
      </h1>

      {/* Venue selector */}
      <div style={{ marginBottom: "24px" }}>
        <label
          htmlFor="venue-select"
          style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#475569", marginBottom: "6px" }}
        >
          Venue
        </label>
        <select
          id="venue-select"
          value={venueId}
          onChange={(e) => setVenueId(e.target.value)}
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #e2e8f0",
            fontSize: "14px",
            color: "#0f172a",
            backgroundColor: "#f8fafc",
            cursor: "pointer",
          }}
        >
          {VENUES.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>
        <p style={{ margin: "6px 0 0 0", fontSize: "12px", color: "#94a3b8" }}>
          Your last venue has been remembered across sessions.
        </p>
      </div>

      {/* Slot area */}
      {loading ? (
        <Loader />
      ) : confirmed ? (
        <div
          role="alert"
          style={{
            padding: "24px",
            borderRadius: "12px",
            backgroundColor: "#f0fdf4",
            border: "1px solid #bbf7d0",
            textAlign: "center",
          }}
        >
          <p style={{ margin: "0 0 4px 0", fontWeight: 600, color: "#15803d", fontSize: "16px" }}>
            Booking Confirmed
          </p>
          <p style={{ margin: 0, fontSize: "14px", color: "#166534" }}>
            Your slot at {selectedSlot} has been reserved.
          </p>
        </div>
      ) : (
        <>
          <TimeSlotPicker
            slots={slots}
            reason={reason}
            onReset={handleReset}
            onSelectSlot={setSelectedSlot}
            selectedSlot={selectedSlot}
          />
          {selectedSlot && !reason && (
            <button
              onClick={handleConfirm}
              style={{
                marginTop: "24px",
                width: "100%",
                padding: "12px",
                backgroundColor: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "15px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Confirm {selectedSlot}
            </button>
          )}
        </>
      )}
    </div>
  )
}