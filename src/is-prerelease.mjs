// 1.2.0-rc.1 as SemVer writes it, and 1.2.0rc1 or 1.2.0.dev1 as Python does. A build number, 1.2.0+5, is not one.
const prerelease = /\d+\.\d+\.\d+(?:-[0-9a-z]|\.?(?:a|b|rc|dev)\d+$)/i;

/** Whether a release tag, such as npm-v1.2.0-preview.1, names a version that most people don't install yet. */
export function isPrerelease(tag) {
  return prerelease.test(tag);
}
