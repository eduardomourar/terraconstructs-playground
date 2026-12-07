Source: https://terraconstructs.dev/workshops/aws/typescript/advanced-topics/construct-testing/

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

    - [Testing Constructs](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/)

      - [Assertion Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/assertion-test/)
      - [Validation Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/validation-tests/)
      - [Snapshot Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/snapshot-tests/)
      - [Terraform Matchers](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/terraform-matchers/)
      - [Integration Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/integration-tests/)

    - [Publish your construct](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/publishing-constructs/)

    - [Debugging constructs](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/debugging/)

- [Congrats!](/terraconstructs-playground/workshops/aws/conclusion/)

[Workshops](/terraconstructs-playground/workshops/)[TerraConstructs - AWS Intro Workshop](/terraconstructs-playground/workshops/aws/)[TypeScript Workshop](/terraconstructs-playground/workshops/aws/typescript/)[Advanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)

# Testing Constructs

On this page

- [Testing Constructs (Optional)](#testing-constructs-optional)
- [CDKTN assert Library](#cdktn-assert-library)
- [In this section](#in-this-section)

## Testing Constructs (Optional)

The [CDKTN Developer Guide](https://cdktn.io/docs/test/unit-tests) has a good guide on testing constructs.

## CDKTN assert Library

We will be using the CDKTN Jest Matchers throughout this section. The library contains several helper functions for writing unit and integration tests.

TerraConstructs tests itself with more advanced [assertion helpers](https://github.com/terraconstructs/base/blob/main/test/assertions.ts), such as a `Template` class that calls `stack.prepareStack()` for you. They are test-only code in the TerraConstructs repository, not part of the published `terraconstructs` package, so you cannot import them in your project.

For this workshop we will mostly be using the `toHaveResource` and `toHaveResourceWithProperties` Jest matchers. This helper is used when you only care that a resource of a particular type exists (regardless of its logical identfier), and that *some* properties are set to specific values.

Example, for a test `stack` that contains a `HitCounter`:

```
import { LambdaFunction as LambdaFunctionL1 } from "@cdktn/provider-aws/lib/lambda-function";

// NOTE: terraconstructs requires stack.prepareStack()
// due to many of its late binding features.
stack.prepareStack();
const template = Testing.synth(stack);
expect(template).toHaveResourceWithProperties(LambdaFunctionL1, {
  handler: "hitcounter.handler",
  runtime: "nodejs24.x",
  // Note: some properties omitted here
});

expect(template).not.toHaveResourceWithProperties(LambdaFunctionL1, {
  kms_key_arn: expect.anything(), // should not have this property set
});
```

To see the rest of the documentation, please read the docs [here](https://cdktn.io/docs/test/unit-tests#write-assertions).

## In this section

- [Assertion Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/assertion-test/)
- [Validation Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/validation-tests/)
- [Snapshot Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/snapshot-tests/)
- [Terraform Matchers](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/terraform-matchers/)
- [Integration Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/integration-tests/)

[PreviousAdvanced Topics](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/)[NextAssertion Tests](/terraconstructs-playground/workshops/aws/typescript/advanced-topics/construct-testing/assertion-test/)

[Edit this page](https://github.com/terraconstructs/website/edit/main/content/workshops/en/aws/20-typescript/70-advanced-topics/100-construct-testing/index.mdx)
