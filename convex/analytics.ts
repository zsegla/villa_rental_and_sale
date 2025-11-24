import { query } from "./_generated/server";

export const getMarketTrends = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("analytics").order("asc").collect();
  },
});

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const villas = await ctx.db.query("villas").collect();
    const contacts = await ctx.db.query("contacts").collect();
    
    const totalVillas = villas.length;
    const villasForSale = villas.filter(v => v.type === "sale").length;
    const villasForRent = villas.filter(v => v.type === "rent").length;
    const averagePrice = villas.reduce((sum, v) => sum + v.price, 0) / totalVillas;
    const totalInquiries = contacts.length;
    
    return {
      totalVillas,
      villasForSale,
      villasForRent,
      averagePrice,
      totalInquiries,
    };
  },
});
