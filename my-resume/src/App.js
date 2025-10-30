import React from "react";

export default function Resume() {
  const container = {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    color: "#111827",
    fontFamily: "Arial, sans-serif",
    padding: "2rem",
  };

  const card = {
    maxWidth: "800px",
    margin: "0 auto",
    backgroundColor: "white",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    borderRadius: "16px",
    padding: "2rem",
  };

  const sectionTitle = {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#1f2937",
    borderBottom: "2px solid #e5e7eb",
    paddingBottom: "0.25rem",
    marginBottom: "0.75rem",
  };

  const text = {
    color: "#374151",
    lineHeight: "1.6",
    fontSize: "1rem",
  };

  const headerTitle = {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: "0.25rem",
    textAlign: "center",
  };

  const headerContact = {
    color: "#6b7280",
    marginTop: "0.25rem",
    textAlign: "center",
    fontSize: "0.95rem",
  };

  const linkStyle = {
    color: "#2563eb",
    textDecoration: "none",
    marginLeft: "0.25rem",
  };

  const footer = {
    marginTop: "2rem",
    textAlign: "center",
    color: "#6b7280",
    fontSize: "0.875rem",
  };

  return (
    <div style={container}>
      <div style={card}>
        {/* Header */}
        <header
          style={{
            borderBottom: "1px solid #e5e7eb",
            paddingBottom: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <h1 style={headerTitle}>Tanmay Jadhav</h1>
          <p style={headerContact}>
            📧 jadhavtanmay723@gmail.com | 🌐
            <a
              href="https://github.com/TanmayJadhav723"
              style={linkStyle}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/TanmayJadhav723
            </a>{" "}
            |{" "}
            <a
              href="https://www.linkedin.com/in/tanmay-jadhav-b17094290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              style={linkStyle}
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/tanmay-jadhav
            </a>
          </p>
        </header>

        {/* Summary */}
        <section style={{ marginBottom: "1.5rem" }}>
          <h2 style={sectionTitle}>Summary</h2>
          <p style={text}>
            I am Tanmay Jadhav, an electronics enthusiast with hands-on
            experience working on embedded systems and automation projects. I
            have developed and implemented various hardware-driven systems using
            Raspberry Pi, ESP32, and Arduino. I possess knowledge of interfacing
            devices such as servos, LEDs, and LCD displays. My primary interests
            lie in embedded systems, automation, and intelligent hardware
            design.
          </p>
        </section>

        {/* Projects */}
        <section style={{ marginBottom: "1.5rem" }}>
          <h2 style={sectionTitle}>Projects</h2>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div>
              <h3 style={{ fontWeight: "600", fontSize: "1.125rem" }}>
                Speech-to-Text Plotter
              </h3>
              <p style={text}>
                In this project, along with my team, we created a voice-to-text
                plotter designed to assist individuals with disabilities such as
                dyslexia, which affects writing ability. The machine plots
                spoken words on paper using NEMA 17 stepper motors driven by a
                CNC shield on an Arduino, controlled by a Raspberry Pi —
                creating an independent and accessible system.
              </p>
            </div>

            <div>
              <h3 style={{ fontWeight: "600", fontSize: "1.125rem" }}>
                AI-Based Tomato Leaf Disease Detection
              </h3>
              <p style={text}>
                Fine-tuned a YOLO model to detect tomato leaf diseases using RGB
                and thermal images, aiding in smart and precise pesticide
                application for improved crop health monitoring.
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section style={{ marginBottom: "1.5rem" }}>
          <h2 style={sectionTitle}>Education</h2>
          <ul
            style={{ listStyleType: "none", paddingLeft: 0, lineHeight: "1.8" }}
          >
            <li>
              <p style={{ fontWeight: "600" }}>
                Pimpri Chinchwad College of Engineering (PCCoE), Pune — B.E.
                E&TC
              </p>
              <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                2023 – Present | CGPA: 8 / 10
              </p>
            </li>
            <li>
              <p style={{ fontWeight: "600" }}>
                Amity ,Bharuch (CBSE Board) 
              </p>
              <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                2021 – 2022 | 86% 
              </p>
            </li>
            <li>
              <p style={{ fontWeight: "600" }}>
              Amity ,Bharuch 
              </p>
              <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                2019 – 2020 | 80% 
              </p>
            </li>
          </ul>
        </section>

        {/* Skills */}
        <section>
          <h2 style={sectionTitle}>Skills</h2>
          <ul
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.5rem",
              color: "#374151",
            }}
          >
            <li>Languages: C, C++, Python, JavaScript</li>
            <li>Hardware: ESP32, Raspberry Pi, STM32, Arduino</li>
            <li>Tools: STM32CubeIDE, Arduino IDE, VS Code</li>
          </ul>
        </section>

        <footer style={footer}>Last updated: October 30, 2025</footer>
      </div>
    </div>
  );
}
