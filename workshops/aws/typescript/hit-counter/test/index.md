Source: https://terraconstructs.dev/workshops/aws/typescript/hit-counter/test/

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

# Test the hit counter

On this page

- [Issue a few test requests](#issue-a-few-test-requests)
- [Open DynamoDB console](#open-dynamodb-console)
- [Good job!](#good-job)

## Issue a few test requests

Let's issue a few requests and see if our hit counter works. You can also use your web browser to do that:

```
curl https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/
curl https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/
curl https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/hello
curl https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/hello/world
curl https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/prod/hello/world
```

## Open DynamoDB console

1. Go to the [DynamoDB console](https://console.aws.amazon.com/dynamodb/home).

2. Make sure you are in the region where you created the table.

3. Select `Tables` in the navigation pane and select the table that starts with `cdkworkshopHelloHitCounterHits`.

4. Open the table and select "Items".

5. You should see how many hits you got for each path.

   ![](/workshops/aws/typescript/hit-counter/dynamo1.png)

6. Try hitting a new path and refresh the Items view. You should see a new item with a `hits` count of one.

You can inspect the table from the terminal instead:

```
aws dynamodb scan --table-name <table-name>
```

## Good job!

The cool thing about our `HitCounter` is that it's quite useful. It basically allows anyone to "attach" it to any Lambda function that serves as an API Gateway proxy backend and it will log hits to this API.

Since our hit counter is a simple JavaScript class, you could package it into an npm module and publish it to [npmjs.org](http://npmjs.org/), which is the JavaScript package manager. Then, anyone could `pnpm add` it and add it to their CDK apps.

---

In the next chapter we **consume** a construct library published to npm, which enables us to view the contents of our hit counter table from any browser.

[PreviousGranting permissions](/terraconstructs-playground/workshops/aws/typescript/hit-counter/permissions/)[NextUsing construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/40-hit-counter/700-test.mdx)
