"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const streams = [
        {
            name: 'Bookkeeping & Accounting',
            nameUrdu: 'حساب کتاب',
            category: 'freelancing',
            targetSkills: ['finance_accounts'],
            minEarningPkr: 30000, maxEarningPkr: 120000,
            minHoursPerWeek: 6, maxHoursPerWeek: 15,
            startupCostPkr: 5000,
            riskLevel: 'low',
            description: 'Provide bookkeeping services to Pakistani SMBs using QuickBooks or Tally.',
            platforms: ['Upwork', 'Fiverr', 'Direct', 'LinkedIn'],
            tags: ['Finance Skills', 'Remote Work', 'Low Risk', 'Quick Start'],
        },
        {
            name: 'Corporate Training & Workshops',
            nameUrdu: 'تربیت',
            category: 'teaching',
            targetSkills: ['hr_admin', 'management', 'finance_accounts'],
            minEarningPkr: 20000, maxEarningPkr: 80000,
            minHoursPerWeek: 4, maxHoursPerWeek: 10,
            startupCostPkr: 0,
            riskLevel: 'very_low',
            description: 'Deliver professional skills workshops on weekends for corporates and fresh grads.',
            platforms: ['LinkedIn', 'Direct', 'Facebook'],
            tags: ['No Investment', 'Weekends Only', 'Networking', 'High Impact'],
        },
        {
            name: 'Tax Filing Assistance',
            nameUrdu: 'ٹیکس فائلنگ',
            category: 'consulting',
            targetSkills: ['finance_accounts'],
            minEarningPkr: 20000, maxEarningPkr: 80000,
            minHoursPerWeek: 5, maxHoursPerWeek: 12,
            startupCostPkr: 0,
            riskLevel: 'low',
            description: 'Help individuals and small businesses with FBR income tax returns and WHT.',
            platforms: ['Direct', 'LinkedIn', 'Facebook Groups'],
            tags: ['FBR Knowledge', 'Seasonal Peak', 'Low Competition', 'High Demand'],
        },
        {
            name: 'Freelance UI/UX Design',
            nameUrdu: 'ڈیزائننگ',
            category: 'freelancing',
            targetSkills: ['it_software', 'marketing'],
            minEarningPkr: 50000, maxEarningPkr: 200000,
            minHoursPerWeek: 8, maxHoursPerWeek: 20,
            startupCostPkr: 10000,
            riskLevel: 'low',
            description: 'Design apps, websites, and dashboards for international clients on Upwork.',
            platforms: ['Upwork', 'Toptal', 'Fiverr', '99designs'],
            tags: ['USD Income', 'High Demand', 'Portfolio Needed', 'Remote'],
        },
        {
            name: 'Social Media Management',
            nameUrdu: 'سوشل میڈیا',
            category: 'freelancing',
            targetSkills: ['marketing', 'sales_bd'],
            minEarningPkr: 20000, maxEarningPkr: 70000,
            minHoursPerWeek: 6, maxHoursPerWeek: 15,
            startupCostPkr: 0,
            riskLevel: 'low',
            description: 'Manage Instagram, Facebook, and LinkedIn pages for Pakistani businesses.',
            platforms: ['Fiverr', 'Direct', 'LinkedIn'],
            tags: ['No Investment', 'Creative', 'Growing Market', 'Flexible Hours'],
        },
        {
            name: 'HR Consulting',
            nameUrdu: 'ایچ آر مشاورت',
            category: 'consulting',
            targetSkills: ['hr_admin'],
            minEarningPkr: 25000, maxEarningPkr: 100000,
            minHoursPerWeek: 5, maxHoursPerWeek: 12,
            startupCostPkr: 0,
            riskLevel: 'very_low',
            description: 'Offer HR policy creation, job descriptions, and hiring support to SMBs.',
            platforms: ['LinkedIn', 'Direct', 'Rozee.pk'],
            tags: ['High Value', 'Professional Network', 'No Investment', 'Consulting'],
        },
        {
            name: 'Daraz / eCommerce Selling',
            nameUrdu: 'آن لائن بیچنا',
            category: 'business',
            targetSkills: ['sales_bd', 'operations', 'marketing'],
            minEarningPkr: 30000, maxEarningPkr: 150000,
            minHoursPerWeek: 8, maxHoursPerWeek: 20,
            startupCostPkr: 30000,
            riskLevel: 'medium',
            description: 'Source products from local wholesalers and sell on Daraz or via WhatsApp.',
            platforms: ['Daraz', 'WhatsApp', 'Facebook Marketplace'],
            tags: ['Business Ownership', 'Scalable', 'Capital Needed', 'High Potential'],
        },
        {
            name: 'Online Tutoring',
            nameUrdu: 'آن لائن ٹیوشن',
            category: 'teaching',
            targetSkills: ['it_software', 'finance_accounts', 'management'],
            minEarningPkr: 15000, maxEarningPkr: 60000,
            minHoursPerWeek: 4, maxHoursPerWeek: 12,
            startupCostPkr: 0,
            riskLevel: 'very_low',
            description: 'Teach professional subjects (Accounting, Excel, IT) to university students online.',
            platforms: ['Direct', 'Preply', 'Facebook Groups', 'WhatsApp'],
            tags: ['No Investment', 'Flexible', 'Immediate Start', 'High Demand'],
        },
        {
            name: 'Content Writing',
            nameUrdu: 'مضمون نویسی',
            category: 'freelancing',
            targetSkills: ['marketing', 'sales_bd', 'management'],
            minEarningPkr: 15000, maxEarningPkr: 60000,
            minHoursPerWeek: 5, maxHoursPerWeek: 15,
            startupCostPkr: 0,
            riskLevel: 'very_low',
            description: 'Write blog posts, LinkedIn articles, and marketing copy for Pakistani and international clients.',
            platforms: ['Upwork', 'Fiverr', 'Direct'],
            tags: ['No Investment', 'Remote', 'USD Potential', 'Quick Start'],
        },
        {
            name: 'Property Dealing Agent',
            nameUrdu: 'پراپرٹی ڈیلنگ',
            category: 'consulting',
            targetSkills: ['sales_bd', 'management', 'operations'],
            minEarningPkr: 30000, maxEarningPkr: 200000,
            minHoursPerWeek: 5, maxHoursPerWeek: 15,
            startupCostPkr: 0,
            riskLevel: 'medium',
            description: 'Earn referral commissions by connecting property buyers and sellers in your network.',
            platforms: ['Direct Network', 'Zameen.com', 'WhatsApp Groups'],
            tags: ['High Earning', 'Network Based', 'No Investment', 'Commission Based'],
        },
    ];
    console.log('Seeding income streams...');
    for (const stream of streams) {
        await prisma.incomeStream.upsert({
            where: { name: stream.name },
            update: stream,
            create: stream,
        });
        console.log(`  ✅ ${stream.name}`);
    }
    console.log(`\n✅ Seeded ${streams.length} income streams successfully`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map