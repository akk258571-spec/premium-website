import { describe, expect, it } from "vitest";
import { enquirySchema } from "./enquiry";

const validEnquiry = {
  name: "Илья",
  contact: "@example_user",
  service: "web",
  brief: "Нужен сайт для презентации проекта и сбора заявок.",
  website: "",
};

describe("enquirySchema", () => {
  it("accepts a valid enquiry", () => {
    expect(enquirySchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("trims user-provided text before storing it", () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      name: "  Илья  ",
      brief: "  Нужен сайт для проекта.  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Илья");
      expect(result.data.brief).toBe("Нужен сайт для проекта.");
    }
  });

  it("rejects invalid service values", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, service: "unknown" }).success).toBe(false);
  });

  it("rejects missing contact details", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, contact: "" }).success).toBe(false);
  });

  it("rejects descriptions over the size limit", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, brief: "x".repeat(3001) }).success).toBe(false);
  });

  it("rejects unknown properties", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, admin: true }).success).toBe(false);
  });
});
