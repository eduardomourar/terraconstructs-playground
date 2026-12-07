Source: https://terraconstructs.dev/workshops/aws/typescript/hit-counter/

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

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

# Writing constructs

On this page

- [See Also](#see-also)

Writing custom CDK constructs allows you to tailor CDKTN to your specific needs, enabling customization, reusability, and modularity.

Writing your own CDK constructs can enable:

- **Customization**: Create constructs that reflect your organization's unique infrastructure patterns, making it easier to manage and maintain your cloud resources.
- **Reusability**: Reuse across multiple projects and environments, reducing the effort required to define and manage infrastructure, increasing consistency across your organization.
- **Modularity**: Break down of complex infrastructure into smaller constructs, allowing you to more easily manage and update individual components without affecting the entire infrastructure.
- **Improved security and compliance**: Create constructs that incorporate your security and compliance best practices, to ensure your infrastructure meets specific requirements and regulations.
- **Faster development**: Accelerate infrastructure development by reusing pre-built components, reducing the time and effort required to define and deploy resources.

The TerraConstructs library is simply a carefully crafted library of CDKTN Constructs for specific Cloud Providers such as AWS. You may leverage these Constructs to build even more powerful and flexible infrastructure for your deployments.

In this chapter, we will define a custom CDK construct called `HitCounter` that takes a Lambda function as a property. This custom construct deploys resources that monitors the number hits on a URL. The resources defined in this custom construct includes an AWS Lambda function and an Amazon DynamoDB table.

![](/workshops/aws/shared/hit-counter.png)

## See Also

- [CDKTN Concepts: Constructs](https://cdktn.io/docs/concepts/constructs)
- [Developing Custom Constructs (CDKTN)](https://cdktn.io/docs/develop-custom-constructs/construct-design)

[PreviousAPI Gateway](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/apigw/)[NextDefine the HitCounter API](/terraconstructs-playground/workshops/aws/typescript/hit-counter/api/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/40-hit-counter/index.mdx)
