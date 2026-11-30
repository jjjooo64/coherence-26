function createElementWithTag_Text_andAppendTo_(tag,text,parent)
{
    var e = document.createElement(tag);
   e.innerHTML = text;

   parent.appendChild(e);
   return e;
}

function createLinkWithURL_Tag_Parent_withText_(url,wrapperTag,parent,text)
{
          if(!text) text = url;
           var a = document.createElement("a");
           a.href = url;
           a.innerText = text;
          var wrapper;
          if (wrapperTag)
          {
              wrapper = document.createElement(wrapperTag);
              wrapper.appendChild(a);
           }
          else
               wrapper = a;
           parent.appendChild(wrapper);
           return wrapper;

}

var style = document.createElement('style');
style.type = 'text/css';
style.innerHTML =
`
html, body{
  background-color:black;
  overflow-x: hidden;
  scrollbar-width: none;
}
body::-webkit-scrollbar {
  display: none;
}

.center {
  text-align: center;

}

body{
  background-color:black;
  overflow-x: hidden;
}

#greetings,#goodbye,#extrainfo{
  background-color: black;
  font-family: Palatino, "Palatino Linotype", Georgia, serif;
  font-style: italic;
  font-weight: normal;
  color: rgba(232, 240, 236, 0.82);
  letter-spacing: 0.03em;
}

a {
    font-style: normal;
    color:black;
}

.metaurl{
  font-size: 1.6vh;
   letter-spacing: 0.6vh;
}


#youmayfind, #greetdiv, #fullnamediv, #theabove{
  font-size: 4vh;
  font-weight: bold;
}

#concludediv{
  font-size: 3.5vh;
  font-weight: bold;
}

#secretbox{
    text-align: center;
    font-weight: bold;
    font-size: 3vh;
    font-family: initial;
    letter-spacing: normal;
    border: white;
    border-style: ridge;
    background: black;
    margin: 35px auto;
    width: 70%;
    max-width: 100%;
    box-sizing: border-box;
    font-style: normal;
    padding: 10px;
    color: cyan;
    border-width: 10px;
    position: relative;
    overflow: hidden;
}

#secretbox {
  background-image: var(--pearl-strip);
  background-size: 100% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

:root {
  --pearl-strip: linear-gradient(115deg, #e8ffff 0%, #b8f0f0 100%);
}


#mynameis, #includesextrainfo{
  font-size: 3vh;
}

#mynameis, #fullnamediv{
  display:none;
}



.resourcelinkwrapping{
    border-style: outset;
    border-width: thick;
    padding: 4px;
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    margin-left: auto;
    margin-right: auto;
    text-align: center;
    overflow-wrap: anywhere;
    word-break: break-word;
    font-size: 3vh;
    font-weight: bold;
    font-style: normal;
    font-family: Palatino, "Palatino Linotype", Georgia, serif;
    letter-spacing: 0.7vh;
}

.description{
  font-style: normal;
  font-weight: bold;
}

#list-block {
  position: relative;
  width: 88%;
  max-width: 100%;
  margin: auto;
  box-sizing: border-box;
}

#resources {
  height: var(--resources-height, 52vh);
  overflow-x: hidden;
  overflow-y: auto;
  background: transparent;
  font-style: normal;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

#resources::-webkit-scrollbar {
  display: none;
}

.edge {
  position: absolute;
  left: 0;
  right: 0;
  height: var(--fade-height, 45.2%);
  pointer-events: none;
  z-index: 1;
}

.edge-top {
  top: 0;
  background: linear-gradient(to bottom,
    rgba(0,0,0,1) 0%,
    rgba(0,0,0,0.994) 10%,
    rgba(0,0,0,0.972) 20%,
    rgba(0,0,0,0.923) 30%,
    rgba(0,0,0,0.855) 40%,
    rgba(0,0,0,0.782) 50%,
    rgba(0,0,0,0.697) 60%,
    rgba(0,0,0,0.561) 70%,
    rgba(0,0,0,0.396) 80%,
    rgba(0,0,0,0.206) 90%,
    rgba(0,0,0,0) 100%);
}

.edge-bottom {
  bottom: 0;
  background: linear-gradient(to top,
    rgba(0,0,0,1) 0%,
    rgba(0,0,0,0.994) 10%,
    rgba(0,0,0,0.972) 20%,
    rgba(0,0,0,0.923) 30%,
    rgba(0,0,0,0.855) 40%,
    rgba(0,0,0,0.782) 50%,
    rgba(0,0,0,0.697) 60%,
    rgba(0,0,0,0.561) 70%,
    rgba(0,0,0,0.396) 80%,
    rgba(0,0,0,0.206) 90%,
    rgba(0,0,0,0) 100%);
}

.resourcelisting0, .resourcelisting1{
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  margin-top: 0;
  margin-bottom: 6vh;
  font-size: 2.4vh;
  font-family: Palatino, "Palatino Linotype", Georgia, serif;
  font-weight: bold;
  font-style: normal;
  letter-spacing: 0.3vh;
}

.resourcelisting0 > *,
.resourcelisting1 > * {
  display: block;
  width: fit-content;
  max-width: 100%;
  min-width: 0;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
  box-sizing: border-box;
}

#resources .pearltext {
  display: block;
  width: fit-content;
  max-width: 100%;
  min-width: 0;
  margin-left: auto;
  margin-right: auto;
  overflow-wrap: anywhere;
  word-break: break-word;
  box-sizing: border-box;
  background-image: var(--pearl-strip);
  background-size: 100% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  font-family: Palatino, "Palatino Linotype", Georgia, serif;
  font-weight: bold;
  font-style: normal;
}

.domainlinkwrapper{
  
  padding:10px;
}

#goodbye  {
  font-family: initial;
  letter-spacing: normal;
  font-weight: bold;
}
.domainlink {
  background-image: var(--pearl-strip);
  background-size: 100% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
    font-family: Palatino, "Palatino Linotype", Georgia, serif;
    font-weight: bold;
    font-style: normal;
    letter-spacing: 0.3vh;
   font-size: 3.5vh;
}
a:link{

  text-decoration: none;
}
a:visited{

  text-decoration: none;
}
a:hover{

  text-decoration: none;
}
a:active{
  text-decoration: none;
}

.namelisting{

  color:cyan;
  font-style: normal;
}
`;
document.getElementsByTagName('head')[0].appendChild(style);

