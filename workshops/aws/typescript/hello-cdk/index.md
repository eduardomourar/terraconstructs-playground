Source: https://terraconstructs.dev/workshops/aws/typescript/hello-cdk/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)

- [Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

- [TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

  - [New Project](/terraconstructs-playground/workshops/aws/typescript/create-project/)

  - [Hello, CDKTN!](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/)

    - [Cleanup sample](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/cleanup/)
    - [Hello Lambda](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/lambda/)
    - [Optional - Watch](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/cdk-watch/)
    - [API Gateway](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/apigw/)

  - [Writing constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)

  - [Using construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)

  - [Clean up](/terraconstructs-playground/workshops/aws/typescript/cleanups/)

  - [Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

# Hello, CDKTN!

In this chapter, we will finally write some CDKTN code. Instead of the SNS/SQS code that we have in our app now, we'll add a Lambda function with an API Gateway endpoint in front of it.

Users will be able to hit any URL in the endpoint and they'll receive a heartwarming greeting from our function.

![](/workshops/aws/shared/hello-arch.png)

First, let's clean up the sample code.

[PreviousCDKTN deploy](/terraconstructs-playground/workshops/aws/typescript/create-project/deploy/)[NextCleanup sample](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/cleanup/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/30-hello-cdk/index.mdx)
