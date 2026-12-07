Source: https://terraconstructs.dev/workshops/aws/typescript/create-project/structure/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)

- [Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

- [TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

  - [New Project](/terraconstructs-playground/workshops/aws/typescript/create-project/)

    - [CDKTN init](/terraconstructs-playground/workshops/aws/typescript/create-project/cdktn-init/)
    - [Project structure](/terraconstructs-playground/workshops/aws/typescript/create-project/structure/)
    - [TerraConstructs](/terraconstructs-playground/workshops/aws/typescript/create-project/terraconstructs/)
    - [CDKTN synth](/terraconstructs-playground/workshops/aws/typescript/create-project/synth/)
    - [CDKTN deploy](/terraconstructs-playground/workshops/aws/typescript/create-project/deploy/)

  - [Hello, CDKTN!](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/)

  - [Writing constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)

  - [Using construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)

  - [Clean up](/terraconstructs-playground/workshops/aws/typescript/cleanups/)

  - [Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)[New Project](/terraconstructs-playground/workshops/aws/typescript/create-project/)

# Project structure

On this page

- [Open your IDE](#open-your-ide)
- [Explore your project directory](#explore-your-project-directory)
- [Your app's entry point](#your-apps-entry-point)

## Open your IDE

Now's a good time to open the project in your favorite IDE and explore.

> If you use VSCode, you can just type `code .` within the project directory.

## Explore your project directory

You'll see something like this:

![](/workshops/aws/typescript/create-project/structure.png)

- **`main.ts`** is where your CDKTN application's main stack is defined. This is the file we'll be spending most of our time in. this is also the entrypoint of the CDKTN application.
- `package.json` is your package manifest. It includes information like the name of your app, version, dependencies, and build scripts such as `watch` and `build`. `pnpm-lock.yaml` records the exact dependency versions.
- `node_modules` is maintained by pnpm and includes all your project's installed dependencies.
- `cdktf.json` tells the toolkit how to run your app. In our case it will be `"pnpm exec tsx main.ts"`
- `tsconfig.json` your project's [typescript configuration](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html)
- `.gitignore` tells git which files to include/exclude from source control.

## Your app's entry point

Let's have a quick look at `main.ts`:

```
import { Construct } from "constructs";
import { App, TerraformStack } from "cdktn";

class MyStack extends TerraformStack {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    // define resources here
  }
}

const app = new App();
new MyStack(app, "cdk-workshop");
app.synth();
```

This code defines, loads and instantiates the `MyStack` class. This is where the meat of our application is, the stack is empty for now.

[PreviousCDKTN init](/terraconstructs-playground/workshops/aws/typescript/create-project/cdktn-init/)[NextTerraConstructs](/terraconstructs-playground/workshops/aws/typescript/create-project/terraconstructs/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/20-create-project/300-structure.mdx)
