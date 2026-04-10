import { db } from "./index";
import * as schema from "./schema";
import { v4 as uuidv4 } from "uuid";

async function main() {
  console.log("🌱 Seeding Master Data for TuzoHub...");

  try {
    // 1. Seed Global Currencies
    console.log("💰 Inserting Global Currencies...");
    await db.insert(schema.currencies).values([
      { code: "KES", name: "Kenyan Shilling", symbol: "KSh" },
      { code: "USD", name: "US Dollar", symbol: "$" },
      { code: "UGX", name: "Ugandan Shilling", symbol: "USh" },
      { code: "TZS", name: "Tanzanian Shilling", symbol: "TSh" },
    ]).onConflictDoNothing();

    // 2. Seed Global Countries
    console.log("🌍 Inserting Global Countries...");
    const countriesResp = await db.insert(schema.countries).values([
      { name: "Kenya", code: "KE", dialingCode: "+254" },
      { name: "Uganda", code: "UG", dialingCode: "+256" },
      { name: "Tanzania", code: "TZ", dialingCode: "+255" },
      { name: "Rwanda", code: "RW", dialingCode: "+250" },
    ]).onConflictDoNothing().returning();

    const kenya = countriesResp.find(c => c.code === "KE");
    if (!kenya) throw new Error("Kenya country seeding failed");

    // 3. Seed Global Counties (Kenya 47 Counties)
    console.log("📍 Inserting Global Counties (Kenya)...");
    const countiesData = [
      { name: "Mombasa", code: "001" }, { name: "Kwale", code: "002" }, { name: "Kilifi", code: "003" },
      { name: "Tana River", code: "004" }, { name: "Lamu", code: "005" }, { name: "Taita/Taveta", code: "006" },
      { name: "Garissa", code: "007" }, { name: "Wajir", code: "008" }, { name: "Mandera", code: "009" },
      { name: "Marsabit", code: "010" }, { name: "Isiolo", code: "011" }, { name: "Meru", code: "012" },
      { name: "Tharaka-Nithi", code: "013" }, { name: "Embu", code: "014" }, { name: "Kitui", code: "015" },
      { name: "Machakos", code: "016" }, { name: "Makueni", code: "017" }, { name: "Nyandarua", code: "018" },
      { name: "Nyeri", code: "019" }, { name: "Kirinyaga", code: "020" }, { name: "Murang'a", code: "021" },
      { name: "Kiambu", code: "022" }, { name: "Turkana", code: "023" }, { name: "West Pokot", code: "024" },
      { name: "Samburu", code: "025" }, { name: "Trans Nzoia", code: "026" }, { name: "Uasin Gishu", code: "027" },
      { name: "Elgeyo/Marakwet", code: "028" }, { name: "Nandi", code: "029" }, { name: "Baringo", code: "030" },
      { name: "Laikipia", code: "031" }, { name: "Nakuru", code: "032" }, { name: "Narok", code: "033" },
      { name: "Kajiado", code: "034" }, { name: "Kericho", code: "035" }, { name: "Bomet", code: "036" },
      { name: "Kakamega", code: "037" }, { name: "Vihiga", code: "038" }, { name: "Bungoma", code: "039" },
      { name: "Busia", code: "040" }, { name: "Siaya", code: "041" }, { name: "Kisumu", code: "042" },
      { name: "Homa Bay", code: "043" }, { name: "Migori", code: "044" }, { name: "Kisii", code: "045" },
      { name: "Nyamira", code: "046" }, { name: "Nairobi City", code: "047" },
    ].map(c => ({ ...c, countryId: kenya.id }));

    const countiesResp = await db.insert(schema.counties).values(countiesData).onConflictDoNothing().returning();
    const kirinyaga = countiesResp.find(c => c.name === "Kirinyaga");
    const nairobi = countiesResp.find(c => c.name === "Nairobi City");

    // 4. Create Master Tenant: Tuzo Hub (Platform Owner)
    console.log("🏢 Creating Master Tenant: Tuzo Hub...");
    const masterTenantResp = await db.insert(schema.tenants).values({
      name: "Tuzo Hub",
      slug: "tuzohub",
      email: "info@tuzohub.com",
      countryId: kenya.id,
      baseCurrency: "KES",
      defaultPointValue: "1.00",
      pointExpiryMonths: 36,
      status: "active",
      plan: "enterprise",
      isPlatformOwner: true, // Master Ownership
    }).onConflictDoNothing().returning();

    const masterTenant = masterTenantResp[0];
    if (!masterTenant) throw new Error("Master tenant creation failed");

    // 5. Create System Admin for Tuzo Hub
    console.log("👤 Creating System Admin: Tuzo Hub Admin...");
    await db.insert(schema.users).values({
      id: uuidv4(),
      tenantId: masterTenant.id,
      email: "admin@tuzohub.com",
      firstName: "Tuzo Hub",
      lastName: "Admin",
      role: "SYSTEM_ADMIN", // Highest Role
      status: "active",
      metadata: { tempPassword: "Tuzo1Hub?" }
    }).onConflictDoNothing();

    // 6. Create a Demo Customer Tenant
    console.log("🏢 Creating Demo Tenant: M-Kopa Solar...");
    const demoTenantResp = await db.insert(schema.tenants).values({
      name: "M-Kopa Solar",
      slug: "m-kopa",
      email: "loyalty@m-kopa.com",
      countryId: kenya.id,
      baseCurrency: "KES",
      defaultPointValue: "1.00",
      pointExpiryMonths: 12,
      status: "active",
      plan: "professional",
      isPlatformOwner: false,
    }).onConflictDoNothing().returning();

    const demoTenant = demoTenantResp[0];
    if (demoTenant) {
      console.log("👤 Creating Tenant Admin for M-Kopa...");
      await db.insert(schema.users).values({
        id: uuidv4(),
        tenantId: demoTenant.id,
        email: "admin@m-kopa.com",
        firstName: "M-Kopa",
        lastName: "Manager",
        role: "TENANT_ADMIN", // Tenant High-Level Role
        status: "active",
      }).onConflictDoNothing();
    }

    // 7. Create Tenant-Specific Master Data (Tuzo Hub Regions)
    console.log("🏰 Inserting Regions & Towns...");
    const regionsResp = await db.insert(schema.regions).values([
      { name: "Mount Kenya", countryId: kenya.id, tenantId: masterTenant.id },
      { name: "Nairobi Metropolitan", countryId: kenya.id, tenantId: masterTenant.id },
    ]).onConflictDoNothing().returning();

    const mtKenya = regionsResp.find(r => r.name === "Mount Kenya");
    if (mtKenya && kirinyaga) {
      await db.insert(schema.towns).values([
        { name: "Kerugoya", regionId: mtKenya.id, countyId: kirinyaga.id, tenantId: masterTenant.id },
      ]).onConflictDoNothing();
    }

    console.log("✅ Seeding completed successfully!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

main();
