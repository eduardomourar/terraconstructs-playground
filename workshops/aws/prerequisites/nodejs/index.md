Source: https://terraconstructs.dev/workshops/aws/prerequisites/nodejs/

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

# Node.js

On this page

- [Node.js](#nodejs)
- [pnpm](#pnpm)
- [See Also](#see-also)

## Node.js

CDKTN runs on Node.js. We recommend the current Node.js 24 LTS release (v24.22.3 at the time of writing).

- To install Node.js visit the [node.js](https://nodejs.org) website.

  - **Windows**: if you have an old version of Node.js installed on your system, it may be required to run the .msi installation as Administrator.

- If you already have Node.js installed, verify that you have a compatible version:

  ```
  node --version
  ```

  Output should be a 24.x release, for example:

  ```
  v24.22.3
  ```

## pnpm

This workshop uses [pnpm](https://pnpm.io) to manage the project's packages. `cdktn init` with the pnpm template needs pnpm 10.26 or newer.

- Install pnpm with one of the methods in the [pnpm installation guide](https://pnpm.io/installation), for example with npm:

  ```
  npm install -g pnpm@latest
  ```

- Verify that pnpm is on your `PATH`:

  ```
  pnpm --version
  ```

  Output should be 10.26 or newer, for example:

  ```
  11.17.0
  ```

## See Also

- [Node.js downloads](https://nodejs.org/en/download)
- [pnpm installation guide](https://pnpm.io/installation)

[PreviousAWS Account and User](/terraconstructs-website/workshops/aws/prerequisites/account/)[NextIDE for your programming language](/terraconstructs-website/workshops/aws/prerequisites/ide/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/15-prerequisites/300-nodejs.mdx)
