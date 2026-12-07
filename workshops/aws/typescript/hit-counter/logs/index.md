Source: https://terraconstructs.dev/workshops/aws/typescript/hit-counter/logs/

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

# CloudWatch Logs

On this page

- [Viewing CloudWatch logs for our Lambda function](#viewing-cloudwatch-logs-for-our-lambda-function)
- [Forcing a redeployment](#forcing-a-redeployment)

## Viewing CloudWatch logs for our Lambda function

The first thing to do is to go and look at the logs of our hit counter AWS Lambda function.

There are many tools that help you do that like [SAM CLI](https://github.com/awslabs/aws-sam-cli) and [awslogs](https://github.com/jorgebastida/awslogs). In this workshop, we'll show you how to find your logs through the AWS console.

1. Open the [AWS Lambda console](https://console.aws.amazon.com/lambda/home) (make sure you are connected to the correct region).

2. Click on the **HitCounter** Lambda function (the name should contain the string `cdk-workshop-dev-...HitCounterHandler`): ![](/workshops/aws/typescript/hit-counter/logs1.png)

3. Click on **Monitoring** ![](/workshops/aws/typescript/hit-counter/logs2.png)

4. Click on **View Logs in CloudWatch**. This will open the AWS CloudWatch console. ![](/workshops/aws/typescript/hit-counter/logs3.png)

5. Select the most-recent log group.

6. Look for the most-recent message containing the string "errorMessage". You'll likely see something like this:

   You can also stream the recent log entries from the terminal:

   ```
   aws logs tail /aws/lambda/<hit-counter-function-name> --since 10m --format short
   ```

   ```
   {
        "errorType": "AccessDeniedException",
        "errorMessage": "User: arn:aws:sts::694710432912:assumed-role/cdk-workshop-dev-cdrHandlerServiceRole20250715042121401600000001/cdk-workshop-dev-cderHitCounterHandler is not authorized to perform: dynamodb:UpdateItem on resource: arn:aws:dynamodb:us-east-1:694710432912:table/cdkworkshopHelloHitCounterHitsF0859462 because no identity-based policy allows the dynamodb:UpdateItem action",
        "name": "AccessDeniedException",
        "stack": [
            "AccessDeniedException: User: arn:aws:sts::694710432912:assumed-role/cdk-workshop-dev-cdrHandlerServiceRole20250715042121401600000001/cdk-workshop-dev-cderHitCounterHandler is not authorized to perform: dynamodb:UpdateItem on resource: arn:aws:dynamodb:us-east-1:694710432912:table/cdkworkshopHelloHitCounterHitsF0859462 because no identity-based policy allows the dynamodb:UpdateItem action",
            "    at throwDefaultError (/var/runtime/node_modules/@aws-sdk/node_modules/@smithy/smithy-client/dist-cjs/index.js:867:20)",
            "    at /var/runtime/node_modules/@aws-sdk/node_modules/@smithy/smithy-client/dist-cjs/index.js:876:5",
            "    at de_CommandError (/var/runtime/node_modules/@aws-sdk/client-dynamodb/dist-cjs/index.js:2297:14)",
            "    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)",
            "    at async /var/runtime/node_modules/@aws-sdk/node_modules/@smithy/middleware-serde/dist-cjs/index.js:35:20",
            "    at async /var/runtime/node_modules/@aws-sdk/node_modules/@smithy/core/dist-cjs/index.js:193:18",
            "    at async /var/runtime/node_modules/@aws-sdk/node_modules/@smithy/middleware-retry/dist-cjs/index.js:320:38",
            "    at async /var/runtime/node_modules/@aws-sdk/middleware-logger/dist-cjs/index.js:33:22",
            "    at async exports.handler (/var/task/hitcounter.js:12:3)"
        ]
    }
   ```

---

It seems like our Lambda function can't write to our DynamoDB table. This actually makes sense - we didn't grant it those permissions! Let's go do that now.

If you don't have any log groups, review the stage deployment history and/or force a redeployment, see below.

## Forcing a redeployment

To force a redeployment through terraform we use `apply` with `-replace` flag ([docs](https://developer.hashicorp.com/terraform/cli/commands/plan#replace-address)), but first we need to know the logical address for the deployment.

1. Go to the stack directory

   ```
   cd cdktf.out/stacks/cdk-workshop
   ```

2. Grep the state for the deployment resource

   ```
   terraform state list | grep deployment
   ```

   You should see something like: `aws_api_gateway_deployment.Endpoint_Deployment_318525DA`

3. Force the deployment to be re-created

   ```
   terraform apply -replace aws_api_gateway_deployment.Endpoint_Deployment_318525DA
   ```

Now confirm the deployment history on the prod stage:

1. Open the [AWS Api Gateway console](https://console.aws.amazon.com/apigateway/main/apis) (make sure you are connected to the correct region).

2. Click on the cdkworkshopEndpoint API ![](/workshops/aws/typescript/hit-counter/apigw1.png)

3. Review the Stages deployment history ![](/workshops/aws/typescript/hit-counter/apigw2.png)

   You can also list the deployment history for the API ID shown in the `cdktn deploy` output:

   ```
   aws apigateway get-deployments --rest-api-id <rest-api-id>
   ```

[PreviousUse the hit counter](/terraconstructs-playground/workshops/aws/typescript/hit-counter/use/)[NextGranting permissions](/terraconstructs-playground/workshops/aws/typescript/hit-counter/permissions/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/40-hit-counter/500-logs.mdx)
