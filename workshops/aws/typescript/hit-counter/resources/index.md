Source: https://terraconstructs.dev/workshops/aws/typescript/hit-counter/resources/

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

# Define resources

On this page

- [Add resources to the hit counter construct](#add-resources-to-the-hit-counter-construct)
- [What did we do here?](#what-did-we-do-here)
- [Late-bound values](#late-bound-values)

## Add resources to the hit counter construct

Now, let's define the AWS Lambda function and the DynamoDB table in our `HitCounter` construct. Go back to `lib/hitcounter.ts` and add the following highlighted code:

```
import { Construct } from "constructs";
import {
  Code,
  LambdaFunction,
  IFunction,
  Runtime,
} from "terraconstructs/lib/aws/compute";
import { AttributeType, Table } from "terraconstructs/lib/aws/storage";

export interface HitCounterProps {
  /** the function for which we want to count url hits **/
  downstream: IFunction;
}

export class HitCounter extends Construct {
  /** allows accessing the counter function */
  public readonly handler: LambdaFunction;

  constructor(scope: Construct, id: string, props: HitCounterProps) {
    super(scope, id);

    const table = new Table(this, "Hits", {
      partitionKey: { name: "path", type: AttributeType.STRING },
    });

    this.handler = new LambdaFunction(this, "HitCounterHandler", {
      runtime: Runtime.NODEJS_24_X,
      handler: "hitcounter.handler",
      code: Code.fromAsset("lambda"),
      environment: {
        DOWNSTREAM_FUNCTION_NAME: props.downstream.functionName,
        HITS_TABLE_NAME: table.tableName,
      },
    });
  }
}
```

## What did we do here?

This code is hopefully quite easy to understand:

- We defined a DynamoDB table with `path` as the partition key.
- We defined a Lambda function which is bound to the `lambda/hitcounter.handler` code.
- We **wired** the Lambda's environment variables to the `functionName` and `tableName` of our resources.

## Late-bound values

The `functionName` and `tableName` properties are values that only resolve when we deploy our stack (notice that we haven't configured these physical names when we defined the table/function, only logical IDs). This means that if you print their values during synthesis, you will get a "TOKEN", which is how the CDK represents these late-bound values. You should treat tokens as *opaque strings*. This means you can concatenate them together for example, but don't be tempted to parse them in your code.

[PreviousHit counter handler](/terraconstructs-playground/workshops/aws/typescript/hit-counter/handler/)[NextUse the hit counter](/terraconstructs-playground/workshops/aws/typescript/hit-counter/use/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/40-hit-counter/300-resources.mdx)
