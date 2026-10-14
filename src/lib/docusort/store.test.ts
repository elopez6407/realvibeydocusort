import assert from "node:assert/strict";
import { it } from "node:test";

const storage = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: undefined,
});
Object.defineProperty(globalThis, "window", {
  configurable: true,
  value: {
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
      clear: () => storage.clear(),
    },
  },
});

const { useDocuStore } = await import("./store.ts");

it("uses the SortAI recommendation until a user chooses a strategy", () => {
  const original = useDocuStore.getState();
  try {
    useDocuStore.setState({
      ...original,
      organizationChoiceMade: false,
      settings: { ...original.settings, organization: "streamlined" },
    });

    useDocuStore.getState().recommendAiOrganization();
    assert.equal(useDocuStore.getState().settings.organization, "aiRecommended");
    assert.equal(useDocuStore.getState().organizationChoiceMade, false);

    useDocuStore.getState().patchSettings({ organization: "date" });
    useDocuStore.getState().recommendAiOrganization();
    assert.equal(useDocuStore.getState().settings.organization, "date");
    assert.equal(useDocuStore.getState().organizationChoiceMade, true);
  } finally {
    useDocuStore.setState(original);
  }
});

it("treats an applied profile as an explicit organization choice", () => {
  const original = useDocuStore.getState();
  try {
    useDocuStore.setState({
      ...original,
      organizationChoiceMade: false,
      profiles: [
        {
          id: "test-profile",
          name: "Test",
          createdAt: new Date(0).toISOString(),
          settings: { organization: "detailed" },
        },
      ],
      settings: { ...original.settings, organization: "streamlined" },
    });

    useDocuStore.getState().applyProfile("test-profile");
    useDocuStore.getState().recommendAiOrganization();

    assert.equal(useDocuStore.getState().settings.organization, "detailed");
    assert.equal(useDocuStore.getState().organizationChoiceMade, true);
  } finally {
    useDocuStore.setState(original);
  }
});