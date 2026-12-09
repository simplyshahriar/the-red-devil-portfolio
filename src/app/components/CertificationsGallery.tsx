"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  recipient: string;
  issuedDate?: string;
  certificateId?: string;
  status: "Completed" | "In Progress" | "Verified";
  credentialUrl?: string;
  image?: string; // Path if available
  skills: string[];
  type: "certification" | "course";
  note?: string;
  isPlaceholder?: boolean;
};

export const certificatesData: Certificate[] = [
  {
    id: "centri-intro-osint",
    title: "Introduction to OSINT",
    issuer: "CENTRI",
    recipient: "HASNAIN SHAHRIAR",
    issuedDate: "November 26, 2026",
    certificateId: "979363057",
    status: "Completed",
    image: "/images/certifications/centri-intro-osint.jpg",
    skills: [
      "OSINT Data & Tools",
      "Reconnaissance Techniques",
      "Threat Intelligence",
      "Defensive & Offensive OSINT",
    ],
    type: "course",
  },
  {
    id: "centri-intro-digital-forensics",
    title: "Introduction to Digital Forensics",
    issuer: "CENTRI",
    recipient: "HASNAIN SHAHRIAR",
    issuedDate: "December 8, 2026",
    certificateId: "206452882",
    status: "Completed",
    image: "/images/certifications/centri-intro-digital-forensics.jpg",
    skills: [
      "Linux File Structure",
      "CLI Investigation",
      "Zip Cracking & Steganography",
      "Disk Image Forensics",
    ],
    type: "course",
  },
  {
    id: "centri-intro-penetration-testing",
    title: "Introduction to Penetration Testing",
    issuer: "CENTRI",
    recipient: "HASNAIN SHAHRIAR",
    issuedDate: "December 8, 2026",
    certificateId: "684978868",
    status: "Completed",
    image: "/images/certifications/centri-intro-penetration-testing.jpg",
    skills: [
      "Ethical Hacking",
      "Penetration Testing Goals",
      "Assessment Scopes",
      "Security Testing",
    ],
    type: "course",
  },
  {
    id: "centri-future-certificate",
    title: "Upcoming Cybersecurity Certification",
    issuer: "CENTRI",
    recipient: "HASNAIN SHAHRIAR",
    status: "In Progress",
    skills: [
      "Advanced Security",
      "Hands-on Labs",
      "Threat Analysis",
    ],
    type: "certification",
    isPlaceholder: true,
    note: "Reserved for upcoming CENTRI cybersecurity credential.",
  },
  {
    id: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    recipient: "Hasnain Shahriar",
    status: "Completed",
    image: "/certificates/claude-101.jpg",
    skills: [
      "Claude AI Fundamentals",
      "Prompt Architecture",
      "Model Capabilities & Parameters",
      "Context Management",
    ],
    type: "course",
  },
  {
    id: "cisco-intro-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    recipient: "Hasnain Shahriar",
    issuedDate: "October 2026",
    status: "Verified",
    credentialUrl: "https://www.credly.com/users/hasnain-shahriar/badges",
    image: "/images/certifications/cisco-intro-cybersecurity.png",
    skills: [
      "Cyber Threat Landscape",
      "Network & Endpoint Protection",
      "Online Safety & Defense",
      "Vulnerability Mitigation Basics",
    ],
    type: "certification",
  },
  {
    id: "codered-cloud-computing",
    title: "A Practical Introduction to Cloud Computing",
    issuer: "Codered Continuous Learning",
    recipient: "Hasnain Shahriar",
    issuedDate: "October 2026",
    status: "Completed",
    image: "/images/certifications/codered-cloud-computing.png",
    skills: [
      "Cloud Architecture",
      "Virtualization & Containerization",
      "Infrastructure Security Basics",
      "Cloud Services Model",
    ],
    type: "course",
  },
  {
    id: "codered-dark-web",
    title: "Introduction to Dark Web, Anonymity, and Cryptocurrency",
    issuer: "Codered Continuous Learning",
    recipient: "Hasnain Shahriar",
    issuedDate: "October 2026",
    status: "Completed",
    image: "/images/certifications/codered-dark-web.png",
    skills: [
      "Dark Web Architecture & Tor",
      "Digital Anonymity Protocols",
      "Cryptocurrency & Blockchain Basics",
      "Threat Intelligence & Recon",
    ],
    type: "course",
  },
];

