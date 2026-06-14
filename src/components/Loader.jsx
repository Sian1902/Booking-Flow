export default function Loader() {
  return (
    <div style={{ display: "flex", gap: "6px", alignItems: "center", justifyContent: "center", padding: "40px 0" }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: "#2563eb",
            animation: `bounce 0.6s ease-in-out ${i * 0.15}s infinite alternate`,
          }}
        />
      ))}
      <style>{`
        @keyframes bounce {
          from { transform: translateY(0); opacity: 0.4; }
          to   { transform: translateY(-8px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}