import { defineChromeBindings } from "@takazudo/zudo-doc/chrome-bindings";

// Keep the filesystem tree, but stop Broaden at each header section.
export const chromeBindings = defineChromeBindings({
  sidebarsConfig: {
    overview: { items: [], scopeRoot: "configured" },
    core: { items: [], scopeRoot: "configured" },
    "vim-mode": { items: [], scopeRoot: "configured" },
    extensions: { items: [], scopeRoot: "configured" },
    recipes: { items: [], scopeRoot: "configured" },
    claude: { items: [], scopeRoot: "configured" },
  },
});
