// Run with node --test tests/browser.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");

function demo() {
  const form = new EventTarget();
  const email = new EventTarget();
  const result = { textContent: "" };
  const document = { getElementById: id => ({ form, email, result })[id] };
  vm.runInNewContext(readFileSync(require.resolve("../web/app.js"), "utf8"), { document });
  return {
    edit(value) {
      email.value = value;
      email.dispatchEvent(new Event("input"));
      return result.textContent;
    },
    submit() {
      const event = new Event("submit", { cancelable: true });
      form.dispatchEvent(event);
      assert.ok(event.defaultPrevented);
      return result.textContent;
    }
  };
}

test("editing or deleting a message clears its previous verdict", () => {
  const page = demo();
  page.edit("Please review the project report");
  assert.equal(page.submit(), "Likely legitimate");
  assert.equal(page.edit("WIN a free cash prize"), "");
  assert.equal(page.submit(), "Likely spam");
  assert.equal(page.edit(""), "");
});

test("distinguishes blank messages from unfamiliar vocabulary", () => {
  const page = demo();
  page.edit("   ");
  assert.equal(page.submit(), "Enter an email to analyze");
  page.edit("quasar nebula");
  assert.match(page.submit(), /^Inconclusive/);
});
