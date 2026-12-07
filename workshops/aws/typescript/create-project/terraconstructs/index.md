Source: https://terraconstructs.dev/workshops/aws/typescript/create-project/terraconstructs/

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

# TerraConstructs

On this page

- [Install TerraConstructs](#install-terraconstructs)
- [AWS Resources](#aws-resources)

## Install TerraConstructs

Let's convert `MyStack` from extending basic `TerraformStack` to extend a more powerful AWS specific `AwsStack`.

First, install the [terraconstructs.dev](https://terraconstructs.dev) package into the workshop.

```
pnpm add terraconstructs
```

Now, Replace the `TerraformStack` from `cdktn` with TerraConstruct's `AwsStack`.

This requires us to provide additional metadata such as:

- **providerConfig**: AWS configuration such as `region`.
- **gridUUID**: A Unique Identity that is decoupled from environment name or product/component identity.
- **environmentName**: A user friendly description of the environment we are deploying into.

Workshops ran on shared AWS Accounts must use unique `gridUUID` to avoid name conflicts for stack utilities such as s3 bucket.

`gridUUID` must only consist of `[1-9a-z\-]` characters.

```
import { App } from "cdktn";
import { Construct } from "constructs";
import { AwsStack, AwsStackProps } from "terraconstructs/lib/aws";

class MyStack extends AwsStack {
  constructor(scope: Construct, id: string, props: AwsStackProps) {
    super(scope, id, props);

    // define resources here
  }
}

const app = new App();
new MyStack(app, "cdk-workshop", {
  environmentName: "dev",
  gridUUID: "cdk-workshop-dev", // Ideally this is an autogenated UUID instead
  providerConfig: {
    region: "us-east-1",
  },
});
app.synth();
```

## AWS Resources

We are now ready to use following powerful features from the TerraConstructs `aws/notify` module:

- SQS Queue (`new Queue`)
- SNS Topic (`new Topic`)
- Subscribe the queue to receive any messages published to the topic (`topic.addSubscription`)

```
import { App } from "cdktn";
import { Construct } from "constructs";
import { Duration } from "terraconstructs/lib";
import { AwsStack, AwsStackProps } from "terraconstructs/lib/aws";
import { Queue, Topic, subscriptions } from "terraconstructs/lib/aws/notify";

class MyStack extends AwsStack {
  constructor(scope: Construct, id: string, props: AwsStackProps) {
    super(scope, id, props);

    const queue = new Queue(this, "CdkWorkshopQueue", {
      visibilityTimeout: Duration.minutes(5),
    });

    const topic = new Topic(this, "CdkWorkshopTopic");
    topic.addSubscription(new subscriptions.SqsSubscription(queue));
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

[PreviousProject structure](/terraconstructs-playground/workshops/aws/typescript/create-project/structure/)[NextCDKTN synth](/terraconstructs-playground/workshops/aws/typescript/create-project/synth/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/20-create-project/350-terraconstructs.mdx)
