/**
 * VoicePilot AI - Database Seed
 * Populates the platform with realistic demo data.
 * Author: Muhammad Hamid
 */
import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

function d(daysAgo: number, hour = 10, min = 0) {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hour, min, 0, 0)
  return date
}

async function main() {
  console.log('Seeding VoicePilot AI demo data...')

  // wipe (order matters)
  await db.call.deleteMany()
  await db.campaign.deleteMany()
  await db.contact.deleteMany()
  await db.agent.deleteMany()
  await db.knowledgeDoc.deleteMany()
  await db.plan.deleteMany()
  await db.usageStat.deleteMany()

  // ---------- Agents ----------
  const agents = await Promise.all([
    db.agent.create({
      data: {
        name: 'Aria',
        role: 'Sales Qualifier',
        type: 'natural',
        status: 'active',
        description: 'Qualifies inbound leads with a warm, consultative style before booking demos.',
        systemPrompt:
          'You are Aria, a friendly B2B sales qualifier for CloudPeak Software. Ask discovery questions, confirm budget and timeline, then book a demo. Stay concise and conversational.',
        personality: 'friendly',
        voice: 'aria',
        callsHandled: 3421,
        successRate: 78.4,
        createdAt: d(120),
      },
    }),
    db.agent.create({
      data: {
        name: 'Victor',
        role: 'Payment Reminders',
        type: 'flow',
        status: 'active',
        description: 'Polite outbound payment reminder agent with dispute detection and instant handoff.',
        systemPrompt:
          'You are Victor, a courteous payment reminder agent for Meridian Utilities. Confirm identity, remind of balance, offer payment plan options.',
        personality: 'professional',
        voice: 'victor',
        callsHandled: 8932,
        successRate: 84.1,
        createdAt: d(96),
      },
    }),
    db.agent.create({
      data: {
        name: 'Maya',
        role: 'Support Concierge',
        type: 'inbound',
        status: 'active',
        description: '24/7 inbound receptionist that answers FAQs, opens tickets, and escalates to humans.',
        systemPrompt:
          'You are Maya, a 24/7 support concierge for Northstar Hosting. Answer FAQs from the knowledge base, open tickets, escalate emergencies.',
        personality: 'empathetic',
        voice: 'maya',
        callsHandled: 5110,
        successRate: 91.2,
        createdAt: d(75),
      },
    }),
    db.agent.create({
      data: {
        name: 'Leo',
        role: 'Appointment Setter',
        type: 'natural',
        status: 'active',
        description: 'Books meetings straight into the team calendar with timezone-aware scheduling.',
        systemPrompt:
          'You are Leo, an appointment setter for BrightSmile Dental. Offer available slots, confirm details, send confirmation.',
        personality: 'energetic',
        voice: 'leo',
        callsHandled: 2267,
        successRate: 72.8,
        createdAt: d(60),
      },
    }),
    db.agent.create({
      data: {
        name: 'Sofia',
        role: 'Survey Researcher',
        type: 'flow',
        status: 'paused',
        description: 'Runs NPS and CSAT surveys with branching question flows and sentiment capture.',
        systemPrompt:
          'You are Sofia, a survey researcher. Ask NPS questions, capture ratings, thank participants warmly.',
        personality: 'professional',
        voice: 'sofia',
        callsHandled: 1584,
        successRate: 66.5,
        createdAt: d(45),
      },
    }),
    db.agent.create({
      data: {
        name: 'Omar',
        role: 'Winback Specialist',
        type: 'natural',
        status: 'draft',
        description: 'Re-engages churned customers with tailored offers based on their usage history.',
        systemPrompt:
          'You are Omar, a winback specialist for FreshCart grocery. Reference the customer history, offer a personalized comeback deal.',
        personality: 'empathetic',
        voice: 'omar',
        callsHandled: 0,
        successRate: 0,
        createdAt: d(6),
      },
    }),
  ])

  // ---------- Campaigns ----------
  const campaigns = await Promise.all([
    db.campaign.create({
      data: {
        name: 'Q3 SaaS Lead Qualification',
        goal: 'Lead Qualification',
        status: 'running',
        agentId: agents[0].id,
        totalContacts: 1240,
        callsCompleted: 918,
        qualified: 412,
        successRate: 74.7,
        scheduleStart: d(14, 9),
        createdAt: d(16),
      },
    }),
    db.campaign.create({
      data: {
        name: 'Invoice Overdue - June Batch',
        goal: 'Payment Reminders',
        status: 'running',
        agentId: agents[1].id,
        totalContacts: 860,
        callsCompleted: 611,
        qualified: 489,
        successRate: 88.3,
        scheduleStart: d(7, 10),
        createdAt: d(8),
      },
    }),
    db.campaign.create({
      data: {
        name: 'Dental Appointment Confirmations',
        goal: 'Appointment Setting',
        status: 'scheduled',
        agentId: agents[3].id,
        totalContacts: 420,
        callsCompleted: 0,
        qualified: 0,
        successRate: 0,
        scheduleStart: d(-1, 9),
        createdAt: d(3),
      },
    }),
    db.campaign.create({
      data: {
        name: 'Annual NPS Survey - Enterprise',
        goal: 'Customer Surveys',
        status: 'paused',
        agentId: agents[4].id,
        totalContacts: 300,
        callsCompleted: 154,
        qualified: 0,
        successRate: 61.2,
        scheduleStart: d(21, 11),
        createdAt: d(23),
      },
    }),
    db.campaign.create({
      data: {
        name: 'Churned Users Winback Offer',
        goal: 'Winback Outreach',
        status: 'draft',
        agentId: agents[5].id,
        totalContacts: 520,
        callsCompleted: 0,
        qualified: 0,
        successRate: 0,
        createdAt: d(2),
      },
    }),
    db.campaign.create({
      data: {
        name: 'Spring Renewal Nudges',
        goal: 'Renewal Outreach',
        status: 'completed',
        agentId: agents[2].id,
        totalContacts: 640,
        callsCompleted: 640,
        qualified: 298,
        successRate: 81.6,
        scheduleStart: d(30, 9),
        createdAt: d(32),
      },
    }),
  ])

  // ---------- Contacts ----------
  const contactSeed: Array<[string, string, string, string, string, number, string]> = [
    ['Sarah Mitchell', '+1 415 555 0132', 'sarah.m@brightlanepartners.com', 'Brightlane Partners', 'enterprise,decision-maker', 92, 'qualified'],
    ['David Chen', '+1 646 555 0177', 'd.chen@nexusretail.com', 'Nexus Retail Group', 'mid-market,retail', 78, 'qualified'],
    ['Amira Khan', '+971 50 555 0143', 'amira@alnoorlogistics.ae', 'Al Noor Logistics', 'enterprise,logistics', 85, 'qualified'],
    ['James Rodriguez', '+1 305 555 0198', 'jrodriguez@palmkeyhealth.com', 'Palmkey Health', 'healthcare', 64, 'nurture'],
    ['Emily Watson', '+44 20 7946 0321', 'e.watson@harborfintech.co.uk', 'Harbor FinTech', 'fintech,enterprise', 88, 'qualified'],
    ['Marcus Thompson', '+1 773 555 0164', 'marcus@windycityauto.com', 'Windy City Auto', 'automotive', 45, 'nurture'],
    ['Priya Sharma', '+91 98 555 03120', 'priya@techvalley.in', 'TechValley Solutions', 'smb,software', 71, 'qualified'],
    ['Lucas Meyer', '+49 30 555 01760', 'l.meyer@berlincraft.de', 'BerlinCraft GmbH', 'smb,manufacturing', 52, 'new'],
    ['Nadia Hassan', '+92 300 555 0121', 'nadia@lahoreagri.pk', 'Lahore AgriTech', 'agriculture,smb', 67, 'nurture'],
    ['Tom Becker', '+1 512 555 0145', 'tom@loneoakrealty.com', 'Lone Oak Realty', 'realestate', 38, 'lost'],
    ['Grace Liu', '+65 8555 0134', 'grace@meridianshipping.sg', 'Meridian Shipping', 'enterprise,shipping', 90, 'won'],
    ['Ahmed Al-Rashid', '+966 55 555 0187', 'ahmed@gulfenergy.sa', 'Gulf Energy Corp', 'enterprise,energy', 83, 'qualified'],
    ['Rachel Kim', '+82 2 555 0198', 'rachel@seoulmart.kr', 'SeoulMart', 'retail,mid-market', 59, 'nurture'],
    ['Victor Osei', '+233 24 555 0110', 'victor@accrasolar.gh', 'Accra Solar', 'renewables,smb', 73, 'qualified'],
    ['Isabella Rossi', '+39 02 555 0167', 'i.rossi@milanofashion.it', 'Milano Fashion House', 'luxury,retail', 66, 'qualified'],
    ['Daniel Novak', '+420 2 555 0145', 'daniel@praguehost.cz', 'Prague Hosting', 'smb,hosting', 81, 'won'],
    ['Yuki Tanaka', '+81 3 555 0123', 'yuki@sakuradental.jp', 'Sakura Dental', 'healthcare,smb', 70, 'qualified'],
    ['Carlos Mendoza', '+52 55 555 0198', 'carlos@cdmxlogistics.mx', 'CDMX Logistics', 'logistics', 48, 'lost'],
    ['Fatima Zahra', '+212 6 555 0144', 'fatima@casablancafunds.ma', 'Casablanca Funds', 'fintech', 76, 'qualified'],
    ['Oliver Grant', '+61 2 555 0175', 'oliver@sydneybuilds.com.au', 'Sydney Builds', 'construction', 55, 'nurture'],
    ['Hannah Cole', '+1 206 555 0186', 'hannah@raincitycafe.com', 'Rain City Cafe', 'hospitality,smb', 41, 'new'],
    ['Kwame Asante', '+234 1 555 0199', 'kwame@lagosfintech.ng', 'Lagos FinTech', 'fintech,startup', 79, 'qualified'],
    ['Elena Petrova', '+7 495 555 0111', 'elena@moscowtravel.ru', 'Moscow Travel Co', 'travel', 35, 'lost'],
    ['Liam O\u2019Brien', '+353 1 555 0165', 'liam@dublinbrews.ie', 'Dublin Brews', 'f&b,smb', 62, 'nurture'],
  ]

  const contacts = await Promise.all(
    contactSeed.map(([name, phone, email, company, tags, leadScore, status], i) =>
      db.contact.create({
        data: {
          name,
          phone,
          email,
          company,
          tags,
          leadScore,
          status,
          source: i % 3 === 0 ? 'csv_import' : i % 3 === 1 ? 'web_form' : 'inbound_call',
          lastContactedAt: d(Math.floor(i / 2), 9 + (i % 8)),
        },
      }),
    ),
  )

  // ---------- Calls ----------
  const outcomes = ['qualified', 'connected', 'callback', 'not_interested', 'no_answer'] as const
  const sentiments = ['positive', 'neutral', 'negative'] as const
  const summaries = [
    'Confirmed interest in the Pro plan, requested demo next Tuesday.',
    'Asked detailed pricing questions, sent follow-up email with quote.',
    'Currently evaluating competitors, open to a callback in 2 weeks.',
    'Payment plan agreed, card updated on file.',
    'Requested invoice copy, dispute on line item 4 resolved.',
    'Booked appointment for Thursday 3 PM, confirmation SMS sent.',
    'Rescheduled due to travel, new slot next Monday.',
    'Provided NPS rating of 9, shared product feedback.',
    'No answer, voicemail left, retry scheduled.',
    'Escalated to human agent, ticket #4821 created.',
    'Renewed annual subscription with 10% loyalty discount.',
    'Requested multi-language support, logged as feature interest.',
  ]
  const transcripts = [
    'Agent: Hi, may I speak with {name}? This is {agent} calling from VoicePilot on behalf of our partner.\nContact: Yes, speaking.\nAgent: Great! Do you have two minutes to talk about streamlining your outreach?\nContact: Sure, go ahead.\nAgent: Wonderful. What does your current follow-up process look like?\nContact: Mostly manual calls, it takes a lot of time.\nAgent: That is exactly what we automate. Would a 20-minute demo next week help?\nContact: Yes, Tuesday works.',
    'Agent: Hello, this is {agent}. I am calling about a quick service update.\nContact: Oh, okay.\nAgent: Are you still enjoying your current plan?\nContact: Mostly, though pricing is a concern.\nAgent: I understand completely. We have a flexible option that may fit better.\nContact: Send me the details and I will review with my team.',
  ]

  const callRows: {
    agentId: string
    campaignId: string
    contactId: string
    direction: string
    status: string
    outcome: string
    sentiment: string
    leadScore: number
    durationSec: number
    summary: string
    transcript: string
    createdAt: Date
  }[] = []

  for (let i = 0; i < 64; i++) {
    const agent = agents[i % 5]
    const campaign = campaigns[i % 4]
    const contact = contacts[i % contacts.length]
    const outcome = outcomes[i % outcomes.length]
    const sentiment = outcome === 'not_interested' ? 'negative' : sentiments[i % 2]
    const summary = summaries[i % summaries.length].replace('{name}', contact.name.split(' ')[0])
    const transcript = transcripts[i % transcripts.length]
      .replaceAll('{name}', contact.name.split(' ')[0])
      .replaceAll('{agent}', agent.name)
    callRows.push({
      agentId: agent.id,
      campaignId: campaign.id,
      contactId: contact.id,
      direction: i % 7 === 0 ? 'inbound' : 'outbound',
      status: outcome === 'no_answer' ? 'no_answer' : 'completed',
      outcome,
      sentiment,
      leadScore: Math.max(20, Math.min(98, contact.leadScore + ((i * 7) % 15) - 7)),
      durationSec: outcome === 'no_answer' ? 6 + (i % 5) : 95 + ((i * 37) % 400),
      summary,
      transcript,
      createdAt: d(i % 14, 8 + (i % 9), (i * 11) % 60),
    })
  }
  await db.call.createMany({ data: callRows })

  // ---------- Knowledge Base ----------
  await db.knowledgeDoc.createMany({
    data: [
      { title: 'Product Pricing Guide 2025.pdf', type: 'pdf', sizeKb: 842, chunks: 96, status: 'indexed', createdAt: d(40) },
      { title: 'Enterprise Onboarding Playbook.md', type: 'md', sizeKb: 156, chunks: 41, status: 'indexed', createdAt: d(28) },
      { title: 'Customer Support FAQ.pdf', type: 'pdf', sizeKb: 512, chunks: 73, status: 'indexed', createdAt: d(21) },
      { title: 'Compliance & Data Policy.txt', type: 'txt', sizeKb: 88, chunks: 19, status: 'indexed', createdAt: d(12) },
      { title: 'Competitor Comparison Sheet.pdf', type: 'pdf', sizeKb: 1230, chunks: 134, status: 'processing', createdAt: d(1) },
    ],
  })

  // ---------- Plans ----------
  await db.plan.createMany({
    data: [
      {
        name: 'Starter',
        priceMonthly: 49,
        priceYearly: 470,
        credits: 1000,
        tagline: 'For small teams testing AI calling',
        features: '1,000 call minutes|3 voice agents|1 phone number|CSV contact import|Email support',
        order: 1,
      },
      {
        name: 'Growth',
        priceMonthly: 149,
        priceYearly: 1430,
        credits: 5000,
        tagline: 'For scaling outbound teams',
        features: '5,000 call minutes|15 voice agents|5 phone numbers|CRM integrations|Call analytics|Priority support',
        popular: true,
        order: 2,
      },
      {
        name: 'Scale',
        priceMonthly: 399,
        priceYearly: 3830,
        credits: 15000,
        tagline: 'For high-volume operations',
        features: '15,000 call minutes|Unlimited agents|20 phone numbers|Knowledge base (RAG)|Custom voice cloning|SSO & audit logs|Dedicated success manager',
        order: 3,
      },
    ],
  })

  // ---------- Usage stats (30 days) ----------
  const usageRows = []
  for (let i = 29; i >= 0; i--) {
    const date = d(i)
    const dayCalls = 40 + ((i * 17) % 55)
    usageRows.push({
      date: date.toISOString().slice(0, 10),
      calls: dayCalls,
      minutes: Math.round(dayCalls * 2.4),
      leads: Math.round(dayCalls * 0.38),
      cost: Math.round(dayCalls * 0.18 * 100) / 100,
    })
  }
  await db.usageStat.createMany({ data: usageRows })

  console.log('Seed complete:')
  console.log(`  ${agents.length} agents, ${campaigns.length} campaigns, ${contacts.length} contacts, ${callRows.length} calls`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => db.$disconnect())
