import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="sq">
      <body
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          backgroundColor: "#0B1022",
          color: "#ECE6D5",
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            textTransform: "uppercase",
            letterSpacing: "0.26em",
            fontSize: "0.72rem",
            color: "#C8A15B",
            marginBottom: "1.5rem",
          }}
        >
          404 — Faqja nuk u gjet
        </p>
        <h1
          style={{
            fontSize: "clamp(2.75rem, 7vw, 4.5rem)",
            margin: "0 0 1rem",
            color: "#ECE6D5",
            fontWeight: 400,
          }}
        >
          Kjo faqe nuk ekziston.
        </h1>
        <p style={{ maxWidth: "42ch", marginBottom: "2rem", color: "rgba(236,230,213,0.8)" }}>
          Ju lutemi kthehuni në faqen kryesore ose na kontaktoni drejtpërdrejt.
        </p>
        <Link
          href="/"
          style={{
            color: "#ECE6D5",
            textDecoration: "none",
            borderBottom: "1px solid #C8A15B",
            paddingBottom: "2px",
          }}
        >
          Kthehu në faqen kryesore →
        </Link>
      </body>
    </html>
  );
}
