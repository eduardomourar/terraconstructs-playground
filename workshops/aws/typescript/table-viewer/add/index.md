Source: https://terraconstructs.dev/workshops/aws/typescript/table-viewer/add/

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

# Add the table viewer to your app

On this page

- [Add a table viewer to your stack](#add-a-table-viewer-to-your-stack)
- [What about the table?](#what-about-the-table)

## Add a table viewer to your stack

Add the following highlighted lines to `main.ts` to add a `TableViewer` construct to your stack:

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
      table: //??????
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

## What about the table?

As you'll notice, `TableViewer` requires that you specify a `table` property.

![](/workshops/aws/typescript/table-viewer/table-viewer-props.png)

What we want is to somehow access the DynamoDB table behind our hit counter. However, the current API of our hit counter doesn't expose the table as a public member.

---

In the next section, we'll expose our table as a property of `HitCounter` so we can access it from our stack.

[PreviousInstalling the library](/terraconstructs-playground/workshops/aws/typescript/table-viewer/install/)[NextExposing our hit counter table](/terraconstructs-playground/workshops/aws/typescript/table-viewer/expose-table/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/50-table-viewer/300-add.mdx)
