import assert from "node:assert/strict";
import { test } from "node:test";
import { sessionNames } from "./session-names.mjs";

const spaces = [{ tabs: [{ id: "tab1", name: "Manual name" }, { id: "tab2", name: "2" }] }];
const pane = { tab: "tab1", terminal: "t1", app: "opencode", title: "OC | My session" };

test("syncs an existing manual tab name to the session name", () => {
  assert.deepEqual(sessionNames(spaces, [pane]), [{ id: "tab1", name: "My session" }]);
});

test("a /rename title change produces the new tab name without a turn", () => {
  const current = [{ tabs: [{ id: "tab1", name: "My session" }] }];
  assert.deepEqual(sessionNames(current, [{ ...pane, title: "OC | Renamed 🦉" }]),
    [{ id: "tab1", name: "Renamed 🦉" }]);
  assert.deepEqual(sessionNames(current, [pane]), []);
});

test("ignores shells, mod panes, empty titles and the OpenCode home screen", () => {
  for (const candidate of [
    { ...pane, app: null, program: { key: "shell" } },
    { ...pane, terminal: null },
    { ...pane, title: "OC | " },
    { ...pane, title: "OpenCode" },
    { ...pane, title: null },
  ]) assert.deepEqual(sessionNames(spaces, [candidate]), []);
});

test("recognizes OpenCode without status reporting and leaves other tabs alone", () => {
  assert.deepEqual(sessionNames(spaces, [{ ...pane, app: null, program: { key: "opencode" } }]),
    [{ id: "tab1", name: "My session" }]);
});

test("split tabs consistently follow the first OpenCode pane", () => {
  assert.deepEqual(sessionNames(spaces, [
    { tab: "tab1", terminal: "shell", program: { key: "shell" } },
    pane,
    { ...pane, terminal: "t2", title: "OC | Other session", focused: true },
  ]), [{ id: "tab1", name: "My session" }]);
});

test("handles other spaces and machine-qualified IDs", () => {
  const remote = [{ tabs: [{ id: "remote/tab1", name: "1" }] }];
  assert.deepEqual(sessionNames([...spaces, ...remote], [pane, { ...pane, tab: "remote/tab1" }]),
    [{ id: "tab1", name: "My session" }, { id: "remote/tab1", name: "My session" }]);
});
