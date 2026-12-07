Source: https://terraconstructs.dev/workshops/aws/prerequisites/terraform/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-website/workshops/aws/)

- [Prerequisites](/terraconstructs-website/workshops/aws/prerequisites/)

  - [AWS CLI](/terraconstructs-website/workshops/aws/prerequisites/awscli/)
  - [AWS Account and User](/terraconstructs-website/workshops/aws/prerequisites/account/)
  - [Node.js](/terraconstructs-website/workshops/aws/prerequisites/nodejs/)
  - [IDE for your programming language](/terraconstructs-website/workshops/aws/prerequisites/ide/)
  - [CDKTN CLI Toolkit](/terraconstructs-website/workshops/aws/prerequisites/toolkit/)
  - [Terraform CLI](/terraconstructs-website/workshops/aws/prerequisites/terraform/)

- [TypeScript Workshop](/terraconstructs-website/workshops/aws/typescript/)

- [Congrats!](/terraconstructs-website/workshops/aws/conclusion/)

[Workshops](/terraconstructs-website/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-website/workshops/aws/)[Prerequisites](/terraconstructs-website/workshops/aws/prerequisites/)

# Terraform CLI

On this page

- [See Also](#see-also)

Next, we'll install the Terraform CLI. Terraform is a command-line utility which allows you to apply the CDKTN generated configurations.

You may use [tenv](https://github.com/tofuutils/tenv?tab=readme-ov-file#installation) to manage multiple versions of `terraform` or [OpenTofu](https://opentofu.org/). Follow the installation instructions for your operating system.

Using `tenv`, download terraform 1.7.3 with the following command.

```
tenv terraform install 1.7.3
```

You can check the terraform version:

```
$ terraform --version
1.7.3
```

When using `tenv`, best practice to set `TERRAFORM_BINARY_NAME` environment variable for CDKTN CLI.

```
export TERRAFORM_BINARY_NAME=$(which terraform)
```

## See Also

- [Installing Terraform User Guide](https://developer.hashicorp.com/terraform/install)

[PreviousCDKTN CLI Toolkit](/terraconstructs-website/workshops/aws/prerequisites/toolkit/)[NextTypeScript Workshop](/terraconstructs-website/workshops/aws/typescript/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/15-prerequisites/550-terraform.mdx)
