import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  villas: defineTable({
    title: v.string(),
    description: v.string(),
    price: v.number(),
    location: v.string(),
    type: v.union(v.literal("sale"), v.literal("rent")),
    bedrooms: v.number(),
    bathrooms: v.number(),
    area: v.number(), // in square meters
    images: v.array(v.string()),
    amenities: v.array(v.string()),
    featured: v.boolean(),
    available: v.boolean(),
  })
    .index("by_type", ["type"])
    .index("by_location", ["location"])
    .index("by_price", ["price"])
    .index("by_featured", ["featured"]),

  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    message: v.string(),
    villaId: v.optional(v.id("villas")),
    status: v.union(v.literal("new"), v.literal("contacted"), v.literal("closed")),
  }),

  analytics: defineTable({
    month: v.string(), // "2024-01"
    averagePrice: v.number(),
    totalSales: v.number(),
    totalRentals: v.number(),
    popularLocation: v.string(),
  }).index("by_month", ["month"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
