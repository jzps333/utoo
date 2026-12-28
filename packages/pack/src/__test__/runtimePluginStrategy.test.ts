import { expect, it } from "vitest";
import { useWorkerThreads } from "../utils/runtimePluginStratety";

it.each([
  ["20.20.2", false],
  ["24.13.1", false],
  ["25.4.0", false],
  ["26.13.9", false],
  ["26.14.0", true],
  ["27.0.0-alpha.0.0.1", false],
  ["27.0.0-alpha.0.1.0", true],
] as const)("chooses a loader runtime for Node %s", (version, threads) => {
  expect(useWorkerThreads(version)).toBe(threads);
});
