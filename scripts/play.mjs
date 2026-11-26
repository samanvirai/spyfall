import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.SPYFALL_URL ?? "http://127.0.0.1:4317";
const out = "/tmp/spyfall-shots";
fs.mkdirSync(out, { recursive: true });

const names = ["Sam", "Cyrus", "Alex", "Maya", "Jordan"];
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

const pages = [];
for (const name of names) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", (error) => console.log("PAGEERROR", name, error.message));
  pages.push({ name, page, context });
}

async function shot(page, file) {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${file}.png` });
  console.log("shot", file);
}

function cardInfo(text) {
  if (text.includes("the Spy")) return { spy: true, location: null };
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const index = lines.indexOf("THE LOCATION");
  return { spy: false, location: lines[index + 1] ?? "" };
}

async function reveal(page) {
  await page.getByTestId("reveal-card").waitFor();
  await page.getByTestId("reveal-card").click();
  await page.waitForTimeout(700);
  const text = await page.getByTestId("role-card").innerText();
  return cardInfo(text);
}

async function conceal(page) {
  await page.getByTestId("reveal-card").click();
  await page.getByTestId("timer").waitFor();
}

try {
  const host = pages[0].page;
  await host.goto(base);
  await host.getByTestId("name-input").waitFor();
  await host.getByTestId("name-input").fill("Sam");
  const slots = host.getByTestId("code-input");
  await slots.nth(0).fill("K");
  await slots.nth(1).fill("7");
  await slots.nth(2).fill("M");
  await slots.nth(3).focus();
  await shot(host, "01-home");

  await host.getByTestId("create-room").click();
  await host.getByTestId("room-code").waitFor();
  const code = (await host.getByTestId("room-code").innerText()).trim();
  console.log("room", code);

  for (const player of pages.slice(1)) {
    await player.page.goto(`${base}/?code=${code}`);
    await player.page.getByTestId("name-input").waitFor();
    const filled = await player.page.getByTestId("code-input").evaluateAll((inputs) => inputs.map((input) => input.value).join(""));
    if (filled !== code) throw new Error(`${player.name} link filled ${filled}, expected ${code}`);
    await player.page.getByTestId("name-input").fill(player.name);
    await player.page.getByTestId("join-room").click();
    await player.page.getByTestId("player-row").first().waitFor();
  }

  await host.getByText("5 of 5 ready").waitFor();
  await shot(host, "02-lobby");
  await host.getByTestId("copy-code").click();
  await host.waitForTimeout(200);
  const copied = await host.evaluate(() => navigator.clipboard.readText());
  if (copied !== code) throw new Error(`clipboard was ${copied}`);

  await host.getByTestId("start-round").click();
  await host.getByTestId("reveal-card").waitFor();
  await shot(host, "03-reveal-down");

  const roles = [];
  for (const player of pages) {
    const info = await reveal(player.page);
    roles.push({ ...player, ...info });
    console.log(player.name, info.spy ? "SPY" : info.location);
  }
  const spy = roles.find((player) => player.spy);
  const innocents = roles.filter((player) => !player.spy);
  if (!spy || innocents.length < 3) throw new Error("deal failed");
  await shot(innocents[0].page, "04-reveal-location");
  await shot(spy.page, "05-reveal-spy");

  for (const player of roles) await conceal(player.page);

  for (const label of ["Airplane", "Casino", "Hospital", "School", "Theater"]) {
    await spy.page.locator("[data-testid='cross-location']", { hasText: label }).click();
  }
  await shot(spy.page, "06-in-round");

  const peek = spy.page.getByTestId("peek");
  const box = await peek.boundingBox();
  await spy.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await spy.page.mouse.down();
  await spy.page.waitForTimeout(200);
  const peeking = await spy.page.getByText("RELEASE TO HIDE").count();
  await spy.page.mouse.up();
  if (!peeking) throw new Error("hold to peek did not show the card");

  await host.reload();
  await host.getByTestId("timer").waitFor();
  console.log("refresh restored the round");

  await innocents[0].page.getByTestId("call-vote").click();
  for (const player of roles) await player.page.getByTestId("vote-option").first().waitFor();
  const accused = innocents[0].name;
  await innocents[1].page.locator("[data-testid='vote-option']", { hasText: accused }).click();
  await shot(innocents[1].page, "07-vote");

  const voters = roles.filter((player) => player.name !== accused).slice(0, 3);
  for (const voter of voters) {
    await voter.page.locator("[data-testid='vote-option']", { hasText: accused }).click();
    await voter.page.getByTestId("lock-vote").click();
  }
  await host.getByTestId("results-title").waitFor();
  const wrongTitle = (await host.getByTestId("results-title").innerText()).replace(/\s+/g, " ");
  const wrongBody = await host.getByTestId("results-body").innerText();
  console.log("wrong vote", wrongTitle, wrongBody);
  if (!wrongTitle.includes("Got away")) throw new Error(`expected spy win, got ${wrongTitle}`);
  if (!/wrong vote/i.test(wrongBody)) throw new Error(wrongBody);
  await shot(host, "08-results-spy-wins");

  await host.getByTestId("play-again").click();
  await host.getByTestId("start-round").waitFor();
  for (const player of pages.slice(1)) {
    await player.page.getByText(/Waiting for|Start the round/).waitFor();
  }
  await host.getByTestId("start-round").click();

  const second = [];
  for (const player of pages) {
    await player.page.getByTestId("reveal-card").waitFor();
    const info = await reveal(player.page);
    second.push({ ...player, ...info });
    await conceal(player.page);
  }
  const spy2 = second.find((player) => player.spy);
  const location = second.find((player) => player.location)?.location;
  if (!spy2 || !location) throw new Error("second deal failed");
  console.log("spy guess", spy2.name, "location", location);
  await spy2.page.getByTestId("guess-location").click();
  await spy2.page.locator("[data-testid='guess-option']", { hasText: location }).click();
  await spy2.page.getByTestId("lock-guess").click();
  await host.getByTestId("results-title").waitFor();
  const guessBody = await host.getByTestId("results-body").innerText();
  console.log("spy guess result", guessBody);
  if (!guessBody.toLowerCase().includes(location.toLowerCase())) throw new Error(guessBody);
  if (!/correct guess/i.test(guessBody)) throw new Error(guessBody);

  await host.getByTestId("play-again").click();
  await host.getByTestId("start-round").waitFor();
  await host.getByTestId("start-round").click();
  const third = [];
  for (const player of pages) {
    await player.page.getByTestId("reveal-card").waitFor();
    const info = await reveal(player.page);
    third.push({ ...player, ...info });
    await conceal(player.page);
  }
  const spy3 = third.find((player) => player.spy);
  await host.getByTestId("call-vote").click();
  for (const player of third) await player.page.getByTestId("lock-vote").waitFor();
  const accusers = third.filter((player) => player.name !== spy3.name).slice(0, 3);
  for (const voter of accusers) {
    await voter.page.locator("[data-testid='vote-option']", { hasText: spy3.name }).click();
    await voter.page.getByTestId("lock-vote").click();
  }
  await host.getByTestId("results-title").waitFor();
  const caughtTitle = (await host.getByTestId("results-title").innerText()).replace(/\s+/g, " ");
  const caughtBody = await host.getByTestId("results-body").innerText();
  console.log("caught", caughtTitle, caughtBody);
  if (!caughtTitle.includes("Caught")) throw new Error(caughtTitle);
  await shot(host, "09-results-caught");

  await pages[1].page.getByTestId("new-room").click();
  await pages[1].page.getByTestId("name-input").waitFor();
  await host.getByTestId("name-input").waitFor();
  console.log("new room returned everyone home");
  console.log("PASS");
} catch (error) {
  console.error("FAIL", error);
  for (const player of pages) {
    await player.page.screenshot({ path: `${out}/fail-${player.name}.png` }).catch(() => {});
  }
  process.exitCode = 1;
} finally {
  await browser.close();
}
