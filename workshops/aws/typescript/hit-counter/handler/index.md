Source: https://terraconstructs.dev/workshops/aws/typescript/hit-counter/handler/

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

# Hit counter handler

On this page

- [Hit counter Lambda handler](#hit-counter-lambda-handler)
- [Discovering resources at runtime](#discovering-resources-at-runtime)

## Hit counter Lambda handler

Okay, now let's write the Lambda handler code for our hit counter.

Create the file `lambda/hitcounter.js`:

lambda/hitcounter.js

```
const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const { Lambda, InvokeCommand } = require("@aws-sdk/client-lambda");

exports.handler = async function (event) {
  console.log("request:", JSON.stringify(event, undefined, 2));

  // create AWS SDK clients
  const dynamo = new DynamoDB();
  const lambda = new Lambda();

  // update dynamo entry for "path" with hits++
  await dynamo.updateItem({
    TableName: process.env.HITS_TABLE_NAME,
    Key: { path: { S: event.path } },
    UpdateExpression: "ADD hits :incr",
    ExpressionAttributeValues: { ":incr": { N: "1" } },
  });

  // call downstream function and capture response
  const command = new InvokeCommand({
    FunctionName: process.env.DOWNSTREAM_FUNCTION_NAME,
    Payload: JSON.stringify(event),
  });

  const { Payload } = await lambda.send(command);
  const result = Buffer.from(Payload).toString();

  console.log("downstream response:", JSON.stringify(result, undefined, 2));

  // return response back to upstream caller
  return JSON.parse(result);
};
```

## Discovering resources at runtime

You'll notice that this code relies on two environment variables:

- `HITS_TABLE_NAME` is the name of the DynamoDB table to use for storage.
- `DOWNSTREAM_FUNCTION_NAME` is the name of the downstream AWS Lambda function.

Since the actual name of the table and the downstream function will only be decided when we deploy our app, we need to wire up these values from our construct code. We'll do that in the next section.

[PreviousDefine the HitCounter API](/terraconstructs-playground/workshops/aws/typescript/hit-counter/api/)[NextDefine resources](/terraconstructs-playground/workshops/aws/typescript/hit-counter/resources/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/40-hit-counter/200-handler.mdx)
