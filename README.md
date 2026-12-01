# Shipping Cost Unit Testing

## Project purpose

This project demonstrates unit testing in JavaScript using Mocha and Chai. It tests a standalone shipping-cost calculator with positive, negative, boundary, and invalid-data scenarios.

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

Generate an HTML and text coverage report:

```bash
npm run coverage
```

The implementation is in `src/shipping.js`, and the test suite is in `test/shipping.test.js`.