export default function CertificationsGallery() {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
    title: string;
    issuer: string;
    recipient: string;
    certificateId?: string;
  } | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  const openModal = (cert: Certificate) => {
    setZoomLevel(1);
    setSelectedImage({
      src: cert.image!,
      alt: `${cert.title} Certificate awarded to ${cert.recipient} by ${cert.issuer}`,
      title: cert.title,
      issuer: cert.issuer,
      recipient: cert.recipient,
      certificateId: cert.certificateId,
    });
  };

  return (
    <section id="certifications" className="py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)]">
              {"// Verified Credentials & Learning"}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
              Certifications &amp; Achievements
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)] max-w-2xl">
              Authentic certifications and completed coursework validating cybersecurity foundations, AI tools, and specialized technical disciplines.
            </p>
          </div>
          <span className="font-mono text-xs text-[var(--accent-primary)] border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-3 py-1.5 rounded-full w-fit">
            {certificatesData.length} Documented Credentials
          </span>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificatesData.map((cert) => {
            const hasImage = Boolean(cert.image);
            return (
              <div
                key={cert.id}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-all duration-200 hover:border-[var(--accent-primary)]/50 hover:shadow-[var(--card-shadow-hover)]"
              >
                <div>
                  {/* Image Preview / Placeholder */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)]">
                    {hasImage ? (
                      <button
                        type="button"
                        onClick={() => openModal(cert)}
                        className="group/img relative h-full w-full cursor-zoom-in text-left focus:outline-none"
                      >
                        <Image
                          src={cert.image!}
                          alt={`${cert.title} Certificate awarded to ${cert.recipient} by ${cert.issuer}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover/img:scale-105"
                          priority={cert.id === "centri-intro-osint"}
                        />
                        <div className="absolute inset-0 bg-[var(--bg-main)]/40 opacity-0 transition-opacity duration-200 group-hover/img:opacity-100 flex items-center justify-center">
                          <span className="rounded-md border border-[var(--accent-primary)] bg-[var(--bg-main)]/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--accent-primary)] shadow-md">
                            🔍 View Full Certificate
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                        <span className="font-mono text-2xl text-[var(--text-muted)]/40 mb-2">📜</span>
                        <p className="font-mono text-xs font-semibold text-[var(--text-main)]">{cert.title}</p>
                        <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">{cert.issuer}</p>
                        <span className="mt-2 rounded bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[9px] text-[var(--text-muted)]">
                          Credential On Record
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Badges Bar */}
                  <div className="mt-4 flex items-center justify-between font-mono text-[10px]">
                    <span className="rounded bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 px-2 py-0.5 text-[var(--accent-primary)] uppercase">
                      {cert.status}
                    </span>
                    <span className="text-[var(--text-muted)] uppercase">
                      {cert.type === "certification" ? "Certification" : "Course"}
                    </span>
                  </div>

                  {/* Title & Metadata */}
                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {cert.title}
                  </h3>

                  <div className="mt-1 space-y-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <p><span className="text-[var(--text-main)]">Issuer:</span> {cert.issuer}</p>
                    <p><span className="text-[var(--text-main)]">Recipient:</span> {cert.recipient}</p>
                    {cert.issuedDate && (
                      <p><span className="text-[var(--text-main)]">Issued:</span> {cert.issuedDate}</p>
                    )}
                    {cert.certificateId && (
                      <p><span className="text-[var(--text-main)]">Certificate ID:</span> {cert.certificateId}</p>
                    )}
                  </div>

                  {/* Skills Tag Cloud */}
                  <div className="mt-4 flex flex-wrap gap-1 font-mono text-[10px]">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2 py-0.5 text-[var(--text-muted)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {cert.note && (
                    <p className="mt-3 text-[11px] italic text-[var(--text-muted)] border-l-2 border-[var(--accent-primary)]/40 pl-2">
                      {cert.note}
                    </p>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5 flex items-center justify-between font-mono text-xs">
                  {hasImage ? (
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:underline"
                    >
                      <span>View Certificate</span>
                      <span>↗</span>
                    </button>
                  ) : (
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {cert.isPlaceholder ? "Coming Soon" : "Verified Completion"}
                    </span>
                  )}

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-secondary)] hover:underline text-[11px]"
                    >
                      Verify Credential ↗
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Modal for High-Resolution Certificate Viewing */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-main)]/85 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-4xl w-full rounded-2xl border border-[var(--accent-primary)]/40 bg-[var(--bg-card)] p-4 sm:p-6 shadow-[var(--card-shadow-hover)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 mb-4">
              <div>
                <h4 className="font-display text-lg font-bold text-[var(--text-main)]">
                  {selectedImage.title}
                </h4>
                <p className="font-mono text-xs text-[var(--accent-primary)]">
                  Issued by {selectedImage.issuer} · {selectedImage.recipient}
                  {selectedImage.certificateId ? ` · ID: ${selectedImage.certificateId}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-main)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  −
                </button>
                <span className="font-mono text-xs text-[var(--text-muted)] min-w-[3.2rem] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-main)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close certificate lightbox"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-main)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  ✕ Close
                </button>
              </div>
            </div>

            {/* Lightbox Image Preview */}
            <div className="relative aspect-[16/11] max-h-[72vh] w-full overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)]">
              <div
                className="relative h-full w-full transition-transform duration-200 origin-center"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Direct Link in Lightbox */}
            <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
              <span>Asset path: {selectedImage.src}</span>
              <a
                href={selectedImage.src}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-primary)] hover:underline"
              >
                Open Original in New Tab ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}