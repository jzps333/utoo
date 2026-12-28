import semver from "semver";

// Node #65967 fixed a teardown crash with live Node-API threadsafe functions.
// Keep the existing process fallback for older versions and explicit overrides
// at the call sites.
export function useWorkerThreads(version = process.versions.node): boolean {
  return semver.satisfies(
    version,
    ">=26.14.0 <27.0.0-0 || >=27.0.0-alpha.0.1.0",
    {
      includePrerelease: true,
    },
  );
}
