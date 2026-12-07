Source: https://terraconstructs.dev/blog/

> Notes on object-oriented infrastructure, the CDK programming model, and TerraConstructs development.

Blog

# Notes from the build

Design notes on modelling infrastructure as typed objects, what we learned porting the AWS CDK to Terraform, and where TerraConstructs is heading.

- [August 5, 202618 min readworkflows, internals](/terraconstructs-playground/blog/retiring-the-rag-pipeline/)
  ## [Retiring the RAG pipeline](/terraconstructs-playground/blog/retiring-the-rag-pipeline/)
  [TerraTitan converted AWS CDK constructs with a vector database, two blocking human gates and a one-shot generator. Its replacement is four JavaScript files. This article breaks down how we got there.](/terraconstructs-playground/blog/retiring-the-rag-pipeline/)

  [Read](/terraconstructs-playground/blog/retiring-the-rag-pipeline/)
- [June 18, 20264 min readdesign](/terraconstructs-playground/blog/documents-vs-objects/)
  ## [Documents vs objects: the split that actually matters](/terraconstructs-playground/blog/documents-vs-objects/)
  [Declarative versus imperative is the wrong axis. HCL and a CDK program both describe desired end state — the difference is whether infrastructure is data to be merged or a typed object with behaviour.](/terraconstructs-playground/blog/documents-vs-objects/)

  [Read](/terraconstructs-playground/blog/documents-vs-objects/)
- [May 7, 20263 min readiam, internals](/terraconstructs-playground/blog/porting-the-iam-grant-sdk/)
  ## [Porting the AWS CDK grant model onto terraform-provider-aws](/terraconstructs-playground/blog/porting-the-iam-grant-sdk/)
  [IGrantable, IPrincipal and IGrant are the most load-bearing interfaces in the AWS CDK. Here is what it took to reimplement them on top of ordinary Terraform IAM resources.](/terraconstructs-playground/blog/porting-the-iam-grant-sdk/)

  [Read](/terraconstructs-playground/blog/porting-the-iam-grant-sdk/)
- [March 24, 20263 min readassets, internals](/terraconstructs-playground/blog/asset-pipeline-on-terraform-state/)
  ## [Code.fromAsset() without a bootstrap stack](/terraconstructs-playground/blog/asset-pipeline-on-terraform-state/)
  [The AWS CDK asset pipeline depends on a bootstrapped account and a staging bucket. TerraConstructs rebuilds bundling, hashing and publishing on top of ordinary Terraform resources and state.](/terraconstructs-playground/blog/asset-pipeline-on-terraform-state/)

  [Read](/terraconstructs-playground/blog/asset-pipeline-on-terraform-state/)
- [December 25, 20257 min readmilestones, workshops](/terraconstructs-playground/blog/2025-year-in-review/)
  ## [2025 Year In Review](/terraconstructs-playground/blog/2025-year-in-review/)
  [As 2025 comes to an end, I pause to summarize the major TerraConstruct milestones of the year.](/terraconstructs-playground/blog/2025-year-in-review/)

  [Read](/terraconstructs-playground/blog/2025-year-in-review/)
- [July 17, 20251 min readworkshops, design](/terraconstructs-playground/blog/seven-years-of-the-aws-cdk/)
  ## [Seven years of the AWS CDK](/terraconstructs-playground/blog/seven-years-of-the-aws-cdk/)
  [Written on the seventh anniversary of the AWS CDK announcement: why TerraConstructs reimagines that same high level interface on top of Terraform, and who it is for.](/terraconstructs-playground/blog/seven-years-of-the-aws-cdk/)

  [Read](/terraconstructs-playground/blog/seven-years-of-the-aws-cdk/)
