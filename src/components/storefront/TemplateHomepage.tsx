'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { CoreTeamMember, EngineeringProject, Product } from '@/types/ecosystem';
import { useCart } from '@/components/storefront/CartProvider';
import { CircuitBoard3D } from '@/components/three/CircuitBoard3D';
import { TemplateMotionEngine } from '@/components/storefront/TemplateMotionEngine';

export function TemplateHomepage({
  bestsellers,
  coreTeam,
  projects,
}: {
  bestsellers: Product[];
  coreTeam: CoreTeamMember[];
  projects: EngineeringProject[];
}) {
  const { totalItems } = useCart();
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCategory, setFormCategory] = useState('Custom PCB & Embedded Firmware');
  const [formNotes, setFormNotes] = useState('');
  const [formConsent, setFormConsent] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleVisitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formConsent) {
      setFormStatus('Please add your name, an email address and tick the box.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/projects/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact_name: formName,
          contact_email: formEmail,
          category: formCategory,
          title: `Lab Consultation — ${formCategory}`,
          requirements: formNotes || 'Consultation & custom hardware enquiry from homepage.',
          budget_inr: 25000,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setFormStatus(
          `Logged as ${data.project_request.request_code}. Sujith and our Core Team will reply within a day.`
        );
        setFormName('');
        setFormEmail('');
        setFormNotes('');
        setFormConsent(false);
      } else {
        setFormStatus('Could not submit request. Please try again.');
      }
    } catch {
      setFormStatus('Network error submitting request.');
    } finally {
      setSubmitting(false);
    }
  };

  const cardRotations = ['-4deg', '3deg', '-2deg', '5deg'];

  return (
    <>
      <TemplateMotionEngine />

      {/* navigation: exact 8B template header & full-screen menu */}
      <header id="nav" data-8b-section="navigation">
        <Link className="nav-logo" href="/" aria-label="Z-Electronics, back to the top">
          <span>Z-</span>
          <span>Elec</span>
          <span>tronics</span>
        </Link>

        <nav className="nav-mid" aria-label="Main">
          <Link className="nav-pill" href="/components">
            Components
          </Link>
          <Link className="nav-pill" href="/projects">
            Projects
          </Link>
        </nav>

        <div className="nav-end">
          <Link className="nav-pill nav-book" href="/cart">
            Cart ({totalItems})
          </Link>
          <button
            className="m-icon nav-toggle"
            type="button"
            aria-label="Open the menu"
            aria-expanded="false"
            aria-controls="menu"
          >
            <span className="m-icon__line" />
            <span className="m-icon__line" />
            <span className="m-icon__line" />
          </button>
        </div>

        <div className="nav-menu" id="menu" hidden>
          <div className="nav-menu__top">
            <p className="m-text-6">Z-ELECTRONICS · FROM COMPONENTS TO CREATIONS.</p>
            <button className="m-icon nav-close" type="button" aria-label="Close the menu">
              <span className="m-icon__line" />
              <span className="m-icon__line" />
              <span className="m-icon__line" />
            </button>
          </div>
          <nav aria-label="Menu">
            <ul className="nav-menu__list" data-8b-items=":scope > li">
              <li>
                <Link className="m-text-2 m-link-2" href="/components">
                  Components
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/projects">
                  Projects
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/team">
                  Core Team
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/admin">
                  Admin Centre
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/orders">
                  Track Order
                </Link>
              </li>
            </ul>
          </nav>
          <div className="nav-menu__foot m-text-4">
            <p>42 Precision Way, Peenya Industrial Estate, Bengaluru 560058</p>
            <p>Monday to Saturday, 09:30–18:30 IST · lab@z-electronics.in</p>
          </div>
        </div>
      </header>

      <main id="main" className="m-text">
        {/* 1. opening: sticky first screen + rising ink dome + 4 vertical strips */}
        <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
          <div className="op-first" data-loop="">
            <div className="op-card op-card--l">
              <div className="op-card__float">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=420&q=70"
                  width="1600"
                  height="2005"
                  alt="High-density surface-mount PCB traces in low laboratory light"
                />
              </div>
            </div>
            <div className="op-card op-card--r">
              <div className="op-card__float">
                <img
                  src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=420&q=70"
                  width="1600"
                  height="1067"
                  alt="Microcontroller silicon and copper pins on a test bench"
                />
              </div>
            </div>

            {/* Interactive 3D PCB inside the signature arched window */}
            <div className="op-arch">
              <div className="op-arch__in">
                <CircuitBoard3D variant="hero" className="h-full min-h-full !rounded-none !border-0" />
              </div>
            </div>

            <svg
              className="op-thread"
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <path
                pathLength={1}
                d="M1180 -20 C 1260 160, 1120 330, 860 390 S 380 420, 300 560 S 520 860, 980 760 S 1500 640, 1460 880"
              />
            </svg>

            <h1 className="op-title m-text-2" id="opening-title">
              <span className="op-line op-line--1">
                <span className="op-line__in">Engineering</span>
              </span>{' '}
              <span className="op-line op-line--2">
                <span className="op-line__in">Begins With</span>
              </span>{' '}
              <span className="op-line op-line--3">
                <span className="op-line__in">Possibility.</span>
              </span>
            </h1>

            <p className="op-note op-note--l m-text-4">
              FROM COMPONENTS
              <br />
              TO CREATIONS.
            </p>
            <p className="op-note op-note--r m-text-4">
              Bench-verified
              <br />
              Datasheet-backed
            </p>

            <div className="op-act">
              <p className="m-text-3">
                <span style={{ '--m-text-3-i': 0 } as React.CSSProperties}>Verify silicon,</span>
                <span style={{ '--m-text-3-i': 1 } as React.CSSProperties}>prototype fast,</span>
                <span style={{ '--m-text-3-i': 2 } as React.CSSProperties}>ship reliably /</span>
              </p>
              <Link className="m-btn" href="/components">
                <span className="m-btn__label">Explore Components</span>
                <span className="m-btn__dot" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="op-second">
            <div className="op-dome-wrap" aria-hidden="true">
              <div className="op-dome" />
            </div>
            <div className="op-second__in">
              <div className="op-copy">
                <h2 className="op-copy__title m-text-2">
                  Every system starts on a clean bench, with verified silicon.
                </h2>
                <p className="op-copy__text m-text">
                  Z-Electronics pairs genuine manufacturer components with an internal Core Team
                  quality audit pipeline. Browse 14 engineering disciplines, check compatibility, or
                  commission custom hardware.
                </p>
                <Link className="m-link m-text-4" href="/projects">
                  Explore engineering projects
                </Link>
              </div>

              <ul
                className="op-strips"
                data-8b-items=":scope > li"
                aria-label="Four core component pillars"
                data-8b-fixed="4"
              >
                <li
                  className="op-strip"
                  style={
                    {
                      '--opening-li-op-strip-rotate-from': '-18deg',
                      '--opening-li-op-strip-rotate-from-m': '-13.5deg',
                    } as React.CSSProperties
                  }
                >
                  <Link href="/components?category=microcontrollers" className="op-strip__word m-text-6">
                    Cortex-M7 Silicon
                  </Link>
                  <span className="op-strip__tag m-text-4">01</span>
                </li>
                <li
                  className="op-strip"
                  style={
                    {
                      '--opening-li-op-strip-rotate-from': '-6deg',
                      '--opening-li-op-strip-rotate-from-m': '-4.5deg',
                    } as React.CSSProperties
                  }
                >
                  <Link href="/components?category=sensors" className="op-strip__word m-text-6">
                    6-Axis MEMS IMU
                  </Link>
                  <span className="op-strip__tag m-text-4">02</span>
                </li>
                <li
                  className="op-strip"
                  style={
                    {
                      '--opening-li-op-strip-rotate-from': '6deg',
                      '--opening-li-op-strip-rotate-from-m': '4.5deg',
                    } as React.CSSProperties
                  }
                >
                  <Link href="/components?category=communication-modules" className="op-strip__word m-text-6">
                    868 MHz LoRa RF
                  </Link>
                  <span className="op-strip__tag m-text-4">03</span>
                </li>
                <li
                  className="op-strip"
                  style={
                    {
                      '--opening-li-op-strip-rotate-from': '18deg',
                      '--opening-li-op-strip-rotate-from-m': '13.5deg',
                    } as React.CSSProperties
                  }
                >
                  <Link href="/components?category=power-supplies" className="op-strip__word m-text-6">
                    Isolated Buck Rail
                  </Link>
                  <span className="op-strip__tag m-text-4">04</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 2. origins: six engineering disciplines in the exact 6-tile sticky stage */}
        <section id="origins" data-8b-section="origins" aria-labelledby="origins-title">
          <div className="or-head">
            <h2 className="or-title m-text-2" id="origins-title" data-8b-motion="rise" data-8b-split="lines">
              <span className="or-title__a">Categories</span>{' '}
              <span className="or-title__b">Before the Build</span>
            </h2>
            <p className="or-cap m-text-3" data-8b-motion="settle" data-8b-enter="90%">
              <span style={{ '--m-text-3-i': 0 } as React.CSSProperties}>Fourteen disciplines,</span>
              <span style={{ '--m-text-3-i': 1 } as React.CSSProperties}>sourced direct,</span>
              <span style={{ '--m-text-3-i': 2 } as React.CSSProperties}>tested in lab /</span>
            </p>
          </div>
          <div className="or-track">
            <div className="or-stage">
              <ul className="or-grid" data-8b-items=":scope > li" data-8b-fixed="6">
                <li className="or-tile or-tile--a">
                  <Link href="/components?category=resistors" className="or-fig">
                    <div className="or-photo">
                      <img
                        src="https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=460&q=70"
                        width="1600"
                        height="901"
                        alt="Precision thin-film resistors and SMD reels"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="or-meta">
                      <span className="or-name m-text-6">Passives & 0.1%</span>
                      <span className="or-place m-text-4">Resistors · Capacitors</span>
                    </figcaption>
                  </Link>
                </li>
                <li className="or-tile or-tile--b">
                  <Link href="/components?category=sensors" className="or-fig">
                    <div className="or-photo">
                      <img
                        src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=460&q=70"
                        width="1600"
                        height="1067"
                        alt="MEMS inertial and environmental sensors"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="or-meta">
                      <span className="or-name m-text-6">MEMS Sensors</span>
                      <span className="or-place m-text-4">IMU · LiDAR · Current</span>
                    </figcaption>
                  </Link>
                </li>
                <li className="or-tile or-tile--c">
                  <Link href="/components?category=microcontrollers" className="or-fig">
                    <div className="or-photo">
                      <img
                        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=75"
                        width="1600"
                        height="1067"
                        alt="STM32H7 and ARM Cortex-M7 microcontroller architecture"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="or-meta">
                      <span className="or-name m-text-6">Microcontrollers & FPGA Silicon</span>
                      <span className="or-place m-text-4">STM32H7 · iCE40 · RISC-V</span>
                    </figcaption>
                  </Link>
                </li>
                <li className="or-tile or-tile--d">
                  <Link href="/components?category=esp32-boards" className="or-fig">
                    <div className="or-photo">
                      <img
                        src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=420&q=70"
                        width="1600"
                        height="1067"
                        alt="ESP32-S3 and Arduino prototyping boards"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="or-meta">
                      <span className="or-name m-text-6">ESP32 & Arduino</span>
                      <span className="or-place m-text-4">Wi-Fi · BLE 5</span>
                    </figcaption>
                  </Link>
                </li>
                <li className="or-tile or-tile--e">
                  <Link href="/components?category=communication-modules" className="or-fig">
                    <div className="or-photo">
                      <img
                        src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=460&q=70"
                        width="1600"
                        height="1200"
                        alt="LoRa 868 MHz RF telemetry modules"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="or-meta">
                      <span className="or-name m-text-6">RF & LoRa Mesh</span>
                      <span className="or-place m-text-4">SX1262 · CAN-FD</span>
                    </figcaption>
                  </Link>
                </li>
                <li className="or-tile or-tile--f">
                  <Link href="/components?category=power-supplies" className="or-fig">
                    <div className="or-photo">
                      <img
                        src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=420&q=70"
                        width="1600"
                        height="1200"
                        alt="Low-ripple power supply stages and MOSFETs"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="or-meta">
                      <span className="or-name m-text-6">Power & Pi HAT+</span>
                      <span className="or-place m-text-4">Buck · NVMe · GaN</span>
                    </figcaption>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <p className="or-foot m-text">
            We source from authorized silicon houses and fabricate custom carrier boards in our
            Bengaluru facility. Every lot is logged by SKU, supplier, and warehouse bin.
          </p>
        </section>

        {/* 3. shelf: Warm Ivory section with Copper thread and ring-bordered count */}
        <section id="shelf" data-8b-section="shelf" aria-labelledby="shelf-title">
          <svg
            className="sh-thread"
            viewBox="0 0 1440 1000"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            data-8b-motion="thread"
          >
            <path
              pathLength={1}
              d="M-20 120 C 240 60, 520 160, 600 300 S 420 560, 700 640 S 1260 520, 1180 760 S 900 1040, 1460 960"
            />
          </svg>
          <div className="sh-copy">
            <h2 className="sh-title m-text-2" id="shelf-title" data-8b-motion="rise" data-8b-split="lines">
              <span className="sh-title__a">Precision,</span>{' '}
              <span className="sh-title__b">Verified</span>
            </h2>
            <p className="sh-lead m-text-5">One laboratory in Peenya, Bengaluru.</p>
            <p className="sh-text m-text">
              There are <span className="sh-num">14</span> engineering categories on the shelf—from
              0.1% thin-film resistors to 480 MHz Cortex-M7 carriers. Every order is deducted
              transactionally and verified by a Core Team member before dispatch.
            </p>
            <div className="sh-act">
              <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
                <span style={{ '--m-text-3-i': 0 } as React.CSSProperties}>Check voltage,</span>
                <span style={{ '--m-text-3-i': 1 } as React.CSSProperties}>match bus,</span>
                <span style={{ '--m-text-3-i': 2 } as React.CSSProperties}>build clean /</span>
              </p>
              <Link className="m-btn-2" href="/compatibility">
                <span className="m-btn-2__label">Compatibility Finder</span>
                <span className="m-btn-2__dot" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="sh-photo">
            <img
              src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=750&q=75"
              width="1600"
              height="1066"
              alt="Hardware test bench and precision instrumentation"
              loading="lazy"
            />
            <figcaption className="m-text-4">Peenya Verification Bench</figcaption>
          </figure>
        </section>

        {/* 4. cabinet: 4 best-selling components dealt out of a stack */}
        <section id="cabinet" data-8b-section="cabinet" aria-labelledby="cabinet-title">
          <div className="cb-track">
            <div className="cb-stage">
              <h2 className="cb-title m-text-2" id="cabinet-title">
                <span className="cb-word">The</span> <span className="cb-word">Cabinet</span>
              </h2>
              <p className="cb-lead m-text">
                Our four most-requested components—bench-verified, ESD-sealed, and ready for
                immediate dispatch.
              </p>
              <ul className="cb-deck" data-8b-items=":scope > li" data-8b-fixed="4">
                {bestsellers.slice(0, 4).map((product, idx) => (
                  <li
                    key={product.id}
                    className="cb-card"
                    style={
                      {
                        '--cabinet-li-cb-card-rotate-from': cardRotations[idx] || '-2deg',
                      } as React.CSSProperties
                    }
                  >
                    <Link href={`/components/${product.slug}`} className="block text-inherit no-underline">
                      <figure className="cb-photo">
                        <img
                          src={product.image_url}
                          width="1600"
                          height="1200"
                          alt={product.name}
                          loading="lazy"
                        />
                      </figure>
                      <div className="cb-body">
                        <p className="cb-no m-text-4">{product.sku}</p>
                        <h3 className="m-text-6">{product.name}</h3>
                        <dl className="cb-notes m-text-4">
                          <div>
                            <dt>Rail</dt>
                            <dd>{product.operating_voltage}</dd>
                          </div>
                          <div>
                            <dt>Bus</dt>
                            <dd>{product.interface_type}</dd>
                          </div>
                          <div>
                            <dt>Stock</dt>
                            <dd>{product.stock_available} units</dd>
                          </div>
                        </dl>
                        <p className="cb-price m-text-4">
                          ₹{product.price_inr.toLocaleString('en-IN')} · +18% GST
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="cb-more m-link m-text-4" href="/components">
                Explore all 14 categories in the Component Catalogue
              </Link>
            </div>
          </div>
        </section>

        {/* 5. accord: split-frame project showcase */}
        <section id="accord" data-8b-section="accord" aria-labelledby="accord-title">
          <div className="ac-head">
            <h2 className="ac-title m-text-2" id="accord-title" data-8b-motion="rise" data-8b-split="lines">
              <span className="ac-title__a">Featured</span> Projects
            </h2>
            <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
              <span style={{ '--m-text-3-i': 0 } as React.CSSProperties}>Schematics</span>
              <span style={{ '--m-text-3-i': 1 } as React.CSSProperties}>and silicon</span>
              <span style={{ '--m-text-3-i': 2 } as React.CSSProperties}>working as one /</span>
            </p>
          </div>
          <div className="ac-frame">
            <div className="ac-gap">
              <img
                src={projects[0]?.image_url || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=75'}
                width="1600"
                height="2400"
                alt={projects[0]?.title || 'Z-Electronics reference project'}
                loading="lazy"
              />
            </div>
            <div className="ac-half ac-half--l">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1290&q=70"
                width="1600"
                height="1067"
                alt="Copper PCB layout"
                loading="lazy"
              />
            </div>
            <div className="ac-half ac-half--r">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1290&q=70"
                width="1600"
                height="1067"
                alt=""
                loading="lazy"
              />
            </div>
          </div>
          <div className="ac-text">
            <p className="m-text-6">
              {projects[0]?.title || 'Sub-GHz Autonomous Weather & Soil Telemetry Mesh'} —{' '}
              {projects[0]?.summary}
            </p>
            <p className="m-text-6">
              Every reference project ships with a verified Bill of Materials, architecture notes,
              and direct custom-build support.{' '}
              <Link href="/projects" className="m-link">
                View all reference projects →
              </Link>
            </p>
          </div>
        </section>

        {/* 6. resting: active lab batches & engineering tutorials */}
        <section id="resting" data-8b-section="resting" aria-labelledby="resting-title">
          <svg
            className="rs-thread"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            data-8b-motion="thread"
          >
            <path
              pathLength={1}
              d="M1460 60 C 1200 140, 1040 40, 860 120 S 640 300, 820 380 S 1100 460, 760 560 S 160 620, -20 820"
            />
          </svg>
          <div className="rs-head">
            <h2 className="rs-title m-text-2" id="resting-title" data-8b-motion="rise" data-8b-split="lines">
              Now Testing
            </h2>
            <p className="rs-intro m-text">
              Active engineering runs in our Bengaluru laboratory this week—each undergoing AOI
              inspection, thermal soak, and Core Team audit sign-off.
            </p>
          </div>
          <ol className="rs-list" data-8b-items=":scope > li">
            <li className="rs-row">
              <p className="rs-batch m-text-4">Batch 1002</p>
              <h3 className="m-text-6">SX1262 868 MHz LoRa</h3>
              <p className="rs-badge m-badge">Audit Submitted</p>
              <p className="rs-note m-text">
                VNA S11 return loss verified at &lt; -16.4 dB across 4 modules. Awaiting Sujith’s final dispatch approval.
              </p>
              <figure className="rs-photo">
                <img
                  src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=300&q=70"
                  width="1600"
                  height="1066"
                  alt="RF LoRa modules under test"
                  loading="lazy"
                />
              </figure>
            </li>
            <li className="rs-row">
              <p className="rs-batch m-text-4">Batch 1001</p>
              <h3 className="m-text-6">STM32H743 + IMU</h3>
              <p className="rs-badge m-badge">Queued · IITM Lab</p>
              <p className="rs-note m-text">
                480 MHz Cortex-M7 carriers paired with ICM-42688-P IMUs. AI-matched to Arjun Menon.
              </p>
              <figure className="rs-photo">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&q=70"
                  width="1600"
                  height="900"
                  alt="STM32H7 carrier batch"
                  loading="lazy"
                />
              </figure>
            </li>
            <li className="rs-row">
              <p className="rs-batch m-text-4">Custom 4L</p>
              <h3 className="m-text-6">Hydrophone AFE</h3>
              <p className="rs-badge m-badge">Under Review</p>
              <p className="rs-note m-text">
                24-bit ADC front-end with isolated RS-485 tether for CUSAT Marine Robotics.
              </p>
              <figure className="rs-photo">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=300&q=70"
                  width="1600"
                  height="1067"
                  alt="Custom PCB assembly"
                  loading="lazy"
                />
              </figure>
            </li>
          </ol>
        </section>

        {/* 7. noses -> Core: giant sliding word + 3 Core Team engineers in arched windows */}
        <section id="noses" data-8b-section="noses" aria-labelledby="noses-title">
          <h2 className="ns-word m-text-2" id="noses-title" style={{ '--len': 4 } as React.CSSProperties}>
            Core
          </h2>
          <p className="ns-lead m-text-6">
            Six Core Team engineers verify every component, audit every custom build, and uphold
            transparent quality scores.
          </p>
          <ul className="ns-list" data-8b-items=":scope > li" data-8b-fixed="3">
            {coreTeam.slice(0, 3).map((member) => (
              <li key={member.id} className="ns-person">
                <div className="ns-arch">
                  <img
                    src={member.avatar_url}
                    width="1600"
                    height="2400"
                    alt={`Portrait of ${member.full_name}, ${member.role_title}`}
                    loading="lazy"
                  />
                </div>
                <h3 className="m-text-6">{member.full_name}</h3>
                <p className="ns-role m-text-4">
                  {member.member_code} · {member.role_title}
                </p>
                <p className="ns-bio m-text">{member.expertise_summary}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 8. questions: 5 engineering & ordering FAQs */}
        <section id="questions" data-8b-section="questions" aria-labelledby="questions-title">
          <svg
            className="qs-thread"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            data-8b-motion="thread"
          >
            <path
              pathLength={1}
              d="M-20 700 C 200 760, 360 600, 300 460 S 120 220, 420 160 S 980 260, 1100 120 S 1380 -20, 1460 60"
            />
          </svg>
          <div className="qs-head">
            <h2 className="qs-title m-text-2" id="questions-title" data-8b-motion="rise" data-8b-split="lines">
              Questions
            </h2>
            <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
              <span style={{ '--m-text-3-i': 0 } as React.CSSProperties}>Asked most</span>
              <span style={{ '--m-text-3-i': 1 } as React.CSSProperties}>often by</span>
              <span style={{ '--m-text-3-i': 2 } as React.CSSProperties}>hardware teams /</span>
            </p>
          </div>
          <div className="qs-list" data-8b-items=":scope > details">
            <details className="qs-item">
              <summary>
                <span className="m-text-6">How are orders verified before shipping?</span>
                <span className="qs-mark" aria-hidden="true" />
              </summary>
              <p className="qs-answer m-text">
                Once Razorpay payment is cryptographically verified on our backend, inventory is
                deducted transactionally and Sujith assigns the order to a Core Team specialist who
                completes an electrical and ESD audit before dispatch.
              </p>
            </details>
            <details className="qs-item">
              <summary>
                <span className="m-text-6">Do you issue GST-compliant tax invoices?</span>
                <span className="qs-mark" aria-hidden="true" />
              </summary>
              <p className="qs-answer m-text">
                Yes. Enter your organization GSTIN at checkout to generate a print-ready GST invoice
                with HSN/SKU breakdown on your Order Tracking page.
              </p>
            </details>
            <details className="qs-item">
              <summary>
                <span className="m-text-6">Can we commission custom 4-layer PCBAs?</span>
                <span className="qs-mark" aria-hidden="true" />
              </summary>
              <p className="qs-answer m-text">
                Yes. Use the form below or visit our Custom Project Lab to submit schematics,
                target budget, and interface requirements for a 48-hour quotation.
              </p>
            </details>
            <details className="qs-item">
              <summary>
                <span className="m-text-6">Do you support college labs & bulk reels?</span>
                <span className="qs-mark" aria-hidden="true" />
              </summary>
              <p className="qs-answer m-text">
                Yes. Universities, robotics clubs, and OEMs can submit institutional enquiries for
                volume pricing and custom laboratory kitting.
              </p>
            </details>
            <details className="qs-item">
              <summary>
                <span className="m-text-6">How do I check component compatibility?</span>
                <span className="qs-mark" aria-hidden="true" />
              </summary>
              <p className="qs-answer m-text">
                Use our Compatibility Finder or ask the Z-Intelligence assistant in the bottom
                corner—it answers strictly from verified datasheets and live stock.
              </p>
            </details>
          </div>
        </section>

        {/* 9. blind-set: 6-hole radial-masked photo for Z-Labs Embedded Telemetry Kit */}
        <section id="blind-set" data-8b-section="blind-set" aria-labelledby="blind-title">
          <div className="bs-copy">
            <h2 className="bs-title m-text-2" id="blind-title" data-8b-motion="rise" data-8b-split="lines">
              The Lab Kit
            </h2>
            <p className="m-text-5">Six verified modules in one ESD case.</p>
            <p className="bs-text m-text">
              Includes ESP32-S3, ICM-42688-P 6-axis IMU, LoRa SX1262 868 MHz, 24V-to-5V isolated
              buck, 0.1% resistor book, and a 48-page printed laboratory manual.
            </p>
            <p className="bs-price">
              <span className="m-text-6">₹4,950</span>
              <span className="m-text-4">12% kit savings · GST invoice included</span>
            </p>
            <Link className="m-btn" href="/components/z-labs-embedded-telemetry-kit">
              <span className="m-btn__label">Inspect Lab Kit</span>
              <span className="m-btn__dot" aria-hidden="true" />
            </Link>
          </div>
          <div className="bs-visual">
            <div className="bs-photo">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=950&q=75"
                width="1600"
                height="1200"
                alt="Z-Labs Embedded Telemetry Kit hardware modules"
                loading="lazy"
              />
            </div>
            <ol className="bs-slots" data-8b-items=":scope > li" data-8b-fixed="6" aria-label="Six kit modules">
              <li>
                <span className="m-text-6">1</span>
                <span className="m-text-4">MCU</span>
              </li>
              <li>
                <span className="m-text-6">2</span>
                <span className="m-text-4">IMU</span>
              </li>
              <li>
                <span className="m-text-6">3</span>
                <span className="m-text-4">LoRa</span>
              </li>
              <li>
                <span className="m-text-6">4</span>
                <span className="m-text-4">Buck</span>
              </li>
              <li>
                <span className="m-text-6">5</span>
                <span className="m-text-4">0.1%</span>
              </li>
              <li>
                <span className="m-text-6">6</span>
                <span className="m-text-4">Manual</span>
              </li>
            </ol>
          </div>
        </section>

        {/* 10. visit: Custom Project / Lab Consultation Request Form wired to /api/projects/requests */}
        <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
          <img
            className="vs-ground"
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=60"
            width="1600"
            height="900"
            alt=""
            loading="lazy"
          />
          <svg
            className="vs-thread"
            viewBox="0 0 1440 1000"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            data-8b-motion="thread"
          >
            <path
              pathLength={1}
              d="M-20 300 C 300 200, 600 380, 520 560 S 140 820, 600 880 S 1300 700, 1460 820"
            />
          </svg>
          <div className="vs-inner">
            <h2 className="vs-title m-text-2" id="visit-title" data-8b-motion="rise" data-8b-split="lines">
              Request a <span className="vs-title__b">Custom Build</span>
            </h2>
            <form className="vs-form" onSubmit={handleVisitSubmit} noValidate>
              <label className="m-field">
                <span className="m-field__label">
                  <span>Full</span>
                  <span>name</span>
                </span>
                <input
                  className="m-field__input"
                  name="name"
                  type="text"
                  placeholder="Dr. Siddharth Verma"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
              </label>
              <label className="m-field">
                <span className="m-field__label">
                  <span>Email</span>
                  <span>address</span>
                </span>
                <input
                  className="m-field__input"
                  name="email"
                  type="email"
                  placeholder="lab@institution.in"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  required
                />
              </label>
              <label className="m-field">
                <span className="m-field__label">
                  <span>Project</span>
                  <span>scope</span>
                </span>
                <select
                  className="m-field__input"
                  name="category"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                >
                  <option>Custom PCB & Embedded Firmware</option>
                  <option>RF & LoRa Telemetry System</option>
                  <option>College / Institutional Lab Kits</option>
                  <option>Bulk Component Sourcing</option>
                </select>
              </label>
              <label className="m-field">
                <span className="m-field__label">
                  <span>System</span>
                  <span>specs /</span>
                </span>
                <textarea
                  className="m-field__input"
                  name="notes"
                  rows={2}
                  placeholder="24V rail, STM32H7, CAN-FD, 50 units"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                />
              </label>
              <label className="vs-consent">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formConsent}
                  onChange={(e) => setFormConsent(e.target.checked)}
                  required
                />
                <span className="m-text-4">
                  Route this request directly to Sujith and the Z-Electronics engineering team.
                </span>
              </label>
              <div className="vs-send">
                <button className="m-btn-2" type="submit" disabled={submitting}>
                  <span className="m-btn-2__label">
                    {submitting ? 'Sending…' : 'Send request'}
                  </span>
                  <span className="m-btn-2__dot" aria-hidden="true" />
                </button>
                <p className="vs-status m-text-4" role="status" aria-live="polite">
                  {formStatus}
                </p>
              </div>
            </form>

            <div className="vs-info">
              <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
                <span style={{ '--m-text-3-i': 0 } as React.CSSProperties}>Peenya Lab,</span>
                <span style={{ '--m-text-3-i': 1 } as React.CSSProperties}>Bengaluru,</span>
                <span style={{ '--m-text-3-i': 2 } as React.CSSProperties}>India /</span>
              </p>
              <dl className="m-text">
                <div>
                  <dt className="m-text-4">Laboratory</dt>
                  <dd>
                    <address>
                      42 Precision Way, Peenya Industrial Estate
                      <br />
                      Bengaluru, Karnataka 560058
                    </address>
                  </dd>
                </div>
                <div>
                  <dt className="m-text-4">Hours</dt>
                  <dd>Monday to Saturday, 09:30–18:30 IST</dd>
                </div>
                <div>
                  <dt className="m-text-4">Telephone</dt>
                  <dd>
                    <a className="m-link" href="tel:+918041208890">
                      +91 80 4120 8890
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="m-text-4">Email</dt>
                  <dd>
                    <a className="m-link" href="mailto:lab@z-electronics.in">
                      lab@z-electronics.in
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      {/* 11. footer: exact white rounded card on Midnight Navy ground with Copper thread */}
      <footer id="footer" data-8b-section="footer">
        <div className="ft-card">
          <svg
            className="ft-thread"
            viewBox="0 0 1200 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            data-8b-motion="thread"
          >
            <path
              pathLength={1}
              d="M1210 40 C 1080 90, 760 80, 640 150 S 900 320, 1020 380 S 620 420, 330 470 S -40 560, 120 640 S 520 690, 700 720"
            />
          </svg>
          <p className="ft-note m-text-3">
            <span style={{ '--m-text-3-i': 0 } as React.CSSProperties}>Z-Electronics,</span>
            <span style={{ '--m-text-3-i': 1 } as React.CSSProperties}>from components</span>
            <span style={{ '--m-text-3-i': 2 } as React.CSSProperties}>to creations /</span>
          </p>
          <p className="ft-quiet m-text-4">
            GSTIN: 29AAACZ1234F1Z5 · Bench-verified hardware &amp; Core Team operations.
          </p>
          <nav className="ft-nav" aria-label="Footer">
            <ul className="ft-links" data-8b-items=":scope > li">
              <li>
                <Link className="m-text-2 m-link-2" href="/components">
                  Components
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/projects">
                  Projects
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/projects/custom">
                  Custom Lab
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/team">
                  Core Team
                </Link>
              </li>
              <li>
                <Link className="m-text-2 m-link-2" href="/admin">
                  Admin Centre
                </Link>
              </li>
            </ul>
          </nav>
          <div className="ft-meta m-text-4">
            <p>© 2026 Z-Electronics Engineering Labs Pvt. Ltd.</p>
            <p>42 Precision Way, Peenya, Bengaluru 560058</p>
            <p>
              <a className="m-link" href="mailto:lab@z-electronics.in">
                lab@z-electronics.in
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
