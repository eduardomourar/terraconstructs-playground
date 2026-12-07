Source: https://terraconstructs.dev/workshops/aws/typescript/cleanups/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)

- [Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

- [TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

  - [New Project](/terraconstructs-playground/workshops/aws/typescript/create-project/)
  - [Hello, CDKTN!](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/)
  - [Writing constructs](/terraconstructs-playground/workshops/aws/typescript/hit-counter/)
  - [Using construct libraries](/terraconstructs-playground/workshops/aws/typescript/table-viewer/)
  - [Clean up](/terraconstructs-playground/workshops/aws/typescript/cleanups/)
  - [Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

# Clean up

On this page

- [Clean up your stack](#clean-up-your-stack)

## Clean up your stack

Current version of TerraConstructs does **NOT** retain persistent data such as DynamoDb Tables. Terraform will brutally destroy your data if you are not careful.

Now that we know which resources will be deleted, we can proceed with deleting the stack. You can either delete the stack through the AWS CloudFormation console or use `cdktn destroy`:

```
cdktn destroy
```

You'll be asked:

```
Plan: 0 to add, 0 to change, 44 to destroy.

              Changes to Outputs:
                - EndpointOutputs       = {
                    - restApiId             = "1wtlltjta4"
                    - restApiName           = "cdkworkshopEndpoint424A4D39"
                    - restApiRootResourceId = "2yujx46z9g"
cdk-workshop  - url                   = "https://1wtlltjta4.execute-api.us-east-1.amazonaws.com/prod/"
                  } -> null
                - ViewerEndpointOutputs = {
                    - restApiId             = "xxvnil1249"
                    - restApiName           = "cdkworkshopViewHitCounterViewerEndpoint39EB6BA3"
                    - restApiRootResourceId = "0vk5angn2k"
                    - url                   = "https://xxvnil1249.execute-api.us-east-1.amazonaws.com/prod/"
                  } -> null
```

Select `Approve` and you'll see your stack being destroyed.

[PreviousExtra credit](/terraconstructs-playground/workshops/aws/typescript/table-viewer/extra-credit/)[NextAdvanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/60-cleanups/index.mdx)
