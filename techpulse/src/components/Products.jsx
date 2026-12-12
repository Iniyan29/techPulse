import { useState } from "react";
import { requestEnquiry } from "../lib/business";
import { Arrow } from "./ui";
import "./Products.css";

import desktopImg from "../assets/products/desktop.webp";
import laptopImg from "../assets/products/laptop.webp";
import graphicsImg from "../assets/products/graphics.webp";
import storageImg from "../assets/products/storage.webp";
import officeImg from "../assets/products/office.webp";
import keyboardImg from "../assets/products/keyboard.webp";
import networkingImg from "../assets/products/networking.webp";
import wifiImg from "../assets/products/wifi.webp";

const categories = ["All", "Hardware", "Software", "Peripherals", "Networking"];

const products = [
  { img: desktopImg, name: "Desktop PCs", desc: "Office, gaming & workstation configs", price: "₹18,000", category: "Hardware" },
  { img: laptopImg, name: "Laptops", desc: "All brands — Intel & AMD platforms", price: "₹28,000", category: "Hardware" },
  { img: graphicsImg, name: "GPU / Graphics", desc: "NVIDIA & AMD latest series", price: "₹12,000", category: "Hardware" },
  { img: storageImg, name: "Storage", desc: "SSD, HDD, NVMe & external drives", price: "₹1,500", category: "Hardware" },
  { img: officeImg, name: "Windows & Office", desc: "Genuine Microsoft licenses", price: "₹2,999", category: "Software" },
  { img: keyboardImg, name: "Peripherals", desc: "Keyboards, mice, headsets, webcams", price: "₹350", category: "Peripherals" },
  { img: networkingImg, name: "Networking", desc: "Routers, switches, cables, UPS", price: "₹800", category: "Networking" },
  { img: wifiImg, name: "Wi-Fi Solutions", desc: "Mesh, access points, extenders", price: "₹1,200", category: "Networking" },
];

const countFor = (c) => (c === "All" ? products.length : products.filter((p) => p.category === c).length);

export default function Products() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);
  const layout = active === "All" ? "all" : `n${Math.min(filtered.length, 4)}`;

  return (
    <section id="products" className="products section" aria-labelledby="products-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__idx">03</span>Shop
          </p>
          <h2 id="products-title" className="h2" data-reveal style={{ "--d": 1 }}>
            Hardware & software <span className="serif">sales.</span>
          </h2>
          <p className="lead" data-reveal style={{ "--d": 2 }}>
            Authorized dealer for all major brands. Every product backed by warranty and after-sales support.
          </p>
        </header>

        <div className="products__toolbar" data-reveal>
          <div className="products__filters" role="group" aria-label="Filter products by category">
            {categories.map((c) => (
              <button
                key={c}
                className={`products__filter ${active === c ? "is-active" : ""}`}
                aria-pressed={active === c}
                onClick={() => setActive(c)}
              >
                {c}
                <sup className="mono">{countFor(c)}</sup>
              </button>
            ))}
          </div>
          <p className="products__note mono" aria-live="polite">
            {String(filtered.length).padStart(2, "0")} / {String(products.length).padStart(2, "0")} ranges in store
          </p>
        </div>

        <ul className={`products__grid products__grid--${layout}`} key={active}>
          {filtered.map((p, i) => (
            <li key={p.name} className="product" data-reveal style={{ "--d": Math.min(i, 5) }}>
              <div className="product__media">
                <img
                  src={p.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="product__img photo"
                />
              </div>
              <span className="product__cat mono">{p.category}</span>
              <div className="product__body">
                <div className="product__text">
                  <h3 className="product__name">{p.name}</h3>
                  <p className="product__desc">{p.desc}</p>
                </div>
                <div className="product__buy">
                  <p className="product__price">
                    <span className="mono">from</span> {p.price}
                  </p>
                  <button
                    className="product__enquire"
                    onClick={() =>
                      requestEnquiry({
                        service: "Purchase Inquiry",
                        message: `I'm interested in ${p.name} (${p.desc}). Please share available options and prices.`,
                      })
                    }
                  >
                    Enquire <span className="sr-only">about {p.name}</span>
                    <Arrow size={12} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
