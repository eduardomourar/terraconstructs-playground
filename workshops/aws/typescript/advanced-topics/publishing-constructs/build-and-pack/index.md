Source: https://terraconstructs.dev/workshops/aws/typescript/advanced-topics/publishing-constructs/build-and-pack/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)

- [Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

- [TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

  - [New Project](/terraconstructs-playground/workshops/aws/typescript/create-project/)

  - [Hello, CDKTN!](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/)

  - [Writing constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)

  - [Using construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)

  - [Clean up](/terraconstructs-playground/workshops/aws/typescript/cleanups/)

  - [Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

    - [Testing Constructs](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/)

    - [Publish your construct](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/)

      - [Create the package](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/create-package/)
      - [Build and pack](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/build-and-pack/)
      - [Use the package](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/use-package/)
      - [Release a new version](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/new-version/)

    - [Debugging constructs](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/debugging/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)[Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)[Publish your construct](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/)

# Build and pack

On this page

- [Install and build](#install-and-build)
- [Pack](#pack)
- [Look inside](#look-inside)

## Install and build

In the `hitcounter` directory, install the dev dependencies and compile:

```
pnpm install
pnpm build
```

On the workshop box `pnpm install` is served from the box's package store, so it takes about a second. `pnpm build` runs `tsc`, which writes `lib/`:

```
$ ls lib
hitcounter.d.ts  hitcounter.js  index.d.ts  index.js
```

## Pack

`pnpm pack` builds the package file that `pnpm publish` would upload to a registry, and leaves it in the current directory:

```
$ pnpm pack
package: @workshop/hitcounter@0.1.0
Tarball Contents
lambda/hitcounter.js
lib/hitcounter.d.ts
lib/hitcounter.js
lib/index.d.ts
lib/index.js
package.json
Tarball Details
workshop-hitcounter-0.1.0.tgz
```

The file name is the package name without the `@` and with `/` replaced by `-`, followed by the version.

## Look inside

A package is a gzipped tar file. List its contents with `tar`:

```
$ tar tzf workshop-hitcounter-0.1.0.tgz
package/lambda/hitcounter.js
package/lib/hitcounter.js
package/lib/index.js
package/package.json
package/lib/hitcounter.d.ts
package/lib/index.d.ts
```

Check two things before you hand a package to anyone:

- **Everything the construct needs at run time is there.** Here that is `lambda/hitcounter.js`: without it, `Code.fromAsset` fails in the app with a missing-path error. This is what the `files` list in `package.json` is for.
- **Nothing else is.** No `src/`, no `node_modules/`, no `.tgz` files from earlier runs, and nothing private, such as a `.env` file.

[PreviousCreate the package](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/create-package/)[NextUse the package](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/use-package/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/70-advanced-topics/200-publishing-constructs/200-build-and-pack.mdx)
