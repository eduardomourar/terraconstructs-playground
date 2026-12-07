Source: https://terraconstructs.dev/workshops/aws/prerequisites/toolkit/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-website/workshops/aws/)

- [Prerequisites](/terraconstructs-website/workshops/aws/prerequisites/)

  - [AWS CLI](/terraconstructs-website/workshops/aws/prerequisites/awscli/)
  - [AWS Account and User](/terraconstructs-website/workshops/aws/prerequisites/account/)
  - [Node.js](/terraconstructs-website/workshops/aws/prerequisites/nodejs/)
  - [IDE for your programming language](/terraconstructs-website/workshops/aws/prerequisites/ide/)
  - [CDKTN CLI Toolkit](/terraconstructs-website/workshops/aws/prerequisites/toolkit/)
  - [Terraform CLI](/terraconstructs-website/workshops/aws/prerequisites/terraform/)

- [TypeScript Workshop](/terraconstructs-website/workshops/aws/typescript/)

- [Congrats!](/terraconstructs-website/workshops/aws/conclusion/)

[Workshops](/terraconstructs-website/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-website/workshops/aws/)[Prerequisites](/terraconstructs-website/workshops/aws/prerequisites/)

# CDKTN CLI Toolkit

Next, we'll install the CDKTN CLI Toolkit. The toolkit is a command-line utility which allows you to work with TerraConstructs apps.

Open a terminal session and run the following command:

- Windows: you'll need to run this as an Administrator
- POSIX: on some systems you may need to run this with `sudo`

```
npm install -g cdktn-cli
```

The CLI is installed globally with npm, which ships with Node.js, so this step does not depend on your pnpm setup. The workshop project itself uses pnpm. If you prefer `pnpm add -g cdktn-cli`, run `pnpm setup` once and restart your shell first (see the [pnpm installation guide](https://pnpm.io/installation)).

You can check the toolkit version:

```
$ cdktn --version
0.25.0
```

[PreviousIDE for your programming language](/terraconstructs-website/workshops/aws/prerequisites/ide/)[NextTerraform CLI](/terraconstructs-website/workshops/aws/prerequisites/terraform/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/15-prerequisites/500-toolkit.mdx)
