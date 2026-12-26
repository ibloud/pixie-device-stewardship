import { copyFile, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const client = path.resolve(here, "../dist/client");
const publicCss = path.resolve(client, "assets/atmosphere.css");
const sourceCss = path.resolve(here, "../src/guide.css");
await mkdir(path.dirname(publicCss), { recursive: true });
await copyFile(sourceCss, publicCss);

const breadcrumbData = {
  "field-notes/state-of-revealing-the-veil/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["State of Revealing the Veil","https://atmosphere.loptrlab.com/field-notes/state-of-revealing-the-veil/"]],
  "field-notes/the-exit-is-still-open/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["The Exit Is Still Open: Testing a Flashback Before Shooting More","https://atmosphere.loptrlab.com/field-notes/the-exit-is-still-open/"]],
  "field-notes/talent-is-not-the-problem/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["Talent Is Not the Problem: Who Finances Opportunity?","https://atmosphere.loptrlab.com/field-notes/talent-is-not-the-problem/"]],
  "field-notes/creative-sovereignty/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["Creative Sovereignty: Building Accessible Infrastructure for Independent Artists","https://atmosphere.loptrlab.com/field-notes/creative-sovereignty/"]],
  "field-notes/we-already-have-the-infrastructure/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["We Already Have the Infrastructure. Why Aren’t We Using It?","https://atmosphere.loptrlab.com/field-notes/we-already-have-the-infrastructure/"]],
  "field-notes/beyond-the-metaverse/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["Beyond the Metaverse: Building Worlds Without Owning Their People","https://atmosphere.loptrlab.com/field-notes/beyond-the-metaverse/"]],
  "field-notes/from-right-to-repair-to-right-to-participate/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["From Right to Repair to Right to Participate: Rebuilding the Infrastructure of Live Music","https://atmosphere.loptrlab.com/field-notes/from-right-to-repair-to-right-to-participate/"]],
  "field-notes/the-right-to-create-without-sacrificing-the-right-to-live/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["The Right to Create Without Sacrificing the Right to Live","https://atmosphere.loptrlab.com/field-notes/the-right-to-create-without-sacrificing-the-right-to-live/"]],
  "field-notes/accessibility-without-exposure/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["Accessibility Without Exposure","https://atmosphere.loptrlab.com/field-notes/accessibility-without-exposure/"]],
  "field-notes/paying-billionaires-to-waste-your-time/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["Paying Billionaires to Waste Your Time","https://atmosphere.loptrlab.com/field-notes/paying-billionaires-to-waste-your-time/"]],
  "field-notes/the-inheritance-of-inequality/index.html": [["Loptr Lab","https://atmosphere.loptrlab.com/"],["Field Notes","https://atmosphere.loptrlab.com/field-notes/"],["The Inheritance of Inequality — The Black Mirror We Built","https://atmosphere.loptrlab.com/field-notes/the-inheritance-of-inequality/"]],
  "field-notes/what-hurts-can-also-heal/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["What Hurts Can Also Heal", "https://atmosphere.loptrlab.com/field-notes/what-hurts-can-also-heal/"]],
  "field-notes/when-the-account-becomes-the-attack-surface/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["When the Account Becomes the Attack Surface", "https://atmosphere.loptrlab.com/field-notes/when-the-account-becomes-the-attack-surface/"]],
  "field-notes/what-the-cut-cost/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["What the Cut Cost", "https://atmosphere.loptrlab.com/field-notes/what-the-cut-cost/"]],
  "field-notes/when-the-gatekeeper-sells-the-key/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["When the Gatekeeper Sells the Key", "https://atmosphere.loptrlab.com/field-notes/when-the-gatekeeper-sells-the-key/"]],
  "field-notes/what-can-we-leave-behind/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["What Can We Leave Behind?", "https://atmosphere.loptrlab.com/field-notes/what-can-we-leave-behind/"]],
  "field-notes/what-are-we-asking-people-to-pay-for/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["What Are We Asking People to Pay For?", "https://atmosphere.loptrlab.com/field-notes/what-are-we-asking-people-to-pay-for/"]],
  "field-notes/beyond-the-personal-data-server/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["Beyond the Personal Data Server", "https://atmosphere.loptrlab.com/field-notes/beyond-the-personal-data-server/"]],
  "field-notes/people-over-profit/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["People Over Profit", "https://atmosphere.loptrlab.com/field-notes/people-over-profit/"]],

  "field-notes/protecting-creative-work-on-an-independent-budget/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["Protecting Creative Work on an Independent Budget", "https://atmosphere.loptrlab.com/field-notes/protecting-creative-work-on-an-independent-budget/"]],
  "field-notes/the-architecture-of-silence/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["The Architecture of Silence", "https://atmosphere.loptrlab.com/field-notes/the-architecture-of-silence/"]],
  "field-notes/who-owns-the-record/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["Who Owns the Record?", "https://atmosphere.loptrlab.com/field-notes/who-owns-the-record/"]],
  "field-notes/accessibility-is-not-a-favor/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["Accessibility Is Not a Favor", "https://atmosphere.loptrlab.com/field-notes/accessibility-is-not-a-favor/"]],
  "field-notes/the-reality-of-change/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["The Reality of Change", "https://atmosphere.loptrlab.com/field-notes/the-reality-of-change/"]],
  "field-notes/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"]],
  "field-notes/an-artist-should-be-a-node-not-a-tenant/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["An Artist Should Be a Node, Not a Tenant", "https://atmosphere.loptrlab.com/field-notes/an-artist-should-be-a-node-not-a-tenant/"]],
  "field-notes/your-infrastructure-is-a-business-decision/index.html": [["Loptr Lab", "https://atmosphere.loptrlab.com/"], ["Field Notes", "https://atmosphere.loptrlab.com/field-notes/"], ["Your Infrastructure Is a Business Decision", "https://atmosphere.loptrlab.com/field-notes/your-infrastructure-is-a-business-decision/"]],
};

