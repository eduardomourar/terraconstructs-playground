Source: https://terraconstructs.dev/workshops/aws/typescript/hit-counter/use/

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

# Use the hit counter

On this page

- [Add a hit counter to our stack](#add-a-hit-counter-to-our-stack)
- [Deploy](#deploy)
- [Test](#test)

## Add a hit counter to our stack

Okay, our hit counter is ready. Let's use it in our app. Open `main.ts` and add the following highlighted code:

```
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

Notice that we changed our API Gateway handler to `helloWithCounter.handler` instead of `hello`. This basically means that whenever our endpoint is hit, API Gateway will route the request to our hit counter handler, which will log the hit and relay it over to the `hello` function. Then, the responses will be relayed back in the reverse order all the way to the user.

## Deploy

```
cdktn deploy
```

It might take a little while.

And the output:

```
cdk-workshop
  EndpointOutputs = {
    "restApiId": "xxxxxxxxxx",
    "restApiName": "cdkworkshopEndpoint424A4D39",
    "restApiRootResourceId": "yyyyyyyy",
    "url": "https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/"
  }
```

## Test

Okay, ready to give this a go? (you should, again, see the URL of your API in the output of the "deploy" command).

Use `curl` or your web browser to hit your endpoint (we use `-i` to show HTTP response fields and status code):

```
curl -i https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/
```

Oh no... seems like something went wrong:

```
HTTP/2 502 Bad Gateway
...

{"message": "Internal server error"}
```

Let's see how to find out what happened and fix it.

[PreviousDefine resources](/terraconstructs-playground/workshops/aws/typescript/hit-counter/resources/)[NextCloudWatch Logs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/logs/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/40-hit-counter/400-use.mdx)
