Source: https://terraconstructs.dev/workshops/aws/typescript/hit-counter/api/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)

- [Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

- [TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

  - [New Project](/terraconstructs-playground/workshops/aws/typescript/create-project/)

  - [Hello, CDKTN!](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/)

  - [Writing constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)

    - [Define the HitCounter API](/terraconstructs-playground/workshops/aws/typescript/hit-counter/api/)
    - [Hit counter handler](/terraconstructs-playground/workshops/aws/typescript/hit-counter/handler/)
    - [Define resources](/terraconstructs-playground/workshops/aws/typescript/hit-counter/resources/)
    - [Use the hit counter](/terraconstructs-playground/workshops/aws/typescript/hit-counter/use/)
    - [CloudWatch Logs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/logs/)
    - [Granting permissions](/terraconstructs-playground/workshops/aws/typescript/hit-counter/permissions/)
    - [Test the hit counter](/terraconstructs-playground/workshops/aws/typescript/hit-counter/test/)

  - [Using construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)

  - [Clean up](/terraconstructs-playground/workshops/aws/typescript/cleanups/)

  - [Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)[Writing constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)

# Define the HitCounter API

On this page

- [Create a new file for our hit counter construct](#create-a-new-file-for-our-hit-counter-construct)
- [What's going on here?](#whats-going-on-here)

## Create a new file for our hit counter construct

Create a new folder `lib`

```
mkdir lib
```

Create a new file under `lib` called `hitcounter.ts` with the following content:

lib/hitcounter.ts

```
import { Construct } from "constructs";
import { IFunction } from "terraconstructs/lib/aws/compute";

export interface HitCounterProps {
  /** the function for which we want to count url hits **/
  downstream: IFunction;
}

export class HitCounter extends Construct {
  constructor(scope: Construct, id: string, props: HitCounterProps) {
    super(scope, id);

    // TODO
  }
}
```

Save the file. Oops, an error! No worries, we'll be using `props` shortly.

## What's going on here?

- We declared a new construct class called `HitCounter`.
- As usual, constructor arguments are `scope`, `id` and `props`. And as usual, we propagate `scope` and `id` to the `cdk.Construct` base class.
- The `props` argument is of type `HitCounterProps` which includes a single property `downstream` of type `lambda.IFunction`. This is where we are going to "plug in" the Lambda function we created in the previous chapter so it can be hit-counted.

---

Next, we are going to write the handler code of our hit counter.

[PreviousWriting constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)[NextHit counter handler](/terraconstructs-playground/workshops/aws/typescript/hit-counter/handler/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/40-hit-counter/100-api.mdx)
