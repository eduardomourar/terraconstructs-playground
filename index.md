Source: https://terraconstructs.dev/

> An Apache-2.0 L2 construct library for Terraform and OpenTofu. The AWS CDK asset pipeline, IAM grant SDK and Step Functions ASL, built on CDK Terrain.

Apache-2.0[built on CDK Terrain (cdktn)](https://cdktn.io)Terraform + OpenTofu

Infrastructure as config\
is not the same as code.
========================

HCL, CloudFormation and Kubernetes YAML are configuration: documents you merge, look up and template. TerraConstructs is an L2 construct library that brings the AWS CDK programming model to Terraform and OpenTofu — the asset pipeline, IAM grant SDK and Step Functions ASL, on the providers and state you already run.

[cdktnBuilt on CDK Terrain, the community-led fork of the Terraform CDK. If you run a CDKTF platform today, cdktn is the maintained way forward — and TerraConstructs is the L2 library that runs on it.](https://cdktn.io)

[Take the guided tour](/terraconstructs-playground/#guided-tour)[terraconstructs/base](https://github.com/terraconstructs/base)[AWS workshop](/terraconstructs-playground/workshops/aws/)

The actual distinction

## It was never declarative versus imperative.

HCL and a CDK program are both declarative. Both describe a desired end state; both hand that description to an engine that figures out how to get there. A `for` loop that builds a list of subnets is no less declarative than a `for_each` that does the same thing.

The real split is how infrastructure is modelled: as a document to be merged, looked up and templated — or as typed objects with behaviour.

> A Terraform module's interface is exactly its variables and outputs — it's a document, not a type. Two resources can't hand each other permission to talk; something has to sit outside both and wire up the rule.
>
> In an object-oriented model, that wiring *is* the object graph. A construct that implements a capability interface — TerraConstructs’ port of AWS CDK’s `IConnectable`, `IGrantable` and `IPrincipal` — can be handed to any other construct's connection or grant method, regardless of what either one actually is underneath.
>
> That's polymorphism, and a document has no place to put it.

declarative vs. imperative→document-oriented vs. object-oriented

Aspect

Document

Object

- The unit

  A module — a directory of files.

  A construct — a class you can instantiate.

- Its interface

  Exactly its variables and outputs. A shape, checked late.

  A TypeScript type. Checked before you ever run a plan.

- Composition

  Nest a module, then re-declare every variable you want to pass through.

  Pass the object. It carries its own behaviour with it.

- Reuse

  Copy the block, change the strings. Or a for\_each and a lookup map.

  Subclass it, or wrap it in a construct that means something to your team.

- Cross-cutting concerns

  Something outside both resources must know about both and wire the rule.

  One asks the other for a grant. Neither needs to know what the other is.

- Where logic lives

  In the templating layer: locals, ternaries, try(), merge(), jsonencode().

  In methods, on the object that owns the invariant.

Guided tour

## From CDK to HCL.

The HCL on the right is real synthesized output of the TypeScript on the left. Step through it and watch which lines each construct is responsible for.

Lambda + API Gateway

Asset pipeline, and the IAM wiring the framework derives for you.

Input · TypeScriptobjects

src/main.ts26 lines

```
import { Construct } from "constructs";
import { AwsStack, AwsStackProps } from "terraconstructs/lib/aws";
import {
  Code,
  LambdaFunction,
  Runtime,
  LambdaRestApi,
} from "terraconstructs/lib/aws/compute";


export class CdkWorkshopStack extends AwsStack {
  constructor(scope: Construct, id: string, props: AwsStackProps) {
    super(scope, id, props);


    const hello = new LambdaFunction(this, "HelloHandler", {
      runtime: Runtime.NODEJS_22_X,
      code: Code.fromAsset("lambda"),
      handler: "hello.handler",
    });


    new LambdaRestApi(this, "Endpoint", {
      handler: hello,
      registerOutputs: true,
      cloudWatchRole: false,
    });
  }
}
```

Output · HCL230 lines synthesized

cdktn.out/stacks/workshop/cdk.tf.hcl230 lines

```
terraform {
  required_providers {
    aws = {
      version = "5.100.0"
      source  = "aws"
    }
  }
}


provider "aws" {
  region = "us-east-1"
}


data "aws_caller_identity" "CallerIdentity" {
  provider = "aws"
}
data "aws_partition" "Partitition" {
  provider = "aws"
}
data "aws_iam_policy_document" "HelloHandler_ServiceRole_AssumeRolePolicy_7561E865" {
  statement {
    actions = [
      "sts:AssumeRole",
    ]
    effect = "Allow"
    principals = [
      {
        identifiers = [
          "${data.aws_service_principal.aws_svcp_default_region_lambda.name}",
        ]
        type = "Service"
      },
    ]
  }
}
resource "aws_iam_role" "HelloHandler_ServiceRole_11EF7C63" {
  assume_role_policy = data.aws_iam_policy_document.HelloHandler_ServiceRole_AssumeRolePolicy_7561E865.json
  managed_policy_arns = [
    "arn:${data.aws_partition.Partitition.partition}:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
  ]
  name_prefix = "demo-uuid-HelloHandlerServiceRole"
  tags = {
    "grid:EnvironmentName" = "demo"
    "grid:UUID"            = "demo-uuid"
    Name                   = "demo-HelloHandler"
  }
}
data "aws_iam_policy_document" "HelloHandler_ServiceRole_DefaultPolicy_8633F352" {
  statement {
    actions = [
      "xray:PutTraceSegments",
      "xray:PutTelemetryRecords",
    ]
    effect = "Allow"
    resources = [
      "*",
    ]
  }
}
resource "aws_iam_role_policy" "HelloHandler_ServiceRole_DefaultPolicy_ResourceRoles0_5982DDFD" {
  name   = "HelloHandlerServiceRoleDefaultPolicyB2AAA7FD"
  policy = data.aws_iam_policy_document.HelloHandler_ServiceRole_DefaultPolicy_8633F352.json
  role   = aws_iam_role.HelloHandler_ServiceRole_11EF7C63.name
}
resource "aws_cloudwatch_log_group" "HelloHandler_LogGroup_49850324" {
  name              = "/aws/lambda/demo-uuid-HelloHandler"
  retention_in_days = 7
  tags = {
    "grid:EnvironmentName" = "demo"
    "grid:UUID"            = "demo-uuid"
    Name                   = "demo-HelloHandler"
  }
}
resource "aws_lambda_function" "HelloHandler_2E4FBA4D" {
  architectures = [
    "x86_64"
  ]
  function_name = "demo-uuid-HelloHandler"
  handler       = "hello.handler"
  memory_size   = 128
  role          = aws_iam_role.HelloHandler_ServiceRole_11EF7C63.arn
  runtime       = "nodejs22.x"
  s3_bucket     = aws_s3_bucket.AssetBucket.bucket
  s3_key        = aws_s3_object.FileAsset_S3.key
  tags = {
    "grid:EnvironmentName" = "demo"
    "grid:UUID"            = "demo-uuid"
    Name                   = "demo-HelloHandler"
  }
  timeout = 3
  environment {
    variables = {


    }
  }
  tracing_config {
    mode = "Active"
  }
  depends_on = [
    "aws_cloudwatch_log_group.HelloHandler_LogGroup_49850324",
    "data.aws_iam_policy_document.HelloHandler_ServiceRole_AssumeRolePolicy_7561E865",
    "aws_iam_role.HelloHandler_ServiceRole_11EF7C63",
    "data.aws_iam_policy_document.HelloHandler_ServiceRole_DefaultPolicy_8633F352",
    "data.aws_iam_policy_document.HelloHandler_ServiceRole_AssumeRolePolicy_7561E865",
    "aws_iam_role.HelloHandler_ServiceRole_11EF7C63",
    "data.aws_iam_policy_document.HelloHandler_ServiceRole_DefaultPolicy_8633F352",
  ]
}
resource "aws_s3_bucket" "AssetBucket" {
  bucket = "demo-uuid-${data.aws_caller_identity.CallerIdentity.account_id}-us-east-1"
}
resource "aws_s3_object" "FileAsset_S3" {
  bucket      = aws_s3_bucket.AssetBucket.bucket
  key         = "ac628f13c88c233682e5ac4270a6063b0f3ef8dc2a12061e9d762bad947a292e.zip"
  source      = "assets/FileAsset/ac628f13c88c233682e5ac4270a6063b0f3ef8dc2a12061e9d762bad947a292e/archive.zip"
  source_hash = "ac628f13c88c233682e5ac4270a6063b0f3ef8dc2a12061e9d762bad947a292e"
}
resource "aws_api_gateway_rest_api" "Endpoint_EEF1FD8F" {
  name = "Endpoint"
  policy = {
    isBlock          = false
    type             = "simple"
    storageClassType = "string"
  }
  tags = {
    "grid:EnvironmentName" = "demo"
    "grid:UUID"            = "demo-uuid"
    Name                   = "demo-Endpoint"
  }
}
resource "aws_api_gateway_deployment" "Endpoint_Deployment_318525DA" {
  description = "Automatically created by the RestApi construct"
  rest_api_id = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id
  depends_on = [
    "aws_api_gateway_resource.Endpoint_proxy_39E2174E",
    "aws_api_gateway_method.Endpoint_ANY_485C938B",
    "aws_api_gateway_method.Endpoint_proxy_ANY_C09721C5",
    "aws_api_gateway_resource.Endpoint_proxy_39E2174E",
    "aws_api_gateway_method.Endpoint_ANY_485C938B",
    "aws_api_gateway_method.Endpoint_proxy_ANY_C09721C5",
    "aws_api_gateway_integration.Endpoint_proxy_ANY_Integration_3EA10C81",
    "aws_api_gateway_integration.Endpoint_ANY_Integration_21F74837",
  ]
  lifecycle {
    create_before_destroy = true
  }
  triggers = {
    redeployment = "21b9f7b3fb6c94640a9065f699fde4c6"
  }
}
resource "aws_api_gateway_stage" "Endpoint_DeploymentStageprod_B78BEEA0" {
  deployment_id = aws_api_gateway_deployment.Endpoint_Deployment_318525DA.id
  rest_api_id   = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id
  stage_name    = "prod"
  tags = {
    "grid:EnvironmentName" = "demo"
    "grid:UUID"            = "demo-uuid"
    Name                   = "demo-Endpoint"
  }
}
resource "aws_api_gateway_resource" "Endpoint_proxy_39E2174E" {
  parent_id   = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.root_resource_id
  path_part   = "{proxy+}"
  rest_api_id = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id
}
resource "aws_lambda_permission" "Endpoint_proxy_ANY_ApiPermissionEndpointANYproxy_5077F498" {
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.HelloHandler_2E4FBA4D.arn
  principal     = "apigateway.amazonaws.com"
  source_arn    = "arn:${data.aws_partition.Partitition.partition}:execute-api:us-east-1:${data.aws_caller_identity.CallerIdentity.account_id}:${aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id}/${aws_api_gateway_stage.Endpoint_DeploymentStageprod_B78BEEA0.stage_name}/*/*"
}
resource "aws_lambda_permission" "Endpoint_proxy_ANY_ApiPermissionTestEndpointANYproxy_53B9BBE7" {
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.HelloHandler_2E4FBA4D.arn
  principal     = "apigateway.amazonaws.com"
  source_arn    = "arn:${data.aws_partition.Partitition.partition}:execute-api:us-east-1:${data.aws_caller_identity.CallerIdentity.account_id}:${aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id}/test-invoke-stage/*/*"
}
resource "aws_api_gateway_method" "Endpoint_proxy_ANY_C09721C5" {
  authorization = "NONE"
  http_method   = "ANY"
  resource_id   = aws_api_gateway_resource.Endpoint_proxy_39E2174E.id
  rest_api_id   = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id
}
resource "aws_api_gateway_integration" "Endpoint_proxy_ANY_Integration_3EA10C81" {
  http_method             = aws_api_gateway_method.Endpoint_proxy_ANY_C09721C5.http_method
  integration_http_method = "POST"
  resource_id             = aws_api_gateway_resource.Endpoint_proxy_39E2174E.id
  rest_api_id             = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id
  type                    = "AWS_PROXY"
  uri                     = "arn:${data.aws_partition.Partitition.partition}:apigateway:us-east-1:lambda:path/2015-03-31/functions/${aws_lambda_function.HelloHandler_2E4FBA4D.arn}/invocations"
}
resource "aws_lambda_permission" "Endpoint_ANY_ApiPermissionEndpointANY_0F391E45" {
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.HelloHandler_2E4FBA4D.arn
  principal     = "apigateway.amazonaws.com"
  source_arn    = "arn:${data.aws_partition.Partitition.partition}:execute-api:us-east-1:${data.aws_caller_identity.CallerIdentity.account_id}:${aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id}/${aws_api_gateway_stage.Endpoint_DeploymentStageprod_B78BEEA0.stage_name}/*/"
}
resource "aws_lambda_permission" "Endpoint_ANY_ApiPermissionTestEndpointANY_A9F55FBA" {
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.HelloHandler_2E4FBA4D.arn
  principal     = "apigateway.amazonaws.com"
  source_arn    = "arn:${data.aws_partition.Partitition.partition}:execute-api:us-east-1:${data.aws_caller_identity.CallerIdentity.account_id}:${aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id}/test-invoke-stage/*/"
}
resource "aws_api_gateway_method" "Endpoint_ANY_485C938B" {
  authorization = "NONE"
  http_method   = "ANY"
  resource_id   = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.root_resource_id
  rest_api_id   = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id
}
resource "aws_api_gateway_integration" "Endpoint_ANY_Integration_21F74837" {
  http_method             = aws_api_gateway_method.Endpoint_ANY_485C938B.http_method
  integration_http_method = "POST"
  resource_id             = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.root_resource_id
  rest_api_id             = aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id
  type                    = "AWS_PROXY"
  uri                     = "arn:${data.aws_partition.Partitition.partition}:apigateway:us-east-1:lambda:path/2015-03-31/functions/${aws_lambda_function.HelloHandler_2E4FBA4D.arn}/invocations"
}


output "EndpointOutputs" {
  value = {
    restApiId             = "${aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id}"
    restApiName           = "Endpoint"
    restApiRootResourceId = "${aws_api_gateway_rest_api.Endpoint_EEF1FD8F.root_resource_id}"
    url                   = "https://${aws_api_gateway_rest_api.Endpoint_EEF1FD8F.id}.execute-api.us-east-1.${data.aws_partition.Partitition.dns_suffix}/${aws_api_gateway_stage.Endpoint_DeploymentStageprod_B78BEEA0.stage_name}/"
  }
  description = "Outputs for demo-Endpoint"
}
data "aws_service_principal" "aws_svcp_default_region_lambda" {
  service_name = "lambda"
}
```

Both files above are real: 26 lines of TypeScript on the left, the 230 lines of HCL `cdktn synth` produced from them on the right. Highlighted regions are clickable, or step through them in order.

Objects carry the behaviour

## One call site. Whatever it takes underneath.

`table.grantReadWriteData(target)`

the method accepts an `IGrantable` and asks it for a principal. What it takes to produce that principal is entirely the implementation’s business — sometimes one role, sometimes three chained resources, sometimes nothing at all.

src/main.ts

```
// whatever you construct here…
const target = new LambdaFunction(this, "Worker", { /* … */ })

// …this line never changes
table.grantReadWriteData(target)
```

synthesizes to2 addresses

cdk.tf.hcl

1. 01

   aws\_iam\_role.Worker\_ServiceRolecreated lazily

   execution role, materialized on first use — this is the identifier that crosses the interface

2. 02

   aws\_iam\_role\_policy.Worker\_ServiceRole\_Defaultwired up

   the statement this grant contributed

Note how little the call site knows. It never named a role, a profile, a security group or a rule — and for `ArnPrincipal` there was no resource to name at all. In a document model each of these is a separate wiring problem, solved outside both parties. Here it is one method, resolved by the graph.

What works today

## Not a thin wrapper. The parts of CDK that were hard to build.

Anyone can generate HCL from a template. These are the subsystems that make a construct program more than a template — each one ported from the AWS CDK and in use.

Ported in full

### The AWS CDK asset pipeline

Code.fromAsset() and DockerImageAsset work the way you remember them — except the bundling, hashing, upload and lifecycle are handled by Terraform providers and Terraform state. Bundle a TypeScript Lambda handler and ship it via S3, or build and publish a container to ECR, without writing any of the glue.

`code: Code.fromAsset("lambda")`

Ported in full

### The IAM grant SDK

IPrincipal, IGrantable and IGrant, implemented on top of terraform-provider-aws IAM resources. Cross-service policy is generated from the object graph: a queue can grant a function permission to consume it, and neither construct needs to know the other’s type.

`table.grantReadWriteData(handler)`

Ported in full

### Step Functions ASL

Compose state machine fragments as objects instead of hand-editing a large JSON DSL. Because fragments are IGrantable-aware, the IAM actions each task needs bubble up and aggregate onto the state machine role automatically.

`definition: submit.next(waitFor).next(publish)`

[Roadmap](https://github.com/terraconstructs)

### [Beyond AWS](https://github.com/terraconstructs)

[The construct model is provider-agnostic; the current library covers the ported AWS CDK surface. L2 constructs for GCP and Azure are the next milestone — and the contribution path is open.](https://github.com/terraconstructs)

[`// terraconstructs/lib/gcp — in progress`](https://github.com/terraconstructs)

The stack underneath

## No new engine. No new state format. No new vendor.

The output is plain `terraform-provider-aws` — the same resource types your modules already declare. Nobody has to sign a new contract, stand up a new control plane, or learn to lint and operate CloudFormation.

Your platform team keeps the engine, the state, the providers and the entire toolchain they have been running for years. TerraConstructs sits above all of it and hands them HCL.

1. [01](https://github.com/terraconstructs/base)
   ### [TerraConstructs](https://github.com/terraconstructs/base)
   [Apache-2.0](https://github.com/terraconstructs/base)

   [L2 construct library — asset pipeline, IAM SDK, ASL, service constructs.](https://github.com/terraconstructs/base)
2. [02](https://cdktn.io)
   ### [CDK Terrain (cdktn)](https://cdktn.io)
   [MPL-2.0](https://cdktn.io)

   [The community-led fork of the Terraform CDK (CDKTF), and where TerraConstructs gets synthesis, provider bindings and the CLI. Targets both Terraform and OpenTofu.](https://cdktn.io)
3. [03](https://registry.terraform.io/providers/hashicorp/aws/latest)
   ### [terraform-provider-aws](https://registry.terraform.io/providers/hashicorp/aws/latest)
   [MPL-2.0](https://registry.terraform.io/providers/hashicorp/aws/latest)

   [Plain provider resources. Not a wrapper, not a shim — the same resource types your modules already declare.](https://registry.terraform.io/providers/hashicorp/aws/latest)
4. [04](https://opentofu.org)
   ### [Terraform / OpenTofu](https://opentofu.org)
   [BUSL / MPL-2.0](https://opentofu.org)

   [The engine, the providers and the state you already operate.](https://opentofu.org)

### Already running CDKTF?

CDK Terrain picks up where the Terraform CDK left off, as a community-led fork. It is the maintained home for existing CDKTF platforms, and the layer TerraConstructs is built on: move your stacks to `cdktn` and the L2 constructs become available to the same programs.

[Migrating from CDKTF to cdktn](https://cdktn.io/docs/release/upgrade-guide-v0-22)

### Your existing gates just work

Linters and SAST

- tflint
- Checkov
- OPA / Conftest
- Terrascan
- Trivy
- Sentinel

They read HCL and provider resources, which is exactly what synthesis emits. Every OPA bundle your security team has accumulated keeps evaluating the same resource addresses.

Automation and collaboration

- Atlantis
- Terraform Cloud
- env0
- Scalr
- Spacelift
- Terrateam
- Digger

None of them need to know TerraConstructs exists. They see plain Terraform — or OpenTofu — and plan and apply it the way they always have.

### And one thing you could not do before

Policy-as-code runs *after* the document exists: you emit HCL, then a scanner tells you it was wrong. Because there is now an object graph, platform teams get a hook that runs *before* synthesis.

```
// visit every node, before any HCL is written
Aspects.of(app).add(
  new EncryptionAtRest(),
  new RequireTagsAspect(taxonomy),
)
```

An Aspect visits every construct and can *mutate* it — turning on encryption, attaching a tag taxonomy, forcing a log retention floor. You stop failing builds for drift from a standard and start applying the standard.

Hardening becomes a library your teams inherit, not a wiki page they are audited against. And your scanners still run afterwards, unchanged, as the backstop.

Agent loop · running side by side

## The cheapest tokens are the ones you never spend.

Same task — least-privilege IAM for a deploy role. Left: the agent discovers each missing action by failing a real end-to-end apply. Right: it picks an intent and the library owns the transcription.

turn 1 of 6

raw provider resources0k tokens · 0 deploys



L2 constructs + grant methods0k tokens · 0 deploys

### Intent, not resources

`grantReadWrite` is a decision. Thirty-one policy actions across four services is a transcription.

### Deterministic

Same program, same HCL — so an agent’s output is reviewable as a diff, and the constructs it calls are already covered by end-to-end tests.

Benchmark report — coming soon

Open source, all the way down

## There is no paid tier. There is a community.

TerraConstructs is Apache-2.0 with no commercial offering and no enterprise edition. If it is useful to you, the way to repay it is to ask good questions in public and send patches.

### [Get help on cdk.dev](https://cdk.dev)

[The CDK community Slack is where questions get answered — including the TerraConstructs channels. There is no support contract to buy, because there is nothing to sell.](https://cdk.dev)

[Join cdk.dev](https://cdk.dev)

### [Work through the AWS workshop](/terraconstructs-playground/workshops/aws/)

[A guided, hands-on build: Lambda, API Gateway, assets and IAM, deployed with Terraform or OpenTofu from a construct program.](/terraconstructs-playground/workshops/aws/)

[Open the workshop](/terraconstructs-playground/workshops/aws/)

### [Contribute a construct](https://github.com/terraconstructs/base)

[The AWS surface is ported; GCP and Azure L2s are next. Good first issues, an open roadmap, and Apache-2.0 all the way down.](https://github.com/terraconstructs/base)

[terraconstructs/base](https://github.com/terraconstructs/base)
