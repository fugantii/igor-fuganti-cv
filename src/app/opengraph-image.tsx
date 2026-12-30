import { ImageResponse } from "next/og";

export const alt =
  "Igor Fuganti — IT Voice Communications Engineer | Avaya & Contact Center Specialist";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F8FAFC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          borderTop: "14px solid #0F2A4A",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              backgroundColor: "#ECFDF5",
              color: "#065F46",
              border: "2px solid #A7F3D0",
              borderRadius: "9999px",
              padding: "10px 22px",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            German / EU Citizen • Relocating to Essen, NRW (Spring 2027)
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginTop: "12px",
            }}
          >
            <div
              style={{
                fontSize: "68px",
                fontWeight: 700,
                color: "#0F2A4A",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              Igor Fuganti
            </div>
            <div
              style={{
                fontSize: "34px",
                fontWeight: 600,
                color: "#1E293B",
                lineHeight: 1.25,
              }}
            >
              IT Voice Communications Engineer | Avaya &amp; Contact Center
              Specialist
            </div>
          </div>

          <div
            style={{
              fontSize: "24px",
              color: "#475569",
              lineHeight: 1.45,
              marginTop: "8px",
            }}
          >
            Enterprise Telephony (CM, SM, AEP, CMS, NICE) • Multi-Carrier SIP
            &amp; E1 • RHEL Linux &amp; SQL Server
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E2E8F0",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#475569",
            fontWeight: 500,
          }}
        >
          <div>23+ Years Experience • 24/7 Mission-Critical Support</div>
          <div style={{ color: "#0F2A4A", fontWeight: 700 }}>
            Executive Profile &amp; Lebenslauf
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
