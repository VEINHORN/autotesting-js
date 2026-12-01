const { expect } = require("chai");
const { calculateShippingCost } = require("../src/shipping");

describe("calculateShippingCost", () => {
  let standardDelivery;

  beforeEach(() => {
    standardDelivery = {
      weightKg: 2,
      distanceKm: 100,
      express: false,
    };
  });

  afterEach(() => {
    standardDelivery = null;
  });

  describe("smoke tests", () => {
    it("calculates the standard delivery price", () => {
      expect(calculateShippingCost(
        standardDelivery.weightKg,
        standardDelivery.distanceKm,
        standardDelivery.express,
      )).to.equal(18);
    });

    it("adds a 25% surcharge for express delivery", () => {
      expect(calculateShippingCost(2, 100, true)).to.equal(22.5);
    });

    it("uses standard delivery when express is omitted", () => {
      expect(calculateShippingCost(2, 100)).to.equal(18);
    });
  });

  describe("boundary value analysis", () => {
    it("accepts the smallest positive weight and distance", () => {
      expect(calculateShippingCost(0.01, 0.01)).to.equal(5.02);
    });

    it("accepts the maximum allowed weight and distance", () => {
      expect(calculateShippingCost(30, 500)).to.equal(100);
    });

    it("rejects values just above the maximum limits", () => {
      expect(calculateShippingCost(30.01, 100)).to.be.null;
      expect(calculateShippingCost(2, 500.01)).to.be.null;
    });
  });

  describe("invalid numeric values", () => {
    const invalidNumericCases = [
      ["zero weight", 0, 100],
      ["negative weight", -1, 100],
      ["zero distance", 2, 0],
      ["negative distance", 2, -1],
      ["weight above the limit", 31, 100],
      ["distance above the limit", 2, 501],
      ["NaN weight", Number.NaN, 100],
      ["infinite distance", 2, Number.POSITIVE_INFINITY],
    ];

    invalidNumericCases.forEach(([description, weightKg, distanceKm]) => {
      it(`returns null for ${description}`, () => {
        expect(calculateShippingCost(weightKg, distanceKm)).to.be.null;
      });
    });
  });

  describe("invalid data types", () => {
    const invalidTypeCases = [
      ["an empty string as weight", "", 100, false],
      ["a numeric string as distance", 2, "100", false],
      ["null as weight", null, 100, false],
      ["undefined as distance", 2, undefined, false],
      ["an array as weight", [], 100, false],
      ["a non-boolean express flag", 2, 100, "true"],
    ];

    invalidTypeCases.forEach(([description, weightKg, distanceKm, express]) => {
      it(`returns null for ${description}`, () => {
        expect(calculateShippingCost(weightKg, distanceKm, express)).to.be.null;
      });
    });
  });

  describe("currency rounding", () => {
    it("rounds the final price to two decimal places", () => {
      expect(calculateShippingCost(1.11, 1.11)).to.equal(6.78);
    });
  });
});
