import { useState } from "react";
import { requestEnquiry } from "../lib/business";
import { Arrow } from "./ui";
import "./Services.css";

import hardwareWebp from "../assets/services/hardware.webp";
import customPcWebp from "../assets/services/pc_build.webp";
import upgradesWebp from "../assets/services/upgrades.webp";
import securityWebp from "../assets/services/security.webp";
import softwareWebp from "../assets/services/software.webp";
import networkWebp from "../assets/services/network.webp";
import dataRecoveryWebp from "../assets/services/data-recovery.webp";
import printerWebp from "../assets/services/printer.webp";

// `option` maps each service to the matching choice in the contact form
const services = [
  {
    img: hardwareWebp,
    title: "Hardware Repair",
    option: "Laptop / Desktop Repair",
    tags: ["Laptops", "Desktops", "Printers"],
    desc: "Laptops, desktops, printers — diagnosed and repaired by certified technicians. Most repairs completed same day.",
  },
  {
    img: customPcWebp,
    title: "Custom PC Builds",
    option: "Custom PC Build",
    tags: ["Gaming", "Workstation", "Server"],
    desc: "Gaming rigs, workstations, servers — hand-picked components assembled and tested for peak performance.",
  },
  {
    img: upgradesWebp,
    title: "Hardware Upgrades",
    option: "Hardware Upgrade",
    tags: ["RAM", "SSD", "GPU", "Cooling"],
    desc: "RAM, SSD, GPU, cooling — breathe new life into your existing machine at a fraction of replacement cost.",
  },
  {
    img: securityWebp,
    title: "Virus & Security",
    option: "Virus Removal",
    tags: ["Malware", "Antivirus", "Firewall"],
    desc: "Malware removal, antivirus setup, firewall configuration, and ongoing monitoring to keep you protected.",
  },
  {
    img: softwareWebp,
    title: "Software Licensing",
    option: "Software / OS Install",
    tags: ["Windows", "Office", "Adobe"],
    desc: "Genuine Windows, Office, Adobe, and enterprise software at competitive prices. Full activation guaranteed.",
  },
  {
    img: networkWebp,
    title: "Network & Servers",
    option: "Network Setup",
    tags: ["Wi-Fi", "LAN", "NAS", "Cloud"],
    desc: "Wi-Fi setup, LAN cabling, NAS, cloud integration, and managed IT for homes and businesses alike.",
  },
  {
    img: dataRecoveryWebp,
    title: "Data Recovery",
    option: "Data Recovery",
    tags: ["HDD", "SSD", "Partitions"],
    desc: "Accidentally deleted files, failed drives, corrupted partitions — we recover what others can't.",
  },
  {
    img: printerWebp,
    title: "Printer & Peripherals",
    option: "Other",
    tags: ["Sales", "Ink & toner", "Repair"],
    desc: "Sales, setup, ink & toner supply, and repair for all major printer brands and office peripherals.",
  },
];

const pad = (n) => String(n).padStart(2, "0");

export default function Services() {
  const [active, setActive] = useState(0);
  const canHover = () =>
    window.matchMedia("(hover: hover) and (min-width: 1025px)").matches;

  return (
    <section
      id="services"
      className="services section"
      aria-labelledby="services-title"
    >
      <div className="container">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__idx">02</span>What we do
          </p>
          <h2
            id="services-title"
            className="h2"
            data-reveal
            style={{ "--d": 1 }}
          >
            Complete tech solutions, <span className="serif">every layer</span>{" "}
            handled.
          </h2>
          <p className="lead" data-reveal style={{ "--d": 2 }}>
            From hardware procurement to software deployment, we handle every
            layer of your technology stack.
          </p>
        </header>

        <div className="services__layout">
          {/* Desktop: sticky stage showing the active service */}
          <div className="services__stage">
            <div className="services__stage-frame" data-reveal="mask">
              {services.map((s, i) => (
                <img
                  key={s.title}
                  src={s.img}
                  alt=""
                  loading="lazy"
                  className={`services__stage-img photo ${i === active ? "is-active" : ""}`}
                />
              ))}
              <div className="services__stage-caption mono" aria-hidden="true">
                <span>
                  {pad(active + 1)} / {pad(services.length)}
                </span>
                <span>{services[active].title}</span>
              </div>
            </div>
            <div className="services__stage-body" key={active}>
              <p className="services__stage-desc">{services[active].desc}</p>
              <div className="service-row__foot">
                <ul className="service-row__tags" aria-label="Includes">
                  {services[active].tags.map((t) => (
                    <li key={t} className="mono">
                      {t}
                    </li>
                  ))}
                </ul>
                <button
                  className="service-row__book link link--underlined"
                  onClick={() =>
                    requestEnquiry({
                      service: services[active].option,
                      message: `I'd like to book: ${services[active].title}.`,
                    })
                  }
                >
                  Book {services[active].title.toLowerCase()}
                </button>
              </div>
            </div>
          </div>

          <ol className="services__list">
            {services.map((s, i) => {
              const open = i === active;
              return (
                <li
                  key={s.title}
                  className={`service-row ${open ? "is-open" : ""}`}
                  data-reveal
                  style={{ "--d": Math.min(i, 4) }}
                  onMouseEnter={() => canHover() && setActive(i)}
                >
                  <h3>
                    <button
                      className="service-row__head"
                      aria-expanded={open}
                      aria-controls={`service-panel-${i}`}
                      id={`service-head-${i}`}
                      onClick={() => setActive(i)}
                      onFocus={() => canHover() && setActive(i)}
                    >
                      <span className="service-row__num mono">
                        {pad(i + 1)}
                      </span>
                      <span className="service-row__title">{s.title}</span>
                      <span className="service-row__icon" aria-hidden="true">
                        <Arrow size={16} />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="service-row__panel"
                    id={`service-panel-${i}`}
                    role="region"
                    aria-labelledby={`service-head-${i}`}
                  >
                    <div className="service-row__panel-inner">
                      <img
                        src={s.img}
                        alt=""
                        loading="lazy"
                        className="service-row__img photo"
                      />
                      <p className="service-row__desc">{s.desc}</p>
                      <div className="service-row__foot">
                        <ul className="service-row__tags" aria-label="Includes">
                          {s.tags.map((t) => (
                            <li key={t} className="mono">
                              {t}
                            </li>
                          ))}
                        </ul>
                        <button
                          className="service-row__book link link--underlined"
                          tabIndex={open ? 0 : -1}
                          onClick={() =>
                            requestEnquiry({
                              service: s.option,
                              message: `I'd like to book: ${s.title}.`,
                            })
                          }
                        >
                          Book this service
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
