Source: https://terraconstructs.dev/workshops/aws/typescript/advanced-topics/publishing-constructs/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-website/workshops/aws/)

- [Prerequisites](/terraconstructs-website/workshops/aws/prerequisites/)

- [TypeScript Workshop](/terraconstructs-website/workshops/aws/typescript/)

  - [New Project](/terraconstructs-website/workshops/aws/typescript/create-project/)

  - [Hello, CDKTN!](/terraconstructs-website/workshops/aws/typescript/hello-cdk/)

  - [Writing constructs](/terraconstructs-website/workshops/aws/typescript/hit-counter/)

  - [Using construct libraries](/terraconstructs-website/workshops/aws/typescript/table-viewer/)

  - [Clean up](/terraconstructs-website/workshops/aws/typescript/cleanups/)

  - [Advanced Topics](/terraconstructs-website/workshops/aws/typescript/advanced-topics/)

    - [Testing Constructs](/terraconstructs-website/workshops/aws/typescript/advanced-topics/construct-testing/)

    - [Publish your construct](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/)

      - [Create the package](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/create-package/)
      - [Build and pack](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/build-and-pack/)
      - [Use the package](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/use-package/)
      - [Release a new version](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/new-version/)

    - [Debugging constructs](/terraconstructs-website/workshops/aws/typescript/advanced-topics/debugging/)

- [Congrats!](/terraconstructs-website/workshops/aws/conclusion/)

[Workshops](/terraconstructs-website/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-website/workshops/aws/)[TypeScript Workshop](/terraconstructs-website/workshops/aws/typescript/)[Advanced Topics](/terraconstructs-website/workshops/aws/typescript/advanced-topics/)

# Publish your construct

On this page

- [Publish your construct (Extra credit)](#publish-your-construct-extra-credit)

## Publish your construct (Extra credit)

In [Using construct libraries](/terraconstructs-website/workshops/aws/typescript/table-viewer/) you installed somebody else's construct, `@tcons/cdk-dynamo-table-viewer`, with `pnpm add`. In this chapter you do the same for your own `HitCounter`: move it out of the app into a package of its own, `@workshop/hitcounter`, build it, and install it back into the app like any other dependency.

We will not use a registry. `pnpm pack` produces the same `.tgz` file that `pnpm publish` would upload, and pnpm can install that file directly. Everything works offline, on the workshop box or on your own machine.

This chapter assumes you finished [Using construct libraries](/terraconstructs-website/workshops/aws/typescript/table-viewer/), so that `HitCounter` exposes its `table`. If you already ran `cdktn destroy`, the deploy at the end of the chapter creates the stack again.

- [Create the package](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/create-package/)
- [Build and pack](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/build-and-pack/)
- [Use the package](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/use-package/)
- [Release a new version](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/new-version/)

[PreviousIntegration Tests](/terraconstructs-website/workshops/aws/typescript/advanced-topics/construct-testing/integration-tests/)[NextCreate the package](/terraconstructs-website/workshops/aws/typescript/advanced-topics/publishing-constructs/create-package/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/70-advanced-topics/200-publishing-constructs/index.mdx)
