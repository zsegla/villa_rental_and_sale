import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {
    type: v.optional(v.union(v.literal("sale"), v.literal("rent"))),
    location: v.optional(v.string()),
    minPrice: v.optional(v.number()),
    maxPrice: v.optional(v.number()),
    bedrooms: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let villas;
    
    if (args.type) {
      villas = await ctx.db
        .query("villas")
        .withIndex("by_type", (q) => q.eq("type", args.type as "sale" | "rent"))
        .collect();
    } else {
      villas = await ctx.db.query("villas").collect();
    }
    
    return villas.filter((villa) => {
      if (args.location && !villa.location.toLowerCase().includes(args.location.toLowerCase())) {
        return false;
      }
      if (args.minPrice && villa.price < args.minPrice) {
        return false;
      }
      if (args.maxPrice && villa.price > args.maxPrice) {
        return false;
      }
      if (args.bedrooms && villa.bedrooms !== args.bedrooms) {
        return false;
      }
      return villa.available;
    });
  },
});

export const getFeatured = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("villas")
      .withIndex("by_featured", (q) => q.eq("featured", true))
      .filter((q) => q.eq(q.field("available"), true))
      .take(6);
  },
});

export const getById = query({
  args: { id: v.id("villas") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getLocations = query({
  args: {},
  handler: async (ctx) => {
    const villas = await ctx.db.query("villas").collect();
    const locations = [...new Set(villas.map(villa => villa.location))];
    return locations;
  },
});

// Seed data function
export const seedVillas = mutation({
  args: {},
  handler: async (ctx) => {
    const sampleVillas = [
      {
        title: "Luxury Oceanfront Villa",
        description: "Stunning oceanfront villa with panoramic sea views, infinity pool, and private beach access.",
        price: 2500000,
        location: "Malibu, California",
        type: "sale" as const,
        bedrooms: 5,
        bathrooms: 4,
        area: 450,
        images: [
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
        ],
        amenities: ["Pool", "Beach Access", "Gym", "Wine Cellar", "Smart Home"],
        featured: true,
        available: true,
      },
      {
        title: "Modern Mountain Retreat",
        description: "Contemporary villa nestled in the mountains with floor-to-ceiling windows and eco-friendly design.",
        price: 8500,
        location: "Aspen, Colorado",
        type: "rent" as const,
        bedrooms: 4,
        bathrooms: 3,
        area: 320,
        images: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
          "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800"
        ],
        amenities: ["Fireplace", "Mountain Views", "Ski Access", "Hot Tub", "Garage"],
        featured: true,
        available: true,
      },
      {
        title: "Mediterranean Paradise",
        description: "Elegant Mediterranean-style villa with terracotta roofs, olive groves, and stunning countryside views.",
        price: 1850000,
        location: "Tuscany, Italy",
        type: "sale" as const,
        bedrooms: 6,
        bathrooms: 5,
        area: 520,
        images: [
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
          "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
        ],
        amenities: ["Wine Cellar", "Olive Grove", "Pool", "Garden", "Historic Features"],
        featured: true,
        available: true,
      },
      {
        title: "Urban Penthouse Villa",
        description: "Sophisticated penthouse villa in the heart of the city with rooftop terrace and city skyline views.",
        price: 12000,
        location: "Manhattan, New York",
        type: "rent" as const,
        bedrooms: 3,
        bathrooms: 2,
        area: 280,
        images: [
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
          "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?w=800"
        ],
        amenities: ["Rooftop Terrace", "City Views", "Concierge", "Gym", "Parking"],
        featured: false,
        available: true,
      },
      {
        title: "Tropical Island Villa",
        description: "Private island villa surrounded by crystal-clear waters and pristine beaches.",
        price: 3200000,
        location: "Bora Bora, French Polynesia",
        type: "sale" as const,
        bedrooms: 4,
        bathrooms: 4,
        area: 380,
        images: [
          "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800",
          "https://images.unsplash.com/photo-1600566752734-fb5097a944b4?w=800",
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        amenities: ["Private Beach", "Boat Dock", "Snorkeling", "Spa", "Chef Service"],
        featured: true,
        available: true,
      },
      {
        title: "Desert Oasis Villa",
        description: "Architectural masterpiece in the desert with sustainable design and breathtaking sunset views.",
        price: 6800,
        location: "Scottsdale, Arizona",
        type: "rent" as const,
        bedrooms: 5,
        bathrooms: 4,
        area: 420,
        images: [
          "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
        ],
        amenities: ["Solar Panels", "Desert Views", "Pool", "Outdoor Kitchen", "Art Studio"],
        featured: false,
        available: true,
      }
    ];

    for (const villa of sampleVillas) {
      await ctx.db.insert("villas", villa);
    }

    // Seed analytics data
    const analyticsData = [
      { month: "2024-01", averagePrice: 2100000, totalSales: 12, totalRentals: 45, popularLocation: "Malibu, California" },
      { month: "2024-02", averagePrice: 2250000, totalSales: 15, totalRentals: 52, popularLocation: "Aspen, Colorado" },
      { month: "2024-03", averagePrice: 2180000, totalSales: 18, totalRentals: 48, popularLocation: "Tuscany, Italy" },
      { month: "2024-04", averagePrice: 2320000, totalSales: 22, totalRentals: 55, popularLocation: "Manhattan, New York" },
      { month: "2024-05", averagePrice: 2450000, totalSales: 25, totalRentals: 62, popularLocation: "Bora Bora, French Polynesia" },
      { month: "2024-06", averagePrice: 2380000, totalSales: 28, totalRentals: 58, popularLocation: "Scottsdale, Arizona" },
    ];

    for (const data of analyticsData) {
      await ctx.db.insert("analytics", data);
    }

    return "Seeded successfully!";
  },
});
