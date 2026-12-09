import { panes, run, spaces } from "herdr";
import Tabs from "./stock-tabs.js";
import { sessionNames } from "./session-names.mjs";

export default class OpenCodeTabs extends Tabs {
  render(cx) {
    for (const rename of sessionNames(spaces(), panes())) {
      run("tab.rename", rename);
    }
    return super.render(cx);
  }
}
