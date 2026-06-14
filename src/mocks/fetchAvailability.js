const responses = {
    "venue-1":{
        available_slots: ["09:00", "10:00", "11:00", "14:00", "15:00"],
        reason: null,
    },
    "venue-2":{
        available_slots: [],
        reason: "fully_booked",
    },
    "venue-3":{
        available_slots: [],
        reason: "venue_closed",
    },
    "venue-4":{
        available_slots: [],
        reason: "outside_hours",
    },
}

export function fetchAvailability(venueId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(responses[venueId] ?? responses["venue-1"]);
    }, 2000);
  });
}