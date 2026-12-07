Source: https://terraconstructs.dev/workshops/aws/typescript/hello-cdk/cdk-watch/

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

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)[Hello, CDKTN!](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/)

# Optional - Watch

On this page

- [CDKTN Watch](#cdktn-watch)
- [Modify your cdktf.json file](#modify-your-cdktfjson-file)
- [Running cdktn watch](#running-cdktn-watch)
- [Wrap Up](#wrap-up)

This section is not necessary to complete the workshop, but we recommend that you take the time to see how `cdk watch` can speed up your personal deployments.

## CDKTN Watch

The watch command is experimental, so you should only use it in development environments. It also automatically deploys all changes without asking for confirmation.

We can do better than calling `cdktn deploy` each time. `cdktn watch` is similar to `cdktn deploy` except that instead of being a one-shot operation, it monitors your code and assets for changes and attempts to perform a deployment automatically when a change is detected.

Once we set it up, we can use `cdktn watch --auto-approve` to detect changes that require full Terraform apply.

## Modify your `cdktf.json` file

When the `cdktn watch` command runs, the files that it observes are determined by the `"watchPattern"` setting in the `cdktf.json` file. the `watchPattern` expects an array of glob patterns, e.g. `["main.ts", "../constructs/**/*.ts", "lib/*.ts"]`. See the [configure files to watch](https://cdktn.io/docs/create-and-deploy/configuration-file#configure-files-to-watch) section of configuration file overview.

Your `cdktf.json` file should look similar to this:

```
{
  "language": "typescript",
  "app": "pnpm exec tsx main.ts",
  // ...
  "watchPattern": [
    "./**/*.ts",
  ]
}
```

As you can see, the sample app comes with a suggested `"watchPattern"` setting. We do in fact want to observe our `.js` files in the `lambda` folder, so let's add `"lambda/*.js"` to the list:

```
{
  "language": "typescript",
  "app": "pnpm exec tsx main.ts",
  // ...
  "watchPattern": [
    "./**/*.ts",
    "lambda/*.js",
  ]
}
```

Now you're all set to start watching!

## Running `cdktn watch`

First, call `cdktn watch`:

Due to its potential destructive behaviour, you have to explicitely set the `--auto-approve` flag.

```
cdktn watch --auto-approve
```

This will trigger an initial deployment and immediately begin observing the files we've specified in `cdktf.json`.

Let's change our lambda asset code in `lambda/hello.js` one more time:

```
exports.handler = async function(event) {
  console.log("request:", JSON.stringify(event, undefined, 2));
  return {
    statusCode: 200,
    headers: { "Content-Type": "text/plain" },
    body: `Good Night, CDKTN! You've hit ${event.path}\n`
  };
};
```

Once you save the changes to your Lambda code file, `cdktn watch` will recognize that your file has changed and trigger a new deployment.

## Wrap Up

The rest of this tutorial will continue using `cdktn deploy` instead of `cdktn watch`. But if you want to, you can simply keep `cdktn watch` on. If you need to make a full deployment, `cdktn watch` will call `cdktn deploy` for you.

For a deeper dive on `cdktn watch` use cases, read [Increasing Development Speed with CDKTN Watch](https://cdktn.io/docs/cli-reference/commands#watch).

[PreviousHello Lambda](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/lambda/)[NextAPI Gateway](/terraconstructs-playground/workshops/aws/typescript/hello-cdk/apigw/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/30-hello-cdk/300-cdk-watch.mdx)
