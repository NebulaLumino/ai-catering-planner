import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { event, guests, style, menu, budget } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Create a comprehensive catering plan for: "${event}". Event style: ${style}. Guest count: ${guests}.${menu ? `\nMenu items: ${menu}` : ""}${budget ? `\nBudget: ${budget}` : ""}\n\nInclude:\n1. **Event Timeline** - Full day-of schedule from setup to breakdown\n2. **Menu Design** - Full menu with appetizers, mains, sides, desserts, beverages\n3. **Per-Head Cost Breakdown** - Food cost, labor cost, equipment rental, markup, total per person\n4. **Staffing Plan** - Number of servers, chefs, bartenders, coordinators needed\n5. **Equipment List** - Chafing dishes, linens, plates, glassware, cooking equipment\n6. **Venue Requirements** - Kitchen access, electrical, heating/cooling, setup space\n7. **Logistics** - Food transport, setup sequence, service flow\n8. **Total Event Cost Estimate**\n\nUse tables and clear markdown headers.`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1800, temperature: 0.7 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No plan generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
