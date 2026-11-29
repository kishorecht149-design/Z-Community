export const KINETIC_HOME_HTML = `<svg class="sprite" aria-hidden="true" focusable="false">
  <defs>
    <pattern id="confetti" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
      <path d="M3 4l6 3M15 2l2 7M21 14l4-4M4 15l1 7M12 15l6 4M19 22l-5 3" style="fill:none;stroke:var(--color-2);stroke-width:1.7;stroke-linecap:round"/>
    </pattern>
    <linearGradient id="tri-fill" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" style="stop-color:var(--color-4)"/>
      <stop offset="1" style="stop-color:var(--color-5)"/>
    </linearGradient>
  </defs>
  <symbol id="st-arc" viewBox="-2 -2 112 62">
    <path transform="translate(7 6)" d="M0 52A50 50 0 0 1 100 52L76 52A26 26 0 0 0 24 52Z" style="fill:var(--color-2)"/>
    <path d="M0 52A50 50 0 0 1 100 52L76 52A26 26 0 0 0 24 52Z" style="fill:var(--m-sticker-fill);stroke:var(--color-2);stroke-width:2"/>
    <path d="M0 52A50 50 0 0 1 100 52L76 52A26 26 0 0 0 24 52Z" style="fill:url(#confetti)"/>
  </symbol>
  <symbol id="st-disc" viewBox="-2 -2 112 112">
    <circle cx="57" cy="56" r="48" style="fill:var(--color-2)"/>
    <circle cx="50" cy="50" r="48" style="fill:var(--m-sticker-fill);stroke:var(--color-2);stroke-width:2"/>
    <circle cx="50" cy="50" r="48" style="fill:url(#confetti)"/>
  </symbol>
  <symbol id="st-bolt" viewBox="-2 -2 112 112">
    <path transform="translate(8 6)" d="M30 0H74L54 36H80L22 100L38 54H12Z" style="fill:var(--color-2)"/>
    <path d="M30 0H74L54 36H80L22 100L38 54H12Z" style="fill:var(--m-sticker-fill);stroke:var(--color-2);stroke-width:2;stroke-linejoin:round"/>
  </symbol>
  <symbol id="st-tri" viewBox="-2 -2 112 112">
    <path transform="translate(8 6)" d="M4 4L98 22L22 96Z" style="fill:var(--color-2)"/>
    <path d="M4 4L98 22L22 96Z" style="fill:url(#tri-fill);stroke:var(--color-2);stroke-width:2;stroke-linejoin:round"/>
  </symbol>
  <symbol id="st-zig" viewBox="-2 -2 112 52">
    <path transform="translate(6 6)" d="M0 30L16 8L32 30L48 8L64 30L80 8L96 30" style="fill:none;stroke:var(--color-2);stroke-width:12;stroke-linejoin:miter"/>
    <path d="M0 30L16 8L32 30L48 8L64 30L80 8L96 30" style="fill:none;stroke:var(--color-2);stroke-width:12;stroke-linejoin:miter"/>
    <path d="M0 30L16 8L32 30L48 8L64 30L80 8L96 30" style="fill:none;stroke:var(--m-sticker-fill);stroke-width:7;stroke-linejoin:miter"/>
  </symbol>
</svg>

<!-- navigation: wordmark, five links in a pill, a free-class button; a round menu button and full-screen menu on small screens -->
<header id="nav" data-8b-section="navigation">
  <a class="nav__logo m-text-4" href="#opening" aria-label="Z-Electronics, back to the top">Z-Electronics</a>
  <nav aria-label="Main">
    <ul class="nav__links m-text-3">
      <li><a class="m-link" href="/components">Components</a></li>
      <li><a class="m-link" href="/projects">Projects</a></li>
      <li><a class="m-link" href="/team">Core Team</a></li>
      <li><a class="m-link" href="/compatibility">Compatibility</a></li>
      <li><a class="m-link" href="/admin">Admin</a></li>
    </ul>
  </nav>
  <div class="nav__end">
    <a class="m-btn" href="/components"><span class="m-btn__label">Custom Lab</span></a>
    <button class="m-btn-3 nav__menu" type="button" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" style="fill:none;stroke:currentColor;stroke-width:2.4"/></svg><span class="sr-only">Open the menu</span></button>
  </div>
  <div id="menu" class="menu" hidden>
    <button class="m-btn-3 menu__close" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" style="fill:none;stroke:currentColor;stroke-width:2.4"/></svg><span class="sr-only">Close the menu</span></button>
    <a class="m-text-2" href="#classes">Classes</a>
    <a class="m-text-2" href="#week">Timetable</a>
    <a class="m-text-2" href="#coaches">Coaches</a>
    <a class="m-text-2" href="#passes">Passes</a>
    <a class="m-text-2" href="#contact">Contact</a>
  </div>
</header>

<main id="main">
<!-- opening: two screens: a jumping photo between the halves of the h1 "Sweat like it's 1986" with stickers, then a sunset floor with a three-line promise and two snapshots (animation: scene:opening) -->
<section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
  <div class="op__dusk" aria-hidden="true"></div>
  <div class="opening__stage">
    <div class="opening__space" aria-hidden="true">
      <div class="opening__field">
<span class="opening__star" style="--x:160px;--y:0px;--w:138px;--h:56px;--delay:-0.0s;--phase:0.0"><span class="m-tile" style="transform:rotate(-25deg)"><img class="m-tile__img" src="/images/components-svg/resistor.svg" alt="" width="138" height="56" decoding="async"></span></span>
<span class="opening__star" style="--x:-156px;--y:97px;--w:86px;--h:118px;--delay:-0.42s;--phase:0.026"><span class="m-tile" style="transform:rotate(12deg)"><img class="m-tile__img" src="/images/components-svg/capacitor.svg" alt="" width="86" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:23px;--y:-179px;--w:118px;--h:118px;--delay:-0.85s;--phase:0.053"><span class="m-tile" style="transform:rotate(-1deg)"><img class="m-tile__img" src="/images/components-svg/stm32-ic.svg" alt="" width="118" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:192px;--y:171px;--w:88px;--h:120px;--delay:-1.26s;--phase:0.079"><span class="m-tile" style="transform:rotate(-14deg)"><img class="m-tile__img" src="/images/components-svg/mosfet.svg" alt="" width="88" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:-362px;--y:-44px;--w:128px;--h:50px;--delay:-1.68s;--phase:0.105"><span class="m-tile" style="transform:rotate(23deg)"><img class="m-tile__img" src="/images/components-svg/diode.svg" alt="" width="128" height="50" decoding="async"></span></span>
<span class="opening__star" style="--x:135px;--y:-58px;--w:98px;--h:120px;--delay:-2.11s;--phase:0.132"><span class="m-tile" style="transform:rotate(10deg)"><img class="m-tile__img" src="/images/components-svg/esp32-module.svg" alt="" width="98" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:-55px;--y:139px;--w:108px;--h:102px;--delay:-2.53s;--phase:0.158"><span class="m-tile" style="transform:rotate(-3deg)"><img class="m-tile__img" src="/images/components-svg/imu-sensor.svg" alt="" width="108" height="102" decoding="async"></span></span>
<span class="opening__star" style="--x:-122px;--y:-159px;--w:142px;--h:98px;--delay:-2.94s;--phase:0.184"><span class="m-tile" style="transform:rotate(-16deg)"><img class="m-tile__img" src="/images/components-svg/arduino-board.svg" alt="" width="142" height="98" decoding="async"></span></span>
<span class="opening__star" style="--x:297px;--y:74px;--w:126px;--h:86px;--delay:-3.38s;--phase:0.211"><span class="m-tile" style="transform:rotate(21deg)"><img class="m-tile__img" src="/images/components-svg/buck-module.svg" alt="" width="126" height="86" decoding="async"></span></span>
<span class="opening__star" style="--x:-340px;--y:95px;--w:72px;--h:118px;--delay:-3.79s;--phase:0.237"><span class="m-tile" style="transform:rotate(8deg)"><img class="m-tile__img" src="/images/components-svg/led-crystal.svg" alt="" width="72" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:68px;--y:-99px;--w:138px;--h:56px;--delay:-4.21s;--phase:0.263"><span class="m-tile" style="transform:rotate(-5deg)"><img class="m-tile__img" src="/images/components-svg/resistor.svg" alt="" width="138" height="56" decoding="async"></span></span>
<span class="opening__star" style="--x:63px;--y:138px;--w:86px;--h:118px;--delay:-4.62s;--phase:0.289"><span class="m-tile" style="transform:rotate(-18deg)"><img class="m-tile__img" src="/images/components-svg/capacitor.svg" alt="" width="86" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:-228px;--y:-90px;--w:118px;--h:118px;--delay:-5.06s;--phase:0.316"><span class="m-tile" style="transform:rotate(19deg)"><img class="m-tile__img" src="/images/components-svg/stm32-ic.svg" alt="" width="118" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:309px;--y:-46px;--w:88px;--h:120px;--delay:-5.47s;--phase:0.342"><span class="m-tile" style="transform:rotate(6deg)"><img class="m-tile__img" src="/images/components-svg/mosfet.svg" alt="" width="88" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:-212px;--y:205px;--w:128px;--h:50px;--delay:-5.89s;--phase:0.368"><span class="m-tile" style="transform:rotate(-7deg)"><img class="m-tile__img" src="/images/components-svg/diode.svg" alt="" width="128" height="50" decoding="async"></span></span>
<span class="opening__star" style="--x:-21px;--y:-108px;--w:98px;--h:120px;--delay:-6.32s;--phase:0.395"><span class="m-tile" style="transform:rotate(-20deg)"><img class="m-tile__img" src="/images/components-svg/esp32-module.svg" alt="" width="98" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:162px;--y:93px;--w:108px;--h:102px;--delay:-6.74s;--phase:0.421"><span class="m-tile" style="transform:rotate(17deg)"><img class="m-tile__img" src="/images/components-svg/imu-sensor.svg" alt="" width="108" height="102" decoding="async"></span></span>
<span class="opening__star" style="--x:-264px;--y:7px;--w:142px;--h:98px;--delay:-7.15s;--phase:0.447"><span class="m-tile" style="transform:rotate(4deg)"><img class="m-tile__img" src="/images/components-svg/arduino-board.svg" alt="" width="142" height="98" decoding="async"></span></span>
<span class="opening__star" style="--x:224px;--y:-152px;--w:126px;--h:86px;--delay:-7.58s;--phase:0.474"><span class="m-tile" style="transform:rotate(-9deg)"><img class="m-tile__img" src="/images/components-svg/buck-module.svg" alt="" width="126" height="86" decoding="async"></span></span>
<span class="opening__star" style="--x:-17px;--y:250px;--w:72px;--h:118px;--delay:-8.0s;--phase:0.5"><span class="m-tile" style="transform:rotate(-22deg)"><img class="m-tile__img" src="/images/components-svg/led-crystal.svg" alt="" width="72" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:-103px;--y:-84px;--w:138px;--h:56px;--delay:-8.42s;--phase:0.526"><span class="m-tile" style="transform:rotate(15deg)"><img class="m-tile__img" src="/images/components-svg/resistor.svg" alt="" width="138" height="56" decoding="async"></span></span>
<span class="opening__star" style="--x:210px;--y:19px;--w:86px;--h:118px;--delay:-8.85s;--phase:0.553"><span class="m-tile" style="transform:rotate(2deg)"><img class="m-tile__img" src="/images/components-svg/capacitor.svg" alt="" width="86" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:-217px;--y:103px;--w:118px;--h:118px;--delay:-9.26s;--phase:0.579"><span class="m-tile" style="transform:rotate(-11deg)"><img class="m-tile__img" src="/images/components-svg/stm32-ic.svg" alt="" width="118" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:69px;--y:-210px;--w:88px;--h:120px;--delay:-9.68s;--phase:0.605"><span class="m-tile" style="transform:rotate(-24deg)"><img class="m-tile__img" src="/images/components-svg/mosfet.svg" alt="" width="88" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:183px;--y:217px;--w:128px;--h:50px;--delay:-10.11s;--phase:0.632"><span class="m-tile" style="transform:rotate(13deg)"><img class="m-tile__img" src="/images/components-svg/diode.svg" alt="" width="128" height="50" decoding="async"></span></span>
<span class="opening__star" style="--x:-152px;--y:-33px;--w:98px;--h:120px;--delay:-10.53s;--phase:0.658"><span class="m-tile" style="transform:rotate(0deg)"><img class="m-tile__img" src="/images/components-svg/esp32-module.svg" alt="" width="98" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:192px;--y:-60px;--w:108px;--h:102px;--delay:-10.94s;--phase:0.684"><span class="m-tile" style="transform:rotate(-13deg)"><img class="m-tile__img" src="/images/components-svg/imu-sensor.svg" alt="" width="108" height="102" decoding="async"></span></span>
<span class="opening__star" style="--x:-102px;--y:166px;--w:142px;--h:98px;--delay:-11.38s;--phase:0.711"><span class="m-tile" style="transform:rotate(24deg)"><img class="m-tile__img" src="/images/components-svg/arduino-board.svg" alt="" width="142" height="98" decoding="async"></span></span>
<span class="opening__star" style="--x:-107px;--y:-202px;--w:126px;--h:86px;--delay:-11.79s;--phase:0.737"><span class="m-tile" style="transform:rotate(11deg)"><img class="m-tile__img" src="/images/components-svg/buck-module.svg" alt="" width="126" height="86" decoding="async"></span></span>
<span class="opening__star" style="--x:326px;--y:116px;--w:72px;--h:118px;--delay:-12.21s;--phase:0.763"><span class="m-tile" style="transform:rotate(-2deg)"><img class="m-tile__img" src="/images/components-svg/led-crystal.svg" alt="" width="72" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:-155px;--y:28px;--w:138px;--h:56px;--delay:-12.62s;--phase:0.789"><span class="m-tile" style="transform:rotate(-15deg)"><img class="m-tile__img" src="/images/components-svg/resistor.svg" alt="" width="138" height="56" decoding="async"></span></span>
<span class="opening__star" style="--x:115px;--y:-121px;--w:86px;--h:118px;--delay:-13.06s;--phase:0.816"><span class="m-tile" style="transform:rotate(22deg)"><img class="m-tile__img" src="/images/components-svg/capacitor.svg" alt="" width="86" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:45px;--y:177px;--w:118px;--h:118px;--delay:-13.47s;--phase:0.842"><span class="m-tile" style="transform:rotate(9deg)"><img class="m-tile__img" src="/images/components-svg/stm32-ic.svg" alt="" width="118" height="118" decoding="async"></span></span>
<span class="opening__star" style="--x:-250px;--y:-132px;--w:88px;--h:120px;--delay:-13.89s;--phase:0.868"><span class="m-tile" style="transform:rotate(-4deg)"><img class="m-tile__img" src="/images/components-svg/mosfet.svg" alt="" width="88" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:367px;--y:-21px;--w:128px;--h:50px;--delay:-14.32s;--phase:0.895"><span class="m-tile" style="transform:rotate(-17deg)"><img class="m-tile__img" src="/images/components-svg/diode.svg" alt="" width="128" height="50" decoding="async"></span></span>
<span class="opening__star" style="--x:-109px;--y:80px;--w:98px;--h:120px;--delay:-14.74s;--phase:0.921"><span class="m-tile" style="transform:rotate(20deg)"><img class="m-tile__img" src="/images/components-svg/esp32-module.svg" alt="" width="98" height="120" decoding="async"></span></span>
<span class="opening__star" style="--x:1px;--y:-144px;--w:108px;--h:102px;--delay:-15.15s;--phase:0.947"><span class="m-tile" style="transform:rotate(7deg)"><img class="m-tile__img" src="/images/components-svg/imu-sensor.svg" alt="" width="108" height="102" decoding="async"></span></span>
<span class="opening__star" style="--x:177px;--y:133px;--w:142px;--h:98px;--delay:-15.58s;--phase:0.974"><span class="m-tile" style="transform:rotate(-6deg)"><img class="m-tile__img" src="/images/components-svg/arduino-board.svg" alt="" width="142" height="98" decoding="async"></span></span>
      </div>
      <div class="opening__fog"></div>
    </div>
    <div class="opening__copy">
      <div class="opening__title-in"><h1 class="m-text-2 opening__title" id="opening-title" style="font-size:clamp(44px,6.8vw,108px);line-height:0.94">Engineering begins with possibility.</h1></div>
      <div class="opening__actions">
        <a class="m-btn-2" href="/components"><span class="m-btn__dot" aria-hidden="true"></span><span class="m-btn__label">Explore Components</span></a>
        <a class="m-btn-3" href="/projects"><span class="m-btn-3__label">Explore Projects</span></a>
      </div>
    </div>
  </div>
  <div class="op__s2">
    <div class="op__sky" aria-hidden="true"><div class="op__sun"></div></div>
    <div class="op__floor">
      <div class="op__gaps" aria-hidden="true"><span class="op__gap"></span><span class="op__gap"></span><span class="op__gap"></span><span class="op__gap"></span><span class="op__gap"></span><span class="op__gap"></span></div>
      <div class="op__say">
        <h2 class="m-text-2"><span class="op__line">Genuine silicon.</span><span class="op__line">Audited builds.</span><span class="op__line">Zero guesswork.</span></h2>
        <p class="m-text-5">Every shipment is deducted transactionally, matched by Z-Intelligence to a Core Member, and electrically verified before leaving our Peenya bench.</p>
        <ul class="op__facts">
          <li class="m-badge">14 Categories</li>
          <li class="m-badge">GST Invoices</li>
          <li class="m-badge">100% Audited</li>
        </ul>
      </div>
      <figure class="op__snap op__snap--a">
        <div class="m-photo"><img src="/images/components/imu.jpg" alt="A woman in a red leotard, purple leggings and yellow leg warmers crouching" width="3493" height="4657" loading="lazy"></div>
        <figcaption class="m-text-3">STM32H743 Silicon</figcaption>
      </figure>
      <figure class="op__snap op__snap--b">
        <div class="m-photo"><img src="/images/components/esp32.jpg" alt="Legs in white roller skates with pink wheels and laces kicked up against a lilac wall" width="3840" height="5760" loading="lazy"></div>
        <figcaption class="m-text-3">ESP32-S3 DevKit</figcaption>
      </figure>
    </div>
  </div>
</section>
<!-- classes: seven classes as a list of big names where the row in the middle of the screen is lit with a lime band, a photo and details (animation: scene:classes) -->
<section id="classes" data-8b-section="classes" aria-labelledby="classes-title">
  <span class="cl__st cl__st--1" data-8b-motion="spin" data-turn="200" aria-hidden="true" style="--spin-rotate-from: -100deg; --spin-rotate-to: 100deg"><svg class="m-sticker-4" aria-hidden="true" focusable="false"><use href="#st-arc"/></svg></span>
  <span class="cl__st cl__st--2" data-8b-motion="spin" data-turn="-160" aria-hidden="true" style="--spin-rotate-from: 80deg; --spin-rotate-to: -80deg"><svg class="m-sticker-3" aria-hidden="true" focusable="false"><use href="#st-bolt"/></svg></span>
  <div class="cl__head">
    <h2 class="m-text-2" id="classes-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>Core Silicon.</span> <span>Pick your rail.</span></h2>
    <p class="m-text-5">Bench-verified components across 14 engineering disciplines, backed by manufacturer datasheets and live warehouse stock.</p>
  </div>
  <ol class="cl__list" data-8b-items=":scope > .cl__row">
    <li class="cl__row">
      <div class="cl__meta"><p class="m-text-3">STM32H743 · ₹2,450</p><p class="m-text">480 MHz ARM Cortex-M7 with 2 MB Flash, 1 MB SRAM, and dual-bank 16-bit ADC.</p></div>
      <h3 class="cl__name m-text-2"><span class="cl__band" aria-hidden="true"></span><span class="cl__label">Microcontrollers</span></h3>
      <div class="cl__pic m-photo"><img src="/images/components/stm32.jpg" alt="A group of women stepping forward together across a sunlit wooden studio floor" width="3089" height="2048" loading="lazy"></div>
    </li>
    <li class="cl__row">
      <div class="cl__meta"><p class="m-text-3">ESP32-S3 · ₹1,180</p><p class="m-text">Dual-core LX7 MCU with vector AI acceleration, Wi-Fi, BLE 5.0 Mesh, and 8 MB PSRAM.</p></div>
      <h3 class="cl__name m-text-2"><span class="cl__band" aria-hidden="true"></span><span class="cl__label">ESP32 &amp; Wi-Fi</span></h3>
      <div class="cl__pic m-photo"><img src="/images/components/esp32.jpg" alt="A class holding a balance pose in front of a wall painted with orange and teal triangles" width="3840" height="2160" loading="lazy"></div>
    </li>
    <li class="cl__row">
      <div class="cl__meta"><p class="m-text-3">ICM-42688-P · ₹890</p><p class="m-text">Ultra-low-noise 6-axis IMU gyro + accelerometer with 20-bit FIFO over 24 MHz SPI.</p></div>
      <h3 class="cl__name m-text-2"><span class="cl__band" aria-hidden="true"></span><span class="cl__label">MEMS Sensors</span></h3>
      <div class="cl__pic m-photo"><img src="/images/components/imu.jpg" alt="Two women working on boxing pads, one in blue gloves laughing" width="3000" height="2000" loading="lazy"></div>
    </li>
    <li class="cl__row">
      <div class="cl__meta"><p class="m-text-3">IRLB3034 · ₹620</p><p class="m-text">1.4 mΩ logic-level N-channel TO-220 MOSFET rated 195A / 40V for BLDC &amp; relays.</p></div>
      <h3 class="cl__name m-text-2"><span class="cl__band" aria-hidden="true"></span><span class="cl__label">Power MOSFETs</span></h3>
      <div class="cl__pic m-photo"><img src="/images/components/mosfet.jpg" alt="A quad roller skate seen from below against a wall of bright stripes" width="2316" height="3088" loading="lazy"></div>
    </li>
    <li class="cl__row">
      <div class="cl__meta"><p class="m-text-3">ESP32-S3 · ₹1,180</p><p class="m-text">Isolated 24V-to-5V 5A synchronous step-down buck stage with &lt;12 mVpp ripple.</p></div>
      <h3 class="cl__name m-text-2"><span class="cl__band" aria-hidden="true"></span><span class="cl__label">DC-DC Power</span></h3>
      <div class="cl__pic m-photo"><img src="/images/components/buck-converter.jpg" alt="A woman in blue leggings pressing two pink dumbbells forward by a big window" width="5760" height="3840" loading="lazy"></div>
    </li>
    <li class="cl__row">
      <div class="cl__meta"><p class="m-text-3">NVMe HAT+ · ₹1,890</p><p class="m-text">PCIe Gen3 x1 M.2 2280 NVMe carrier board with integrated 5V 5A rail.</p></div>
      <h3 class="cl__name m-text-2"><span class="cl__band" aria-hidden="true"></span><span class="cl__label">Raspberry Pi 5</span></h3>
      <div class="cl__pic m-photo"><img src="/images/components/rpi5.jpg" alt="A woman skipping with a rope in front of a blue gym wall" width="4000" height="6000" loading="lazy"></div>
    </li>
    <li class="cl__row">
      <div class="cl__meta"><p class="m-text-3">0603 Lab Book · ₹1,650</p><p class="m-text">8,500-piece 0.1% thin-film resistor binder + Murata X7R/C0G MLCC assortments.</p></div>
      <h3 class="cl__name m-text-2"><span class="cl__band" aria-hidden="true"></span><span class="cl__label">0.1% Passives</span></h3>
      <div class="cl__pic m-photo"><img src="/images/components/resistors.jpg" alt="Three women in a triangle pose on pink mats in a bright wooden studio" width="5616" height="3744" loading="lazy"></div>
    </li>
  </ol>
</section>

<!-- arc: a held screen where an orange sun rides an intensity curve while four phases light up (animation: scene:arc) -->
<section id="arc" data-8b-section="arc" aria-labelledby="arc-title">
  <div class="arc__stage">
    <div class="arc__head">
      <h2 class="m-text-2" id="arc-title">The fulfillment pipeline</h2>
      <p class="m-text-5">Every Z-Electronics order follows a deterministic four-stage engineering pipeline from verified payment to customer dispatch.</p>
    </div>
    <div class="arc__graph" aria-hidden="true">
      <svg viewBox="0 0 1000 360" focusable="false">
        <path class="arc__base" d="M0 340H1000"/>
        <path class="arc__line" d="M0 320C80 318 140 270 200 240S380 120 500 92C560 78 600 40 650 58S740 40 800 70C880 110 930 280 1000 312"/>
      </svg>
      <span class="arc__sun"></span>
    </div>
    <ol class="arc__phases" data-8b-items=":scope > .arc__phase" data-8b-fixed="4">
      <li class="arc__phase"><p class="m-text-3">Stage 01</p><h3 class="m-text-2">Verify</h3><p class="m-text">Razorpay HMAC-SHA256 verification and atomic PostgreSQL stock deduction.</p></li>
      <li class="arc__phase"><p class="m-text-3">Stage 02</p><h3 class="m-text-2">Assign</h3><p class="m-text">Z-Intelligence recommends the best Core Member; Sujith approves.</p></li>
      <li class="arc__phase"><p class="m-text-3">Stage 03</p><h3 class="m-text-2">Audit</h3><p class="m-text">Bench continuity, VNA sweeps, and ESD packaging logged with evidence.</p></li>
      <li class="arc__phase"><p class="m-text-3">Stage 04</p><h3 class="m-text-2">Dispatch</h3><p class="m-text">Sujith approves completion; customer gets live tracking &amp; GST invoice.</p></li>
    </ol>
  </div>
</section>

<!-- room: facts about the studio room beside a pile of five tilted photos (animation: scene:room) -->
<section id="room" data-8b-section="room" aria-labelledby="room-title">
  <div class="rm__grid">
    <div class="rm__text">
      <h2 class="m-text-2" id="room-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>One precision</span> <span>hardware lab</span></h2>
      <p class="m-text-5">42 Precision Way, Peenya Industrial Estate, Bengaluru — equipped for SMT rework, AOI, and RF calibration.</p>
      <dl class="rm__facts">
        <div><dt class="m-text-3">Floor</dt><dd class="m-text">Sprung maple, kind to knees and ankles.</dd></div>
        <div><dt class="m-text-3">Mirrors</dt><dd class="m-text">On two walls, so you see the coach from any spot.</dd></div>
        <div><dt class="m-text-3">Sound</dt><dd class="m-text">A proper speaker stack, loud but never painful.</dd></div>
        <div><dt class="m-text-3">Air</dt><dd class="m-text">Big windows and ceiling fans keep the peak bearable.</dd></div>
        <div><dt class="m-text-3">Changing</dt><dd class="m-text">Showers, lockers and hair dryers, free with every class.</dd></div>
        <div><dt class="m-text-3">Spots</dt><dd class="m-text">32 a class, bookable seven days ahead.</dd></div>
      </dl>
    </div>
    <div class="rm__pile">
      <div class="rm__shot rm__shot--1 m-photo"><img src="/images/components/arduino-uno.jpg" alt="A dance class moving across the studio in front of the triangle-painted wall" width="3840" height="2160" loading="lazy"></div>
      <div class="rm__shot rm__shot--2 m-photo"><img src="/images/components/capacitors.jpg" alt="A dancer in black holding a low lunge on the wooden floor" width="3840" height="2160" loading="lazy"></div>
      <div class="rm__shot rm__shot--3 m-photo"><img src="/images/components/diodes.jpg" alt="A class reaching both arms up on mats under tall windows" width="3840" height="2160" loading="lazy"></div>
      <div class="rm__shot rm__shot--4 m-photo"><img src="/images/components/mosfet.jpg" alt="Students holding a warrior pose with their arms stretched wide" width="3840" height="2160" loading="lazy"></div>
      <div class="rm__shot rm__shot--5 m-photo"><img src="/images/components/rpi5.jpg" alt="Feet in silver trainers mid-step on the maple floor" width="3840" height="2160" loading="lazy"></div>
    </div>
  </div>
</section>

<!-- coaches: a held screen where four coach cards roll past sideways with striped suns (animation: scene:coaches) -->
<section id="coaches" data-8b-section="coaches" aria-labelledby="coaches-title">
  <div class="co__stage">
    <div class="co__track" data-8b-items=":scope > .co__card">
      <div class="co__head">
        <h2 class="m-text-2" id="coaches-title">Core Team</h2>
        <p class="m-text-5">Six Core Team engineers verifying components, auditing custom builds, and maintaining 94%+ quality scores.</p>
      </div>
      <article class="co__card">
        <div class="co__visual"><span class="co__sun" aria-hidden="true"></span><div class="co__photo m-photo"><img src="https://images.unsplash.com/photo-1683848644078-f339179c4ff6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z3ltJTIwcG9ydHJhaXQlMjB3b21hbnxlbnwxfDF8fHwxNzkxMzY1NTQ4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="Dani, arms crossed in a training top against a blue backdrop" width="2624" height="3936" loading="lazy"></div></div>
        <h3 class="m-text-2">Arjun Menon</h3>
        <p class="m-text-3">MEMS Sensors · Jump</p>
        <p class="m-text">STM32H7, ARM Cortex-M7, CAN-FD &amp; 6-layer mixed-signal PCB design.</p>
      </article>
      <article class="co__card">
        <div class="co__visual"><span class="co__sun" aria-hidden="true"></span><div class="co__photo m-photo"><img src="https://images.unsplash.com/photo-1609858922226-d8e75c4502e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZpdG5lc3MlMjBjb2FjaCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTM2NTY0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Marco grinning and holding a weight plate out in front of him" width="4000" height="6000" loading="lazy"></div></div>
        <h3 class="m-text-2">Kavya Nair</h3>
        <p class="m-text-3">Pump · Microcontrollers</p>
        <p class="m-text">Assigns strength one rep at a time and picks every song himself.</p>
      </article>
      <article class="co__card">
        <div class="co__visual"><span class="co__sun" aria-hidden="true"></span><div class="co__photo m-photo"><img src="https://images.unsplash.com/photo-1755549477030-5642e66b6847?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGZpdG5lc3MlMjBjb2FjaCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTM2NTY0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Bev in glasses and a coral T-shirt, laughing" width="4000" height="6000" loading="lazy"></div></div>
        <h3 class="m-text-2">Rohan Deshmukh</h3>
        <p class="m-text-3">0.1% Passives · Microcontrollers</p>
        <p class="m-text">Isolated DC-DC buck stages, MOSFET thermal validation &amp; BMS.</p>
      </article>
      <article class="co__card">
        <div class="co__visual"><span class="co__sun" aria-hidden="true"></span><div class="co__photo m-photo"><img src="https://images.unsplash.com/photo-1619361814016-4acc36025fa9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGVyc29uYWwlMjB0cmFpbmVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTM2NTU0OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Theo standing outdoors in a red and black training T-shirt" width="4000" height="5000" loading="lazy"></div></div>
        <h3 class="m-text-2">Ananya Rao</h3>
        <p class="m-text-3">Power MOSFETs · ESP32 &amp; Wi-Fi</p>
        <p class="m-text">IPC-A-610 inspection, AOI verification &amp; ESD kitting.</p>
      </article>
    </div>
  </div>
</section>

<!-- week: a seven-day timetable of class slots with times and coaches -->
<section id="week" data-8b-section="week" aria-labelledby="week-title">
  <span class="wk__st wk__st--1" data-8b-motion="spin" data-turn="180" aria-hidden="true" style="--spin-rotate-from: -90deg; --spin-rotate-to: 90deg"><svg class="m-sticker-2" aria-hidden="true" focusable="false"><use href="#st-disc"/></svg></span>
  <div class="wk__head">
    <h2 class="m-text-2" id="week-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>This week</span> <span>on the bench</span></h2>
    <div>
      <p class="m-text-5">Scheduled bench verification runs, custom PCBA reflows, and university kit dispatches across the week.</p>
      <div class="wk__cta"><a class="m-btn" href="/components"><span class="m-btn__label">Book a class</span></a><a class="m-link m-text-3" href="#passes">See the passes</a></div>
    </div>
  </div>
  <div class="wk__days">
    <div class="wk__day"><h3 class="m-text-2">Mon</h3><ul class="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
      <li class="wk__slot m-surface"><span class="m-text-3">07:00</span><span class="m-text"><strong>Microcontrollers</strong> with Bev</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">12:15</span><span class="m-text"><strong>DC-DC Power</strong> with Marco</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">18:00</span><span class="m-text"><strong>MEMS Sensors</strong> with Dani</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">19:15</span><span class="m-text"><strong>ESP32 &amp; Wi-Fi</strong> with Theo</span></li>
    </ul></div>
    <div class="wk__day"><h3 class="m-text-2">Tue</h3><ul class="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
      <li class="wk__slot m-surface"><span class="m-text-3">07:00</span><span class="m-text"><strong>Raspberry Pi 5</strong> with Dani</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">18:00</span><span class="m-text"><strong>Power MOSFETs</strong> with Theo</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">19:15</span><span class="m-text"><strong>0.1% Passives</strong> with Bev</span></li>
    </ul></div>
    <div class="wk__day"><h3 class="m-text-2">Wed</h3><ul class="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
      <li class="wk__slot m-surface"><span class="m-text-3">07:00</span><span class="m-text"><strong>DC-DC Power</strong> with Marco</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">12:15</span><span class="m-text"><strong>Microcontrollers</strong> with Bev</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">18:00</span><span class="m-text"><strong>ESP32 &amp; Wi-Fi</strong> with Theo</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">19:15</span><span class="m-text"><strong>MEMS Sensors</strong> with Dani</span></li>
    </ul></div>
    <div class="wk__day"><h3 class="m-text-2">Thu</h3><ul class="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
      <li class="wk__slot m-surface"><span class="m-text-3">07:00</span><span class="m-text"><strong>MEMS Sensors</strong> with Dani</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">18:00</span><span class="m-text"><strong>DC-DC Power</strong> with Marco</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">19:15</span><span class="m-text"><strong>Power MOSFETs</strong> with Theo</span></li>
    </ul></div>
    <div class="wk__day"><h3 class="m-text-2">Fri</h3><ul class="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
      <li class="wk__slot m-surface"><span class="m-text-3">07:00</span><span class="m-text"><strong>Microcontrollers</strong> with Bev</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">12:15</span><span class="m-text"><strong>Raspberry Pi 5</strong> with Dani</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">17:30</span><span class="m-text"><strong>ESP32 &amp; Wi-Fi</strong> with Theo</span></li>
    </ul></div>
    <div class="wk__day"><h3 class="m-text-2">Sat</h3><ul class="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
      <li class="wk__slot m-surface"><span class="m-text-3">09:00</span><span class="m-text"><strong>Microcontrollers</strong> with Bev</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">10:15</span><span class="m-text"><strong>MEMS Sensors</strong> with Dani</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">11:30</span><span class="m-text"><strong>Power MOSFETs</strong> with Theo</span></li>
    </ul></div>
    <div class="wk__day"><h3 class="m-text-2">Sun</h3><ul class="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
      <li class="wk__slot m-surface"><span class="m-text-3">10:00</span><span class="m-text"><strong>0.1% Passives</strong> with Bev</span></li>
      <li class="wk__slot m-surface"><span class="m-text-3">11:15</span><span class="m-text"><strong>DC-DC Power</strong> with Marco</span></li>
    </ul></div>
  </div>
</section>

<!-- rewind: the monthly Rewind Friday night: a wordmark that glides in with colour ghosts and rewinds away, two photos and the event facts (animation: scene:rewind) -->
<section id="rewind" data-8b-section="rewind" aria-labelledby="rewind-title">
  <h2 class="m-text-4" id="rewind-title"><span class="rw__word" style="--len:6">Z-Labs</span><span class="rw__sub">Open Bench</span></h2>
  <div class="rw__body">
    <div class="rw__pics">
      <div class="rw__pic rw__pic--1"><div class="m-photo"><img src="/images/components/esp32.jpg" alt="A skater lacing up roller skates beside the rink under blue disco lights" width="2832" height="4240" loading="lazy"></div></div>
      <div class="rw__pic rw__pic--2"><div class="m-photo"><img src="/images/components/stm32.jpg" alt="A mirror ball throwing pink and violet light across a dark room" width="5901" height="3934" loading="lazy"></div></div>
    </div>
    <div class="rw__text">
      <p class="m-text-5">On the last Friday of every month the mats go to the wall, the mirror ball comes out and the studio turns into a roller rink, with an aerobics break every half hour.</p>
      <dl class="rw__facts">
        <dt class="m-text-3">Next</dt><dd class="m-text">Friday 30 October</dd>
        <dt class="m-text-3">Time</dt><dd class="m-text">7 pm to 10 pm, over-18s</dd>
        <dt class="m-text-3">Ticket</dt><dd class="m-text">£8 with skates, £4 for Custom 4-Layer members</dd>
      </dl>
      <a class="m-btn" href="/components"><span class="m-btn__label">Get on the list</span></a>
    </div>
  </div>
</section>

<!-- passes: three passes drawn as tickets with a stub, a price, a description and a button, and a first-class-free note -->
<section id="passes" data-8b-section="passes" aria-labelledby="passes-title">
  <span class="ps__st ps__st--1" data-8b-motion="spin" data-turn="220" aria-hidden="true" style="--spin-rotate-from: -110deg; --spin-rotate-to: 110deg"><svg class="m-sticker" aria-hidden="true" focusable="false"><use href="#st-tri"/></svg></span>
  <span class="ps__st ps__st--2" data-8b-motion="spin" data-turn="-180" aria-hidden="true" style="--spin-rotate-from: 90deg; --spin-rotate-to: -90deg"><svg class="m-sticker-5" aria-hidden="true" focusable="false"><use href="#st-zig"/></svg></span>
  <div class="ps__head">
    <h2 class="m-text-2" id="passes-title" data-8b-motion="rise"><span>Starter kits &amp; builds</span></h2>
    <p class="m-text-5">Bench-verified kits and turnkey custom hardware with GST-ready tax invoices.</p>
  </div>
  <ol class="ps__list" data-8b-items=":scope > .ps__ticket" data-8b-motion="stamp">
    <li style="--motion-stamp-rest: -2deg" class="ps__ticket m-surface">
      <div class="ps__stub"><p class="ps__price m-text-4">₹1,650</p><p class="m-text-3">resistor book</p></div>
      <div class="ps__body"><h3 class="m-text-2">0.1% Lab Book</h3><p class="m-text">8,500-piece 0603 precision resistor binder for analog front-end design.</p><a class="m-btn-2" href="#contact"><span class="m-btn__label">Book a class</span></a></div>
    </li>
    <li style="--motion-stamp-rest: 1.5deg" class="ps__ticket m-surface-2">
      <div class="ps__stub"><p class="ps__price m-text-4">₹4,950</p><p class="m-text-3">6 modules</p></div>
      <div class="ps__body"><h3 class="m-text-2">Telemetry Kit</h3><p class="m-text">ESP32-S3, ICM-42688-P IMU, LoRa SX1262, 5V Buck, and 48-page lab manual.</p><a class="m-btn-2" href="#contact"><span class="m-btn__label">Get the ten-pack</span></a></div>
    </li>
    <li style="--motion-stamp-rest: -1deg" class="ps__ticket m-surface-3">
      <div class="ps__stub"><p class="ps__price m-text-4">₹8,500</p><p class="m-text-3">turnkey pcba</p></div>
      <div class="ps__body"><h3 class="m-text-2">Custom 4-Layer</h3><p class="m-text">ENIG 4-layer SMT assembly, AOI optical audit, and firmware burn-in.</p><a class="m-btn-2" href="#contact"><span class="m-btn__label">Go unlimited</span></a></div>
    </li>
  </ol>
  <div class="ps__note"><span class="m-badge">GST Invoices Included</span><p class="m-text">New here? Book any class and tell us at the desk. Students and over-65s get 20% off every pass.</p></div>
</section>

<!-- regulars: five member quotes on cards that stand up from a flat board (animation: scene:regulars) -->
<section id="regulars" data-8b-section="regulars" aria-labelledby="regulars-title">
  <div class="rg__head">
    <h2 class="m-text-2" id="regulars-title">Verified labs</h2>
    <p class="m-text-5">Some of them came for one free class. Some of them now have keys. What they tell us at the desk:</p>
  </div>
  <div class="rg__stage">
    <ul class="rg__board" data-8b-items=":scope > .rg__quote">
      <li class="rg__quote m-surface" style="--regulars-li-rg-quote-rotate-from: -9deg; --regulars-li-rg-quote-rotate-to: -1.5deg"><blockquote><p class="m-text-5">“I came for the free class in 2019 and I haven’t missed a Tuesday since.”</p></blockquote><p class="m-text-3">Priya · Power MOSFETs</p></li>
      <li class="rg__quote m-surface-2" style="--regulars-li-rg-quote-rotate-from: 9deg; --regulars-li-rg-quote-rotate-to: 1.5deg"><blockquote><p class="m-text-5">“The only gym where I laugh more than I swear.”</p></blockquote><p class="m-text-3">Joe · MEMS Sensors</p></li>
      <li class="rg__quote m-surface" style="--regulars-li-rg-quote-rotate-from: -9deg; --regulars-li-rg-quote-rotate-to: -1.5deg"><blockquote><p class="m-text-5">“Bev’s warm-up is harder than most people’s whole workout.”</p></blockquote><p class="m-text-3">Hannah · Microcontrollers</p></li>
      <li class="rg__quote m-surface-3" style="--regulars-li-rg-quote-rotate-from: 9deg; --regulars-li-rg-quote-rotate-to: 1.5deg"><blockquote><p class="m-text-5">“I’m sixty-one and I bought leg warmers. No regrets at all.”</p></blockquote><p class="m-text-3">Carol · 0.1% Passives</p></li>
      <li class="rg__quote m-surface" style="--regulars-li-rg-quote-rotate-from: -9deg; --regulars-li-rg-quote-rotate-to: -1.5deg"><blockquote><p class="m-text-5">“Loud, friendly and very sweaty. Exactly what it says on the door.”</p></blockquote><p class="m-text-3">Sam · ESP32 &amp; Wi-Fi</p></li>
    </ul>
  </div>
</section>

<!-- contact: free-class form on the left, three info cards on the right -->
<section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
  <span class="ct__st ct__st--1" data-8b-motion="spin" data-turn="200" aria-hidden="true" style="--spin-rotate-from: -100deg; --spin-rotate-to: 100deg"><svg class="m-sticker-2" aria-hidden="true" focusable="false"><use href="#st-arc"/></svg></span>
  <div class="ct__head">
    <h2 class="m-text-2" id="contact-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>Commission</span> <span>a custom build</span></h2>
    <p class="m-text-5">Tell us which class you fancy and when. We’ll text you within a day to save your spot and tell you what to bring (water, trainers, nothing else).</p>
  </div>
  <div class="ct__grid">
    <form data-8b-placeholder="form" class="ct__form m-surface" action="#contact" method="post">
      <label class="m-field"><span class="m-text-3">Your name</span><input type="text" name="name" autocomplete="name" required></label>
      <label class="m-field"><span class="m-text-3">Mobile number</span><input type="tel" name="phone" autocomplete="tel" required></label>
      <label class="m-field ct__full"><span class="m-text-3">Email</span><input type="email" name="email" autocomplete="email"></label>
      <label class="m-field"><span class="m-text-3">Class</span><select name="class"><option>Microcontrollers</option><option>ESP32 &amp; Wi-Fi</option><option>MEMS Sensors</option><option>Power MOSFETs</option><option>DC-DC Power</option><option>Raspberry Pi 5</option><option>0.1% Passives</option><option>Not sure yet</option></select></label>
      <label class="m-field"><span class="m-text-3">Best day</span><select name="day"><option>Any day</option><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option></select></label>
      <label class="m-field ct__full"><span class="m-text-3">Anything we should know?</span><textarea name="note"></textarea></label>
      <div class="ct__send ct__full"><button class="m-btn" type="submit"><span class="m-btn__label">Submit request</span></button><p class="m-text">We never share your number.</p></div>
      <p class="ct__done m-surface-2 m-text" role="status" hidden>Thanks! We’ll text you within a day to confirm your spot.</p>
    </form>
    <ul class="ct__info" data-8b-items=":scope > .ct__item" data-8b-motion="stamp">
      <li class="ct__item m-surface-3"><p class="m-text-3">Find us</p><p class="m-text">First floor, Calder Mill<br>42 Precision Way, Peenya, Bengaluru 560058</p><p class="m-text">Five minutes from the station, bike racks in the yard.</p></li>
      <li class="ct__item m-surface"><p class="m-text-3">Desk hours</p><p class="m-text">Mon–Fri 6:30–21:00<br>Sat 8:30–13:00 · Sun 9:30–12:30</p></li>
      <li class="ct__item m-surface-2"><p class="m-text-3">Talk to us</p><p class="m-text"><a data-8b-placeholder="phone" class="m-link" href="tel:+441130000000">+91 80 4120 8890</a><br><a data-8b-placeholder="email" class="m-link" href="mailto:lab@z-electronics.in">lab@z-electronics.in</a></p></li>
    </ul>
  </div>
</section>
</main>

<!-- footer: a giant wordmark, three columns and a base line -->
<footer id="footer" data-8b-section="footer">
  <span class="ft__st ft__st--1" data-8b-motion="spin" data-turn="240" aria-hidden="true" style="--spin-rotate-from: -120deg; --spin-rotate-to: 120deg"><svg class="m-sticker-3" aria-hidden="true" focusable="false"><use href="#st-bolt"/></svg></span>
  <p class="m-text-4"><a class="ft__word" href="#opening" style="--len:8">Z-Electronics</a></p>
  <div class="ft__cols">
    <div>
      <h3 class="m-text-3">Z-Electronics Lab</h3>
      <p class="m-text">Loud, friendly group fitness on the first floor of Calder Mill, 42 Precision Way, Peenya, Bengaluru 560058. Since 1986.</p>
    </div>
    <div>
      <h3 class="m-text-3">On the floor</h3>
      <ul class="m-text">
        <li><a class="m-link" href="/components">Components</a></li>
        <li><a class="m-link" href="/projects">Projects</a></li>
        <li><a class="m-link" href="#rewind">Rewind Fridays</a></li>
        <li><a class="m-link" href="/compatibility">Compatibility</a></li>
      </ul>
    </div>
    <div>
      <h3 class="m-text-3">Say hello</h3>
      <ul class="m-text">
        <li><a data-8b-placeholder="phone" class="m-link" href="tel:+441130000000">+91 80 4120 8890</a></li>
        <li><a data-8b-placeholder="email" class="m-link" href="mailto:lab@z-electronics.in">lab@z-electronics.in</a></li>
        <li><a data-8b-placeholder="social" class="m-link" href="https://www.instagram.com/">Instagram</a></li>
        <li><a data-8b-placeholder="social" class="m-link" href="https://www.tiktok.com/">TikTok</a></li>
      </ul>
    </div>
  </div>
  <div class="ft__base m-text-3"><p>© 2026 Z-Electronics Lab Ltd · Design: <a href="https://8b.com/" style="color:inherit" data-8b-credit>8B</a></p><p>Made loud in Leeds</p></div>
</footer>

`;
