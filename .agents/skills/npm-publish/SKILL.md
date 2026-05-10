---
name: npm-publish
description: "Use this skill when preparing or publishing a Node.js package to npm. It provides a safe release workflow: build first, create a tarball with npm pack, inspect the package contents with tar, choose the correct semantic version bump such as minor or major, and then publish."
---

# NPM Publish

## Overview

Use this skill for repository release work when the output is an npm package. Favor verification before publishing: build the package, inspect the exact tarball that npm will upload, then bump the version and publish.

## Release Workflow

1. Confirm the working tree is in a releasable state. Do not publish with unrelated local edits unless the user explicitly wants that.
2. Run the package build first:
   `npm run build`
3. Create the publish tarball without uploading anything:
   `npm pack`
4. Inspect the tarball contents to verify only intended files are included:
   `tar -tf <package-name>-<version>.tgz`
5. If deeper inspection is useful, unpack to a temp directory:
   `mkdir -p /tmp/npm-pack-check && tar -xzf <package-name>-<version>.tgz -C /tmp/npm-pack-check`
6. Check `package/package.json`, generated `dist/` files, and absence of secrets, tests, or local-only assets.
7. Choose the version bump:
   `npm version minor` for backward-compatible features.
   `npm version major` for breaking API changes.
8. Re-run `npm run build` and `npm pack` after the version bump if the release artifacts or metadata changed.
9. Publish:
   `npm publish`

## Versioning Rules

Use semantic versioning.

- `minor`: new functionality without breaking existing consumers
- `major`: breaking API, renamed exports, removed behavior, or incompatible type changes

If the change is only a bug fix, prefer `npm version patch` even though the common release decision here is between `minor` and `major`.

## Checks Before Publish

- `package.json` has the expected `name`, `version`, `main`, and `types`
- the build output is current
- the tarball contents match what users should install
- no credentials, `.env` files, or private notes are included

## Response Pattern

When using this skill, report:

- the commands you ran
- the version bump you chose and why
- the tarball filename you inspected
- whether the package is ready to publish or what must be fixed first
