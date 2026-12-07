Source: https://terraconstructs.dev/workshops/aws/typescript/table-viewer/expose-table/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)

- [Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

- [TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

  - [New Project](/terraconstructs-playground/workshops/aws/typescript/create-project/)

  - [Hello, CDKTN!](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/)

  - [Writing constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)

  - [Using construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)

    - [Learning about the Table Viewer construct](/terraconstructs-playground/workshops/aws/typescript/table-viewer/discovery/)
    - [Installing the library](/terraconstructs-playground/workshops/aws/typescript/table-viewer/install/)
    - [Add the table viewer to your app](/terraconstructs-playground/workshops/aws/typescript/table-viewer/add/)
    - [Exposing our hit counter table](/terraconstructs-playground/workshops/aws/typescript/table-viewer/expose-table/)
    - [Deploying our app](/terraconstructs-playground/workshops/aws/typescript/table-viewer/deploy/)
    - [Extra credit](/terraconstructs-playground/workshops/aws/typescript/table-viewer/extra-credit/)

  - [Clean up](/terraconstructs-playground/workshops/aws/typescript/cleanups/)

  - [Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)[Using construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)

# Exposing our hit counter table

On this page

- [Add a table property to our hit counter](#add-a-table-property-to-our-hit-counter)
- [Now we can access the table from our stack](#now-we-can-access-the-table-from-our-stack)

## Add a table property to our hit counter

Edit `lib/hitcounter.ts` and modify it as such `table` is exposed as a public property.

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

  /** the hit counter table */
  public readonly table: Table;

  constructor(scope: Construct, id: string, props: HitCounterProps) {
    super(scope, id);

    const table = new Table(this, "Hits", {
      partitionKey: { name: "path", type: AttributeType.STRING },
    });
    this.table = table;

    this.handler = new LambdaFunction(this, "HitCounterHandler", {
      runtime: Runtime.NODEJS_24_X,
      handler: "hitcounter.handler",
      code: Code.fromAsset("lambda"),
      environment: {
        DOWNSTREAM_FUNCTION_NAME: props.downstream.functionName,
        HITS_TABLE_NAME: table.tableName,
      },
    });

    // grant the lambda role read/write permissions to our table
    table.grantReadWriteData(this.handler);

    // grant the lambda role invoke permissions to the downstream function
    props.downstream.grantInvoke(this.handler);
  }
}
```

## Now we can access the table from our stack

Go back to `main.ts` and assign the `table` property of the table viewer:

```
import { TableViewer } from "@tcons/cdk-dynamo-table-viewer";
import { App } from "cdktn";
import { Construct } from "constructs";
import { AwsStack, AwsStackProps } from "terraconstructs/lib/aws";
import {
  Code,
  LambdaFunction,
  Runtime,
  LambdaRestApi,
} from "terraconstructs/lib/aws/compute";
import { HitCounter } from "./lib/hitcounter";

class MyStack extends AwsStack {
  constructor(scope: Construct, id: string, props: AwsStackProps) {
    super(scope, id, props);

    // defines an AWS Lambda resource
    const hello = new LambdaFunction(this, "HelloHandler", {
      runtime: Runtime.NODEJS_24_X,
      code: Code.fromAsset("lambda"),
      handler: "hello.handler",
    });

    const helloWithCounter = new HitCounter(this, "HelloHitCounter", {
      downstream: hello,
    });

    // defines an API Gateway REST API resource backed by our "hello" function.
    new LambdaRestApi(this, "Endpoint", {
      cloudWatchRole: false,
      handler: helloWithCounter.handler,
      registerOutputs: true,
    });

    new TableViewer(this, "ViewHitCounter", {
      title: "Hello Hits",
      table: helloWithCounter.table,
    });
  }
}

const app = new App();
new MyStack(app, "cdk-workshop", {
  environmentName: "dev",
  gridUUID: "cdk-workshop-dev",
  providerConfig: {
    region: "us-east-1",
  },
});
app.synth();
```

We're finished making code changes, so once you save this file, you can close the `pnpm run watch` command with `Ctrl-C`.

[PreviousAdd the table viewer to your app](/terraconstructs-playground/workshops/aws/typescript/table-viewer/add/)[NextDeploying our app](/terraconstructs-playground/workshops/aws/typescript/table-viewer/deploy/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/50-table-viewer/400-expose-table.mdx)
