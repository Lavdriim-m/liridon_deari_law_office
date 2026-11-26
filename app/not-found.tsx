import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="sq">
      <body
        style={{
          fontFamily: "Georgia, serif",
          backgroundColor: "#F5EFE1",
          color: "#14110E",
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
            letterSpacing: "0.22em",
            fontSize: "0.72rem",
            color: "#B6894A",
            marginBottom: "1.5rem",
          }}
        >
          404 — Faqja nuk u gjet
        </p>
        <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", margin: "0 0 1rem" }}>
          Kjo faqe nuk ekziston.
        </h1>
        <p style={{ maxWidth: "40ch", marginBottom: "2rem" }}>
          Ju lutemi kthehuni në faqen kryesore ose na kontaktoni drejtpërdrejt.
        </p>
        <Link href="/" style={{ color: "#141E3C", textDecoration: "underline" }}>
          Kthehu në faqen kryesore
        </Link>
      </body>
    </html>
  );
}