(function intro() {
  const cover = document.createElement("div");
  cover.id = "intro-cover";
  cover.style.cssText = "position:fixed;inset:0;z-index:9999;background:#000;pointer-events:none;";

  function mount() {
    if (!document.body) return;
    if (!cover.parentNode) document.body.appendChild(cover);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  window.intro = {
    fadeMs: 4000,
    circleAfter: 0.1,
    circleMs: 6000,
    outerLead: 0.5,
    outerSpeed: 0.65,
    midSpeed: 0.5,
    punchSeconds: 1,
    punchLead: 0,
    centerStart: 0
  };

  window.startIntro = function () {
    mount();
    const secret = document.getElementById("secretbox");
    const list = document.getElementById("list-block");
    const greetings = document.getElementById("greetings");
    const center = document.querySelector(".center");

    function fade(el, ms, delay) {
      if (!el) return;
      el.style.opacity = "0";
      const start = performance.now() + (delay || 0);
      function tick(now) {
        if (now < start) {
          requestAnimationFrame(tick);
          return;
        }
        const p = Math.min(1, (now - start) / ms);
        el.style.opacity = String(p);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function revealCircle(el, ms, startAt) {
      if (!el) return;
      const canvas = document.createElement("canvas");
      canvas.style.cssText = "position:fixed;z-index:10000;pointer-events:none;";
      document.body.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      const ox = 0.15 + Math.random() * 0.7;
      const oy = 0.15 + Math.random() * 0.7;

      function tick(now) {
        const rect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const bl = parseFloat(cs.borderLeftWidth) || 0;
        const br = parseFloat(cs.borderRightWidth) || 0;
        const bt = parseFloat(cs.borderTopWidth) || 0;
        const bb = parseFloat(cs.borderBottomWidth) || 0;
        const dpr = window.devicePixelRatio || 1;
        const w = Math.max(1, rect.width - bl - br);
        const h = Math.max(1, rect.height - bt - bb);
        canvas.style.left = (rect.left + bl) + "px";
        canvas.style.top = (rect.top + bt) + "px";
        canvas.style.width = w + "px";
        canvas.style.height = h + "px";
        canvas.width = Math.max(1, Math.round(w * dpr));
        canvas.height = Math.max(1, Math.round(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const cx = ox * w;
        const cy = oy * h;
        const size = Math.max(w, h);
        const far = Math.max(
          Math.hypot(cx, cy),
          Math.hypot(w - cx, cy),
          Math.hypot(cx, h - cy),
          Math.hypot(w - cx, h - cy)
        );

        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);

        if (now < startAt) {
          requestAnimationFrame(tick);
          return;
        }

        const t = (now - startAt) / ms;
        const lead = window.intro.outerLead;
        let outer;
        let mid;
        let punch;
        if (t < lead) {
          outer = t * size * window.intro.outerSpeed;
          mid = 0;
          const punchT = Math.max(0, t - window.intro.punchLead);
          punch = window.intro.centerStart + (1 - window.intro.centerStart) * Math.min(1, punchT / window.intro.punchSeconds);
        } else {
          const u = t - lead;
          outer = t * size * window.intro.outerSpeed;
          mid = u * size * window.intro.midSpeed;
          const punchT = Math.max(0, t - window.intro.punchLead);
          punch = window.intro.centerStart + (1 - window.intro.centerStart) * Math.min(1, punchT / window.intro.punchSeconds);
        }

        ctx.globalCompositeOperation = "destination-out";
        const edge = Math.max(outer, mid + 1, 1);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, edge);
        const midU = Math.min(0.98, mid / edge);
        g.addColorStop(0, "rgba(0,0,0," + punch.toFixed(4) + ")");
        g.addColorStop(midU, "rgba(0,0,0," + punch.toFixed(4) + ")");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, edge, 0, Math.PI * 2);
        ctx.fill();

        if (mid < far || punch < 1) requestAnimationFrame(tick);
        else canvas.remove();
      }
      requestAnimationFrame(tick);
    }

    if (secret) secret.style.borderColor = "transparent";
    let textWrap = null;
    if (greetings) {
      textWrap = document.createElement("span");
      for (const n of [...greetings.childNodes]) {
        if (n.nodeType === 3) textWrap.appendChild(n);
      }
      if (textWrap.childNodes.length) {
        textWrap.style.opacity = "0";
        greetings.insertBefore(textWrap, greetings.firstChild);
      }
      for (const n of [...greetings.childNodes]) {
        if (n.nodeType === 1 && n !== secret) n.style.opacity = "0";
      }
    }
    if (center) {
      for (const child of center.children) {
        if (child !== greetings && child !== list) child.style.opacity = "0";
      }
    }

    function startFades() {
      if (textWrap) fade(textWrap, window.intro.fadeMs);
      fade(document.getElementById("greetdiv"), window.intro.fadeMs);
      fade(document.getElementById("concludediv"), window.intro.fadeMs);
      if (center) {
        for (const child of center.children) {
          if (child !== greetings && child !== list) fade(child, window.intro.fadeMs);
        }
      }
      if (secret) {
        const start = performance.now();
        function tickBorder(now) {
          const p = Math.min(1, (now - start) / window.intro.fadeMs);
          secret.style.borderColor = "rgba(255,255,255," + p + ")";
          if (p < 1) requestAnimationFrame(tickBorder);
        }
        requestAnimationFrame(tickBorder);
      }
    }

    startFades();
    const circlesAt = performance.now() + window.intro.fadeMs * window.intro.circleAfter;
    if (secret) revealCircle(secret, window.intro.circleMs, circlesAt);
    if (list) revealCircle(list, window.intro.circleMs, circlesAt);
    cover.remove();
  };
})();

(function startPearl() {
  const PALETTE = ["#e8ffff", "#b8f0f0", "#f0e8ff", "#e0f8e8", "#fff8e0"];
  const root = document.documentElement;
  window.pearl = {
    "paused": false,
    "segmentPercent": 80,
    "secondsPerWidth": 10,
    "secondsBetweenDirectionChange": 8,
    "directionChangeMinFactor": 0.4,
    "directionChangeDuration": 4,
    "changeDirection": false,
    "segmentWidthMin": 0.1,
    "startHoldPercent": 2,
    "endHoldPercent": 2,
    "initialListingFadePercent": 40,
    "resourcesHeightVh": 50,
    "fadeHeightPercent": 35
};

  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(c) {
    return "#" + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  }
  function lerp(a, b, t) {
    return a.map((v, i) => v + (b[i] - v) * t);
  }
  function pick(except) {
    const gold = "#fff8e0";
    if (Math.random() < 0.6 && gold !== except) return gold;
    let c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    if (except && c === except) return pick(except);
    return c;
  }
  function randWidth(seg) {
    const min = Math.max(0.05, Math.min(1, Number(window.pearl.segmentWidthMin) || 0.5));
    return seg * (min + Math.random() * (1 - min));
  }
  function locate(pos, seg) {
    while (pos < origin) {
      const w = randWidth(seg);
      colors.unshift(hexToRgb(pick(rgbToHex(colors[0]))));
      widths.unshift(w);
      origin -= w;
    }
    let p = origin;
    let i = 0;
    while (true) {
      if (i >= widths.length) {
        widths.push(randWidth(seg));
        colors.push(hexToRgb(pick(rgbToHex(colors[colors.length - 1]))));
      }
      if (pos <= p + widths[i] + 1e-9) {
        const frac = widths[i] > 0 ? Math.max(0, Math.min(1, (pos - p) / widths[i])) : 0;
        return { i: i, frac: frac, start: p };
      }
      p += widths[i];
      i++;
    }
  }
  function holdFractions() {
    let start = Math.max(0, Number(window.pearl.startHoldPercent) || 0) / 100;
    let end = Math.max(0, Number(window.pearl.endHoldPercent) || 0) / 100;
    if (start + end > 0.999) {
      const scale = 0.999 / (start + end);
      start *= scale;
      end *= scale;
    }
    return { start: start, fadeEnd: 1 - end };
  }
  function fadeT(frac) {
    const h = holdFractions();
    if (frac <= h.start) return 0;
    if (frac >= h.fadeEnd) return 1;
    return (frac - h.start) / (h.fadeEnd - h.start);
  }
  function colorAt(textPos, seg) {
    const loc = locate(textPos, seg);
    return lerp(colors[loc.i], colors[loc.i + 1], fadeT(loc.frac));
  }
  function cutAndRenew(seg, newDir) {
    const exitPos = newDir < 0 ? offset : offset + 1;
    const edgeColor = colorAt(exitPos, seg);
    const fresh = hexToRgb(pick(rgbToHex(edgeColor)));
    const loc = locate(exitPos, seg);
    if (newDir < 0) {
      const remain = Math.max(0.01, loc.start + widths[loc.i] - exitPos);
      colors = [edgeColor.slice()].concat(colors.slice(loc.i + 1));
      widths = [remain].concat(widths.slice(loc.i + 1));
      origin = exitPos;
      const w = randWidth(seg);
      colors.unshift(fresh);
      widths.unshift(w);
      origin -= w;
    } else {
      const used = Math.max(0.01, exitPos - loc.start);
      colors = colors.slice(0, loc.i + 1).concat([edgeColor.slice()]);
      widths = widths.slice(0, loc.i).concat([used]);
      widths.push(randWidth(seg));
      colors.push(fresh);
    }
  }

  let colors = [hexToRgb(pick()), hexToRgb(pick())];
  let widths = [0.5];
  let origin = 0;
  let offset = 0;
  let direction = 1;
  let velocity = 0;
  let prevSign = 1;
  let phase = "coast";
  let phaseTime = 0;
  let coastLength = 0;
  let turnStartVelocity = 0;
  let last = performance.now();
  let lastStrip = "";

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const boxVh = Number(window.pearl.resourcesHeightVh) || 50;
    const fadePct = Number(window.pearl.fadeHeightPercent) || 30;
    root.style.setProperty("--resources-height", boxVh + "vh");
    root.style.setProperty("--fade-height", fadePct + "%");
    const spacerH = (boxVh * fadePct / 100) + "vh";
    const spacer = document.getElementById("listing-spacer");
    const spacerBottom = document.getElementById("listing-spacer-bottom");
    if (spacer) spacer.style.height = spacerH;
    if (spacerBottom) spacerBottom.style.height = spacerH;

    if (!window.pearl.paused) {
      const seg = Math.max(0.05, (Number(window.pearl.segmentPercent) || 100) / 100);
      const seconds = Math.max(0.2, Number(window.pearl.secondsPerWidth) || 8);
      const coastBase = Math.max(0, Number(window.pearl.secondsBetweenDirectionChange) || 0);
      const coastMin = Math.max(0, Math.min(1, Number(window.pearl.directionChangeMinFactor) || 0.4));
      const turn = Math.max(0, Number(window.pearl.directionChangeDuration) || 0);
      const speed = 1 / seconds;
      if (coastLength <= 0) coastLength = coastBase * (coastMin + Math.random() * (1 - coastMin));

      if (phase === "coast") {
        velocity = direction * speed;
        phaseTime += dt;
        if (window.pearl.changeDirection && phaseTime >= coastLength) {
          phase = "turn";
          phaseTime = 0;
          turnStartVelocity = velocity;
        }
      } else if (turn <= 0) {
        direction = -direction;
        velocity = direction * speed;
        phase = "coast";
        phaseTime = 0;
        coastLength = coastBase * (coastMin + Math.random() * (1 - coastMin));
      } else {
        const t = Math.min(1, phaseTime / turn);
        velocity = turnStartVelocity * (1 - 2 * t);
        phaseTime += dt;
        if (phaseTime >= turn) {
          direction = -direction;
          velocity = direction * speed;
          phase = "coast";
          phaseTime = 0;
          coastLength = coastBase * (coastMin + Math.random() * (1 - coastMin));
        }
      }

      offset += velocity * dt;

      const sign = velocity > 0 ? 1 : velocity < 0 ? -1 : prevSign;
      if (sign !== prevSign) {
        cutAndRenew(seg, sign);
        prevSign = sign;
      }

      const h = holdFractions();
      const stops = [];
      function addStop(pos, color) {
        if (pos < offset - 1e-6 || pos > offset + 1 + 1e-6) return;
        stops.push({ pct: (pos - offset) * 100, color: rgbToHex(color) });
      }
      addStop(offset, colorAt(offset, seg));
      locate(offset, seg);
      locate(offset + 1, seg);
      let p = origin;
      for (let i = 0; i < widths.length; i++) {
        const start = p;
        const end = p + widths[i];
        if (end >= offset - 1e-6 && start <= offset + 1 + 1e-6) {
          addStop(start, colors[i]);
          addStop(start + h.start * widths[i], colors[i]);
          addStop(start + h.fadeEnd * widths[i], colors[i + 1]);
          addStop(end, colors[i + 1]);
        }
        p = end;
        if (start > offset + 1) break;
      }
      addStop(offset + 1, colorAt(offset + 1, seg));
      stops.sort(function (a, b) { return a.pct - b.pct; });
      const parts = ["linear-gradient(115deg"];
      let prev = -1;
      for (let s = 0; s < stops.length; s++) {
        const pct = Math.max(0, Math.min(100, stops[s].pct));
        if (pct - prev < 0.05 && s !== stops.length - 1) continue;
        prev = pct;
        parts.push(stops[s].color + " " + pct.toFixed(2) + "%");
      }
      const strip = parts.join(", ") + ")";
      if (strip !== lastStrip) {
        root.style.setProperty("--pearl-strip", strip);
        lastStrip = strip;
      }
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

function br (s,n){return s?(s+("<br>".repeat(n))):"";}

function createNameListingFromProtocol_Domain_andAppendTo_(protocol, domain,parent)
{
   var div = createElementWithTag_Text_andAppendTo_("div", domain.replaceAll(".","dot").toUpperCase() ,parent);
  var a = createLinkWithURL_Tag_Parent_withText_
  (  protocol + "://" + domain
    ,""
    ,div
    , " " + domain
  );
  a.className = "domainlink";

  div.className = "namelisting";
}

function replaceClusters(str, alphabet, replacer) {
  if (!alphabet) return str;
  const escaped = alphabet.replace(/[-\\\]^]/g, '\\$&');
  const regex = new RegExp(`[${escaped}]+`, 'g');
  return str.replace(regex, () => replacer);
}

function parseMetaurl(metaurl)
{
    var lower = metaurl.toLowerCase(); 
    lower = replaceClusters(lower, "/#", "/");
    lower = lower.at(-1)=="/" ? lower.slice(0,-1) : lower;
    var splitAt = lower.lastIndexOf("/");
    if (splitAt >= 0) {
        return [lower.slice(0, splitAt), lower.slice(splitAt + 1)];
    }
    else{
        return [lower, ""];
    }
}

function addressBar()
{
    return parseMetaurl(location.href.slice(location.protocol.length + 2));
}

async function main() {
  const data = await renderParameters.load();
  renderParameters.domains = data.domains;
  renderParameters.resourceLocations = data.resourceLocations;
  renderParameters.verificationText = data.verificationText;

  if (renderParameters.title)
    document.title = renderParameters.title;

  var center = document.createElement("div");
  center.className = 'center';
  document.body.appendChild(center);
  var greetingsdiv = createElementWithTag_Text_andAppendTo_("div", br(renderParameters.title,2), center);
  greetingsdiv.id = "greetings"
  var secretBox = document.createElement("div");
  secretBox.id = "secretbox";
  greetingsdiv.appendChild(secretBox);
  secretBox.innerText = renderParameters.verificationText || renderParameters.boxFiller;

  // Secret tap sequence to open admin: 
  // 1 (start) -> 2 (0.7-1.2s) -> 3 (0-300ms) -> 4 (0.7-1.2s) -> 5 (0.7-1.2s) -> 6 (0-300ms)
  (function () {
    const steps = [
      { min: 700, max: 1200 }, // after 1
      { min: 0,   max: 300  }, // after 2
      { min: 700, max: 1200 }, // after 3
      { min: 700, max: 1200 }, // after 4
      { min: 0,   max: 300  }  // after 5
    ];
    let step = 0;
    let last = 0;
    let timer = null;

    function reset() {
      step = 0;
      last = 0;
      if (timer) clearTimeout(timer);
      timer = null;
    }

    secretBox.addEventListener("click", () => {
      const now = Date.now();
      if (step === 0) {
        step = 1;
        last = now;
        timer = setTimeout(reset, 1500);
        return;
      }
      const dt = now - last;
      const expected = steps[step - 1];
      if (dt >= expected.min && dt <= expected.max) {
        step++;
        last = now;
        if (timer) clearTimeout(timer);
        if (step === 6) {
          reset();
          const base = (renderParameters.endpoint || "").replace(/\/$/, "");
          if (base) location.href = base + "/admin";
          return;
        }
        timer = setTimeout(reset, 1500);
      } else {
        reset();
      }
    });
  })();

  var greetdiv = createElementWithTag_Text_andAppendTo_("div",   br(renderParameters.greeting,2)   ,greetingsdiv);
  greetdiv.id = "greetdiv";

  var concludediv = createElementWithTag_Text_andAppendTo_("div",    br(renderParameters.conclusion,1) ,greetingsdiv);
  concludediv.id = "concludediv";

  var here = addressBar();
  var matches = [];
  var sameDomain = [];
  var otherDomain = [];
  for (var item of renderParameters.resourceLocations){
      var parsed = parseMetaurl(item.metaURL);
      var entry = { metaurl: item.metaURL, resource: item, parsed: parsed };
      if (parsed[0] === here[0] && parsed[1] === here[1])
          matches.push(entry);
      else if (parsed[0] === here[0])
          sameDomain.push(entry);
      else
          otherDomain.push(entry);
  }
    
  var extrainfodiv = document.createElement("div");
  center.appendChild(extrainfodiv);
  extrainfodiv.className = "extrainfo";
  extrainfodiv.id = "extrainfo";


    var listBlock = document.createElement("div");
listBlock.id = "list-block";
center.appendChild(listBlock);

var resourcesdiv = document.createElement("div");
resourcesdiv.className = "resources";
resourcesdiv.id = "resources";
listBlock.appendChild(resourcesdiv);

var listingSpacer = document.createElement("div");
listingSpacer.id = "listing-spacer";
listingSpacer.style.height = "15vh";
listingSpacer.style.flexShrink = "0";
resourcesdiv.appendChild(listingSpacer);

var edgeTop = document.createElement("div");
edgeTop.className = "edge edge-top";
listBlock.appendChild(edgeTop);

var edgeBottom = document.createElement("div");
edgeBottom.className = "edge edge-bottom";
listBlock.appendChild(edgeBottom);

  var goodbye = document.createElement("div");
  goodbye.className = "goodbye";
  goodbye.id = "goodbye";
  center.appendChild(goodbye);

  const resourceRenderer
  =
  {
     rendered : {}
    ,render(metaurl,resource,highlight)
    {
      var url = resource.url
      if (!this.rendered[url] || !url)
      {
        this.rendered[url]=true;
        var div = document.createElement("div");
        resourcesdiv.appendChild(div);
        createElementWithTag_Text_andAppendTo_("p",metaurl,div).className="metaurl pearltext";
        var rlw = document.createElement("div");
        rlw.className = "resourcelinkwrapping";
        if (resource.nonclickable)
        {
          rlw.textContent = url;
          rlw.classList.add("pearltext");
        }
        else
        {
          var a = document.createElement("a");
          a.href = url;
          a.innerText = url;
          a.className = "resourcelink pearltext";
          rlw.appendChild(a);
        }
        div.appendChild(rlw);
        div.className = Object.keys(this.rendered).length%2?"resourcelisting1":"resourcelisting0";
        if(highlight)
          div.classList.add("my-class");
        createElementWithTag_Text_andAppendTo_("p",resource.description||"",div).className="description pearltext";
      }
    }
  };

  var matchCount = matches.length;
  if(matchCount>0)
  {
     createElementWithTag_Text_andAppendTo_
     (
         "div"
         ,  renderParameters.tagFoundSmallText
        ,extrainfodiv
    ).id = "includesextrainfo";

    createElementWithTag_Text_andAppendTo_
    (
         "div"
        , renderParameters.tagFoundBigText(matchCount)
        , extrainfodiv
    ).id = "youmayfind";

    for (var match of matches)
    {
      resourceRenderer.render(match.metaurl , match.resource, true);
    }
  }

    const urlParams = new URLSearchParams(window.location.search);
    const hideExtras = urlParams.get('hideExtras') !== null ;
    if (!hideExtras)
    {
        for (var entry of sameDomain.concat(otherDomain))
        {
            resourceRenderer.render(entry.metaurl , entry.resource);
        }
    }
     createElementWithTag_Text_andAppendTo_("div", renderParameters.goodbye, goodbye).id="theabove";
   var allDomains = renderParameters.maindomains.concat(renderParameters.domains);
   var currentDomains = allDomains.filter(e=>e[1].toLowerCase()===here[0]);
   var unMatchedDomains = allDomains.filter(e=>e[1].toLowerCase()!==here[0]);
    for (d of hideExtras ? (matchCount ? currentDomains : []) : currentDomains.concat(unMatchedDomains))
    {
      var div
      = createLinkWithURL_Tag_Parent_withText_
      (  d[0] + "://" + d[1]
        ,"div"
        ,goodbye
        ,  d[1]
      )
      ;
      div.className = "domainlinkwrapper";
      div.getElementsByTagName("a")[0].className = "domainlink";
    }
    var listingSpacerBottom = document.createElement("div");
    listingSpacerBottom.id = "listing-spacer-bottom";
    listingSpacerBottom.style.height = listingSpacer.style.height;
    listingSpacerBottom.style.flexShrink = "0";
    resourcesdiv.appendChild(listingSpacerBottom);
    resourcesdiv.scrollTop = listingSpacer.offsetHeight - edgeTop.offsetHeight * ((Number(window.pearl.initialListingFadePercent) || 0) / 100);
    if (window.startIntro) window.startIntro();
}

main();
