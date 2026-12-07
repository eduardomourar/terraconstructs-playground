Source: https://terraconstructs.dev/workshops/aws/prerequisites/account/

TerraConstructs - AWS Intro Workshop

[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)

- [Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

  - [AWS CLI](/terraconstructs-playground/workshops/aws/prerequisites/awscli/)
  - [AWS Account and User](/terraconstructs-playground/workshops/aws/prerequisites/account/)
  - [Node.js](/terraconstructs-playground/workshops/aws/prerequisites/nodejs/)
  - [IDE for your programming language](/terraconstructs-playground/workshops/aws/prerequisites/ide/)
  - [CDKTN CLI Toolkit](/terraconstructs-playground/workshops/aws/prerequisites/toolkit/)
  - [Terraform CLI](/terraconstructs-playground/workshops/aws/prerequisites/terraform/)

- [TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[Prerequisites](/terraconstructs-playground/workshops/aws/prerequisites/)

# AWS Account and User

On this page

- [AWS Account for Experimentation](#aws-account-for-experimentation)
- [Administrator User](#administrator-user)
- [Configure your credentials](#configure-your-credentials)

## AWS Account for Experimentation

To deploy our app, you'll need access to an AWS account. If you already have an account and your system is configured with credentials of an administrator user, you can [move to the next step](/terraconstructs-playground/workshops/aws/prerequisites/nodejs/).

If you are using an existing account, either personal or a company account, make sure you understand the implications and policy of provisioning resources into this account.

If you don't have an AWS account, you can [create a free account here](https://portal.aws.amazon.com/billing/signup).

## Administrator User

1. Sign in to your AWS account

2. Go to the AWS IAM console and [create a new user](https://console.aws.amazon.com/iam/home?#/users$new).

3. Type a name for your user (e.g. `cdk-workshop`) and choose "Programmatic access".

   ![](/workshops/aws/prerequisites/new-user-1.png)

4. Click **Next: Permissions** to continue to the next step.

5. Click **Attach existing policies directly** and choose **AdministratorAccess**.

   ![](/workshops/aws/prerequisites/new-user-2.png)

6. Click **Next: Review**

7. Click **Next: Tags**

8. Click **Create User**

9. In the next screen, you'll see your **Access key ID** and you will have the option to click **Show** to show the **Secret access key**. Keep this browser window open.

   ![](/workshops/aws/prerequisites/new-user-3.png)

## Configure your credentials

Open a terminal window and use `aws configure` to set up your environment. Type the **access key ID** and **secret key** and choose a default region (you can use `us-east-1`, `eu-west-1`, `us-west-2` for example). Preferably use a region that doesn't have any resources already deployed into it.

```
aws configure
```

And fill in the information from the console:

```
AWS Access Key ID [None]: <type key ID here>
AWS Secret Access Key [None]: <type access key>
Default region name [None]: <choose region (e.g. "us-east-1", "eu-west-1")>
Default output format [None]: <leave blank>
```

[PreviousAWS CLI](/terraconstructs-playground/workshops/aws/prerequisites/awscli/)[NextNode.js](/terraconstructs-playground/workshops/aws/prerequisites/nodejs/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/15-prerequisites/200-account.mdx)
