# Playground initial test

This branch hosts a standalone, experimental build of the in-browser VS Code
playground for the TerraConstructs AWS workshop. It runs OpenTofu, the
TerraConstructs CDKTF component, the AWS CLI, and a custom AWS API emulator,
all as WebAssembly components in the browser. No server and no AWS account
are needed.

This is a vendored snapshot, not a reproducible build. See `NOTICE` for
license attribution of the vendored components.

Known limits of this initial test:
- No demo workspace content yet. The terminal starts in an empty folder.
- OpenTofu only runs its built-in `aws`/`local`/`inmem` providers, not the
  real `hashicorp/aws` Terraform provider.
- Cross-origin isolation is supplied by a service worker
  (`coi-serviceworker.js`), since GitHub Pages does not support custom
  response headers.