const required = [
  "field-notes/state-of-revealing-the-veil/index.html",
  "field-notes/the-exit-is-still-open/index.html",
  "field-notes/talent-is-not-the-problem/index.html",
  "field-notes/creative-sovereignty/index.html",
  "field-notes/we-already-have-the-infrastructure/index.html",
  "field-notes/beyond-the-metaverse/index.html",
  "field-notes/from-right-to-repair-to-right-to-participate/index.html",
  "field-notes/the-right-to-create-without-sacrificing-the-right-to-live/index.html",
  "field-notes/accessibility-without-exposure/index.html",
  "field-notes/paying-billionaires-to-waste-your-time/index.html",
  "field-notes/the-inheritance-of-inequality/index.html",
  "field-notes/what-hurts-can-also-heal/index.html",
  "field-notes/when-the-account-becomes-the-attack-surface/index.html",
  "field-notes/what-the-cut-cost/index.html",
  "field-notes/when-the-gatekeeper-sells-the-key/index.html",
  "field-notes/what-can-we-leave-behind/index.html",
  "field-notes/what-are-we-asking-people-to-pay-for/index.html",
  "field-notes/beyond-the-personal-data-server/index.html",
  "field-notes/people-over-profit/index.html",
  "field-notes/protecting-creative-work-on-an-independent-budget/index.html",
  "field-notes/the-architecture-of-silence/index.html",
  "field-notes/who-owns-the-record/index.html",
  "field-notes/accessibility-is-not-a-favor/index.html",
  "field-notes/the-reality-of-change/index.html",
  "field-notes/index.html",
  "field-notes/an-artist-should-be-a-node-not-a-tenant/index.html",
  "field-notes/your-infrastructure-is-a-business-decision/index.html",
];
// Check every emitted Field Notes page, including articles not yet in the route list.
const fieldNotes = path.join(client, "field-notes");
for (const file of await readdir(fieldNotes, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = (await readFile(path.join(fieldNotes, file), "utf8"))
    .replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "");
  const tags = html.match(/<[a-z](?:[^"'<>]|"[^"]*"|'[^']*')*>/gi) ?? [];
  const stylesheets = tags.filter(tag => /^<link\b/i.test(tag)
    && /\srel\s*=\s*(?:"[^"]*\bstylesheet\b[^"]*"|'[^']*\bstylesheet\b[^']*'|stylesheet(?=\s|\/?>))/i.test(tag));
  if (stylesheets.length !== 1
    || !/\shref\s*=\s*["']\/assets\/atmosphere\.css(?:[?#][^"']*)?["']/i.test(stylesheets[0])
    || tags.some(tag => /^<style\b/i.test(tag) || /\sstyle\s*=/i.test(tag))) {
    throw new Error("Field Notes must use only the shared Atmosphere stylesheet, without page overrides: " + file);
  }
}

for (const rel of required) {
  const file = path.join(client, rel);
  let html = await readFile(file, "utf8");
  const crumbs = breadcrumbData[rel];
  if (!crumbs) throw new Error("Missing SEO breadcrumb definition: " + rel);
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], position) => ({ "@type": "ListItem", position: position + 1, name, item })) };
  html = html.replace("</head>", `<script type="application/ld+json" data-field-notes-breadcrumbs>${JSON.stringify(schema)}</script></head>`);
  await writeFile(file, html);
  if (!/<title>[^<]+<\/title>/i.test(html) || !/<h1\b/i.test(html)) {
    throw new Error("Field Notes page is missing a title or heading: " + rel);
  }
  const refs = [...html.matchAll(/(?:href|src)=["']([^"']+)["']/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!ref.startsWith("/") || ref.startsWith("//") || ref.startsWith("/#")) continue;
    const pathname = ref.split(/[?#]/, 1)[0];
    let target = path.join(client, pathname.replace(/^\//, ""));
    if (pathname.endsWith("/")) target = path.join(target, "index.html");
    else {
      try { await stat(target); }
      catch { target = path.join(target, "index.html"); }
    }
    try { await stat(target); }
    catch { throw new Error("Broken local link or asset in " + rel + ": " + ref); }
  }
}
const css = await readFile(publicCss, "utf8");
if (!css.includes("Shared Field Notes publication components")) {
  throw new Error("Generated shared stylesheet lacks Field Notes components.");
}
console.log("Field Notes publication verified: routes, titles, shared CSS, and local links/assets.");

// Guard the actual emitted page, not just its editorial Markdown record.
const supportCase = await readFile(path.join(client, "field-notes/what-are-we-asking-people-to-pay-for/index.html"), "utf8");
for (const marker of ['id="subtitlekit-support"', 'href="#subtitlekit-support"', 'https://subtitlekit.com/en/support/', 'https://atmosphere.money/developers', 'A support card worth testing', '/field-notes/assets/subtitlekit-support-dec26.webp']) {
  if (!supportCase.includes(marker)) throw new Error("Value-first support case is missing from the rendered Field Note: " + marker);
}
