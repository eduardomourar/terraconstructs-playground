// ../../../../aws-emulator/core/embedded-console/web/external-dispatch-bridge.js
var AUTHORITY_BY_SERVICE = {
  secretsmanager: "secretsmanager.local.invalid",
  kms: "kms.local.invalid",
  sts: "sts.local.invalid",
  iam: "iam.local.invalid",
  monitoring: "cloudwatch.local.invalid",
  codebuild: "codebuild.local.invalid",
  "cognito-idp": "cognitoidentityprovider.local.invalid",
  kinesis: "kinesis.local.invalid",
  "payment-cryptography": "paymentcryptography.local.invalid",
  sqs: "sqs.local.invalid",
  xray: "xray.local.invalid",
  ecr: "ecr.local.invalid",
  sns: "sns.local.invalid",
  acm: "acm.local.invalid",
  route53: "route53.local.invalid",
  cloudfront: "cloudfront.local.invalid",
  s3: "s3.local.invalid",
  logs: "cloudwatchlogs.local.invalid",
  es: "opensearch.local.invalid",
  eks: "eks.local.invalid",
  elasticloadbalancing: "elasticloadbalancingv2.local.invalid",
  dynamodb: "dynamodb.local.invalid",
  apigateway: "apigateway.local.invalid",
  ec2: "ec2.local.invalid",
  lambda: "lambda.local.invalid",
  states: "sfn.local.invalid",
  events: "eventbridge.local.invalid",
  "application-autoscaling": "applicationautoscaling.local.invalid",
  cloudformation: "cloudformation.local.invalid",
  ssm: "ssm.local.invalid",
  ecs: "ecs.local.invalid",
  scheduler: "scheduler.local.invalid",
  appconfig: "appconfig.local.invalid",
  athena: "athena.local.invalid",
  sagemaker: "sagemaker.local.invalid",
  dsql: "dsql.local.invalid",
  rds: "rds.local.invalid",
  elasticache: "elasticache.local.invalid"
};
var LOCAL_INVALID_AUTHORITY_BY_LOOPBACK_PORT = {
  9401: AUTHORITY_BY_SERVICE.secretsmanager,
  9402: AUTHORITY_BY_SERVICE.kms,
  9403: AUTHORITY_BY_SERVICE.sts,
  9404: AUTHORITY_BY_SERVICE.iam,
  9405: AUTHORITY_BY_SERVICE.monitoring,
  9406: AUTHORITY_BY_SERVICE.codebuild,
  9407: AUTHORITY_BY_SERVICE["cognito-idp"],
  9408: AUTHORITY_BY_SERVICE.dsql,
  9409: AUTHORITY_BY_SERVICE["payment-cryptography"],
  9410: AUTHORITY_BY_SERVICE.ecr,
  9411: AUTHORITY_BY_SERVICE.sqs,
  9412: AUTHORITY_BY_SERVICE.xray,
  9413: AUTHORITY_BY_SERVICE.kinesis,
  9414: AUTHORITY_BY_SERVICE.sns,
  9415: AUTHORITY_BY_SERVICE.acm,
  9416: AUTHORITY_BY_SERVICE.route53,
  9417: AUTHORITY_BY_SERVICE.cloudfront,
  9418: AUTHORITY_BY_SERVICE.s3,
  9419: AUTHORITY_BY_SERVICE.ses,
  9420: AUTHORITY_BY_SERVICE.logs,
  9421: AUTHORITY_BY_SERVICE.es,
  9422: AUTHORITY_BY_SERVICE.eks,
  9423: AUTHORITY_BY_SERVICE.elasticloadbalancing,
  9424: AUTHORITY_BY_SERVICE.dynamodb,
  9425: AUTHORITY_BY_SERVICE.apigateway,
  9426: AUTHORITY_BY_SERVICE.ec2,
  9427: AUTHORITY_BY_SERVICE.lambda,
  9428: AUTHORITY_BY_SERVICE.states,
  9429: AUTHORITY_BY_SERVICE.events,
  9430: AUTHORITY_BY_SERVICE["application-autoscaling"],
  9431: AUTHORITY_BY_SERVICE.cloudformation,
  9432: AUTHORITY_BY_SERVICE.ssm,
  9433: AUTHORITY_BY_SERVICE.ecs,
  9434: AUTHORITY_BY_SERVICE.scheduler,
  9435: AUTHORITY_BY_SERVICE.appconfig,
  9436: AUTHORITY_BY_SERVICE.athena,
  9437: AUTHORITY_BY_SERVICE.sagemaker,
  9438: AUTHORITY_BY_SERVICE.rds,
  9439: AUTHORITY_BY_SERVICE.elasticache
};
var AUTHORITY_MODULES = {
  "secretsmanager.local.invalid": () => import("./aws_emulator_embedded_secretsmanager-LHVUXEL5.js"),
  "kms.local.invalid": () => import("./aws_emulator_embedded_kms-4SCXLZKR.js"),
  "sts.local.invalid": () => import("./aws_emulator_embedded_sts-RXMSFJIF.js"),
  "iam.local.invalid": () => import("./aws_emulator_embedded_iam-UMA2EQRH.js"),
  "cloudwatch.local.invalid": () => import("./aws_emulator_embedded_cloudwatch-LJX7U7L2.js"),
  "codebuild.local.invalid": () => import("./aws_emulator_embedded_codebuild-KQ2ID4GQ.js"),
  "cognitoidentityprovider.local.invalid": () => import("./aws_emulator_embedded_cognitoidentityprovider-ACTKNSYC.js"),
  "kinesis.local.invalid": () => import("./aws_emulator_embedded_kinesis-6DW7M6Z2.js"),
  "paymentcryptography.local.invalid": () => import("./aws_emulator_embedded_paymentcryptography-IH5KCYNN.js"),
  "sqs.local.invalid": () => import("./aws_emulator_embedded_sqs-WPYIXRNK.js"),
  "xray.local.invalid": () => import("./aws_emulator_embedded_xray-PIS7GFYD.js"),
  "ecr.local.invalid": () => import("./aws_emulator_embedded_ecr-3S2B44L3.js"),
  "sns.local.invalid": () => import("./aws_emulator_embedded_sns-MMW2ZJDO.js"),
  "acm.local.invalid": () => import("./aws_emulator_embedded_acm-XHTI7RX4.js"),
  "route53.local.invalid": () => import("./aws_emulator_embedded_route53-RKXJZ5RJ.js"),
  "cloudfront.local.invalid": () => import("./aws_emulator_embedded_cloudfront-EO7BH3Z2.js"),
  "s3.local.invalid": () => import("./aws_emulator_embedded_s3-U2JSXNJN.js"),
  "cloudwatchlogs.local.invalid": () => import("./aws_emulator_embedded_cloudwatchlogs-N2B6KLIV.js"),
  "opensearch.local.invalid": () => import("./aws_emulator_embedded_opensearch-DPV7DMVM.js"),
  "eks.local.invalid": () => import("./aws_emulator_embedded_eks-CAMP5XM7.js"),
  "elasticloadbalancingv2.local.invalid": () => import("./aws_emulator_embedded_elasticloadbalancingv2-FU6R4IN4.js"),
  "dynamodb.local.invalid": () => import("./aws_emulator_embedded_dynamodb-7JJDKTC7.js"),
  "apigateway.local.invalid": () => import("./aws_emulator_embedded_apigateway-GXGCWCYT.js"),
  "ec2.local.invalid": () => import("./aws_emulator_embedded_ec2-Q6C5KL3L.js"),
  "lambda.local.invalid": () => import("./aws_emulator_embedded_lambda-T2NYXJZG.js"),
  "sfn.local.invalid": () => import("./aws_emulator_embedded_sfn-QR6PLTN7.js"),
  "eventbridge.local.invalid": () => import("./aws_emulator_embedded_eventbridge-ZKCWD453.js"),
  "applicationautoscaling.local.invalid": () => import("./aws_emulator_embedded_applicationautoscaling-6IOHEKZE.js"),
  "cloudformation.local.invalid": () => import("./aws_emulator_embedded_cloudformation-7T2QQBCH.js"),
  "ssm.local.invalid": () => import("./aws_emulator_embedded_ssm-YIQW4TEB.js"),
  "ecs.local.invalid": () => import("./aws_emulator_embedded_ecs-YTEZUNG6.js"),
  "scheduler.local.invalid": () => import("./aws_emulator_embedded_scheduler-6EMGRQ6N.js"),
  "appconfig.local.invalid": () => import("./aws_emulator_embedded_appconfig-GBPKQXUL.js"),
  "athena.local.invalid": () => import("./aws_emulator_embedded_athena-CHQZNM5I.js"),
  "sagemaker.local.invalid": () => import("./aws_emulator_embedded_sagemaker-ISXLIEPK.js"),
  "dsql.local.invalid": () => import("./aws_emulator_embedded_dsql-WOR6YSLA.js"),
  "rds.local.invalid": () => import("./aws_emulator_embedded_rds-2T6AFL54.js"),
  "elasticache.local.invalid": () => import("./aws_emulator_embedded_elasticache-KNV362OK.js")
};
var clientsByAuthority = /* @__PURE__ */ new Map();
async function clientFor(authority) {
  let client = clientsByAuthority.get(authority);
  if (!client) {
    const [{ P3InMemoryHttpClient }, { handler }] = await Promise.all([
      import("./p3-in-memory-http-2XKBRB4Y.js"),
      AUTHORITY_MODULES[authority]()
    ]);
    client = new P3InMemoryHttpClient(handler);
    clientsByAuthority.set(authority, client);
  }
  return client;
}
var queueTailByAuthority = /* @__PURE__ */ new Map();
function callAuthority(authority, request) {
  const previous = queueTailByAuthority.get(authority) ?? Promise.resolve();
  const next = previous.then(() => clientFor(authority)).then((client) => client.fetch(request)).then(async (response) => {
    const body = await response.arrayBuffer();
    const isNullBodyStatus = response.status === 204 || response.status === 205 || response.status === 304;
    return new Response(isNullBodyStatus ? null : body, { status: response.status, statusText: response.statusText, headers: response.headers });
  });
  queueTailByAuthority.set(
    authority,
    next.catch(() => {
    })
  );
  return next;
}
function authorityForSignedRequest(request) {
  const header = request.headers.get("authorization");
  if (!header) return null;
  const afterCredential = header.split("Credential=")[1];
  if (!afterCredential) return null;
  const scope = afterCredential.split(/[,\s]/)[0];
  const service = scope.split("/")[3];
  return AUTHORITY_BY_SERVICE[service] ?? null;
}
var realFetch = globalThis.fetch.bind(globalThis);
globalThis.fetch = (input, init) => {
  const request = input instanceof Request ? input : new Request(input, init);
  const url = new URL(request.url);
  if (url.pathname.startsWith("/api/")) {
    return import("./floci-backend/router.js").then(({ handleApiRequest }) => handleApiRequest(request));
  }
  if (url.hostname === "emulator.local.invalid") {
    const authority = authorityForSignedRequest(request);
    if (authority) {
      return callAuthority(authority, request);
    }
    return Promise.resolve(
      new Response(
        JSON.stringify({
          __type: "UnknownOperationException",
          message: "no service behind this front door claims this request"
        }),
        { status: 400, headers: { "content-type": "application/json" } }
      )
    );
  }
  if (Object.hasOwn(AUTHORITY_MODULES, url.hostname)) {
    return callAuthority(url.hostname, request);
  }
  if (url.hostname === "127.0.0.1") {
    const authority = LOCAL_INVALID_AUTHORITY_BY_LOOPBACK_PORT[Number(url.port)];
    if (authority) {
      return callAuthority(authority, request);
    }
  }
  return realFetch(input, init);
};
