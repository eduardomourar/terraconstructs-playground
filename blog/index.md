Source: https://terraconstructs.dev/blog/

> Notes on object-oriented infrastructure, the CDK programming model, and TerraConstructs development.

Blog

# Notes from the build

Design notes on modelling infrastructure as typed objects, what we learned porting the AWS CDK to Terraform, and where TerraConstructs is heading.

- [August 5, 202618 min readworkflows, internals](/terraconstructs-website/blog/retiring-the-rag-pipeline/)
  ## [Retiring the RAG pipeline](/terraconstructs-website/blog/retiring-the-rag-pipeline/)
  [TerraTitan converted AWS CDK constructs with a vector database, two blocking human gates and a one-shot generator. Its replacement is four JavaScript files. This article breaks down how we got there.](/terraconstructs-website/blog/retiring-the-rag-pipeline/)

  [Read](/terraconstructs-website/blog/retiring-the-rag-pipeline/)
- [June 18, 20264 min readdesign](/terraconstructs-website/blog/documents-vs-objects/)
  ## [Documents vs objects: the split that actually matters](/terraconstructs-website/blog/documents-vs-objects/)
  [Declarative versus imperative is the wrong axis. HCL and a CDK program both describe desired end state — the difference is whether infrastructure is data to be merged or a typed object with behaviour.](/terraconstructs-website/blog/documents-vs-objects/)

  [Read](/terraconstructs-website/blog/documents-vs-objects/)
- [May 7, 20263 min readiam, internals](/terraconstructs-website/blog/porting-the-iam-grant-sdk/)
  ## [Porting the AWS CDK grant model onto terraform-provider-aws](/terraconstructs-website/blog/porting-the-iam-grant-sdk/)
  [IGrantable, IPrincipal and IGrant are the most load-bearing interfaces in the AWS CDK. Here is what it took to reimplement them on top of ordinary Terraform IAM resources.](/terraconstructs-website/blog/porting-the-iam-grant-sdk/)

  [Read](/terraconstructs-website/blog/porting-the-iam-grant-sdk/)
- [March 24, 20263 min readassets, internals](/terraconstructs-website/blog/asset-pipeline-on-terraform-state/)
  ## [Code.fromAsset() without a bootstrap stack](/terraconstructs-website/blog/asset-pipeline-on-terraform-state/)
  [The AWS CDK asset pipeline depends on a bootstrapped account and a staging bucket. TerraConstructs rebuilds bundling, hashing and publishing on top of ordinary Terraform resources and state.](/terraconstructs-website/blog/asset-pipeline-on-terraform-state/)

  [Read](/terraconstructs-website/blog/asset-pipeline-on-terraform-state/)
- [December 25, 20257 min readmilestones, workshops](/terraconstructs-website/blog/2025-year-in-review/)
  ## [2025 Year In Review](/terraconstructs-website/blog/2025-year-in-review/)
  [As 2025 comes to an end, I pause to summarize the major TerraConstruct milestones of the year.](/terraconstructs-website/blog/2025-year-in-review/)

  [Read](/terraconstructs-website/blog/2025-year-in-review/)
- [July 17, 20251 min readworkshops, design](/terraconstructs-website/blog/seven-years-of-the-aws-cdk/)
  ## [Seven years of the AWS CDK](/terraconstructs-website/blog/seven-years-of-the-aws-cdk/)
  [Written on the seventh anniversary of the AWS CDK announcement: why TerraConstructs reimagines that same high level interface on top of Terraform, and who it is for.](/terraconstructs-website/blog/seven-years-of-the-aws-cdk/)

  [Read](/terraconstructs-website/blog/seven-years-of-the-aws-cdk/)
