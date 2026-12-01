# Shipping Cost Unit Testing

## Project purpose

This project demonstrates unit testing in JavaScript using Mocha and Chai. It tests a standalone shipping-cost calculator with positive, negative, boundary, and invalid-data scenarios.

The project also demonstrates a complete JavaScript testing infrastructure: ES Modules transpiled by Babel, ESLint flat configuration, c8 coverage validation, Mochawesome HTML reports, Husky pre-commit checks, and GitLab CI/CD.

## Business logic

`calculateShippingCost(weightKg, distanceKm, express = false)` calculates the delivery price for a package.

Input parameters:

- `weightKg`: package weight in kilograms. It must be a finite number greater than `0` and no greater than `30`.
- `distanceKm`: delivery distance in kilometres. It must be a finite number greater than `0` and no greater than `500`.
- `express`: Boolean flag. `true` applies express delivery; the default is `false`.

Pricing rules:

1. Standard price is `5 + (1.5 × weightKg) + (0.1 × distanceKm)`.
2. Express delivery increases the standard price by 25%.
3. The final price is rounded to two decimal places.
4. Invalid values or types return `null`.

## Test scenarios

- Positive tests verify standard delivery, express delivery, and the default express flag.
- Boundary tests verify the smallest positive values, the maximum permitted values, and values just outside the limits.
- Negative tests verify zero, negative, and over-limit values.
- Robustness tests verify empty strings, numeric strings, `null`, `undefined`, arrays, `NaN`, infinity, and invalid Boolean flags.
- A rounding test verifies currency precision.

## Installation and usage

Install the development dependencies:

```bash
npm install
```

Run the unit tests:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

Automatically fix supported ESLint issues:

```bash
npm run lint:fix
```

Generate text and HTML coverage reports:

```bash
npm run coverage
```

Verify the minimum coverage thresholds:

```bash
npm run coverage:check
```

## Testing infrastructure

- **Babel** transpiles the ES Module `import`/`export` syntax for Mocha using `@babel/register`.
- **ESLint** uses flat configuration with recommended JavaScript rules, Node.js globals, and Mocha globals.
- **Mochawesome** generates an HTML test report in `mochawesome-report/`.
- **c8** generates coverage in `coverage/` and enforces at least 80% line, function, and branch coverage. The current suite reaches 100% in all three categories.
- **Husky** runs `npm run lint && npm test` before each commit.
- **GitLab CI/CD** runs separate `lint` and `test` stages. Coverage and Mochawesome reports are retained as pipeline artifacts.

## CI/CD validation

The GitLab pipeline uses `npm ci` and then runs the same lint and coverage commands used locally. To demonstrate failure handling, temporarily introduce an unused variable to trigger the lint job or change an expected test value to trigger the test job, push the temporary commit, and verify that the relevant job fails. Revert the temporary change and push again to restore a green pipeline.

The implementation is in `src/shipping.js`, the test suite is in `test/shipping.test.js`, and the pipeline definition is in `.gitlab-ci.yml`.
