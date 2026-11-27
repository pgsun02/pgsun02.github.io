const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const source = fs.readFileSync(path.join(__dirname, "../assets/community.js"), "utf8");

function setup() {
  const listeners = {};
  const status = { hidden: false };
  const fallback = { hidden: true };
  const frame = { contentWindow: {}, addEventListener(name, fn) { listeners[name] = fn; } };
  const container = {
    frame: null,
    querySelector() { return this.frame; },
    appendChild(script) { this.script = script; }
  };
  let timeout;
  let observe;
  let timerCleared = false;
  const context = {
    window: {
      homepageConfig: { giscus: { repo: "owner/repo", repoId: "R_test", categoryId: "DIC_test" } },
      location: { hostname: "localhost" },
      addEventListener(name, fn) { listeners[name] = fn; }
    },
    document: {
      querySelector() { return container; },
      getElementById(id) { return id === "guestbook-status" ? status : fallback; },
      createElement() { return { setAttribute() {}, addEventListener(name, fn) { listeners[`script-${name}`] = fn; } }; }
    },
    MutationObserver: class {
      constructor(fn) { observe = fn; }
      observe() {}
      disconnect() {}
    },
    console: { warn() {} },
    setTimeout(fn) { timeout = fn; return 1; },
    clearTimeout() { timerCleared = true; }
  };
  vm.runInNewContext(source, context);
  container.frame = frame;
  observe();
  return {
    status,
    loaded: () => listeners.load(),
    timeout: () => timeout(),
    scriptError: () => listeners["script-error"](),
    timerCleared: () => timerCleared,
    message(data, origin = "https://giscus.app", sender = frame.contentWindow) {
      listeners.message({ origin, source: sender, data: { giscus: data } });
    }
  };
}

test("first visit: Discussion not found is an empty guestbook", () => {
  const page = setup();
  page.message({ error: "Discussion not found" });
  assert.equal(page.status.hidden, true);
  assert.equal(page.timerCleared(), true);
  page.loaded();
  assert.equal(page.status.hidden, true);
});

test("timeout is advisory and a late iframe load recovers", () => {
  const page = setup();
  page.timeout();
  assert.equal(page.status.hidden, false);
  assert.match(page.status.textContent, /taking longer/);
  page.loaded();
  assert.equal(page.status.hidden, true);
});

test("widget messages recover from a missed load event", () => {
  const page = setup();
  page.timeout();
  page.message({ resizeHeight: 400 });
  assert.equal(page.status.hidden, true);
});

test("real service errors stay visible after load and resize", () => {
  const page = setup();
  page.message({ error: "API rate limit exceeded" });
  page.loaded();
  page.message({ resizeHeight: 400 });
  assert.equal(page.status.hidden, false);
  assert.match(page.status.textContent, /reported an error/);
});

test("script connection failure has a distinct message", () => {
  const page = setup();
  page.scriptError();
  assert.equal(page.status.hidden, false);
  assert.match(page.status.textContent, /could not connect/);
  assert.equal(page.timerCleared(), true);
});

test("ignore messages from a different origin or window", () => {
  const page = setup();
  page.loaded();
  page.message({ error: "test" }, "https://untrusted.example");
  page.message({ error: "test" }, "https://giscus.app", {});
  page.message(null);
  assert.equal(page.status.hidden, true);
});
