"use client"

interface ExperienceProps {
  fullPage?: boolean
}

const experiences = [
  {
    title: "Blockchain Developer | Fhenix Residency (Current)",
    period: "Present",
    highlights: [
      "Developed production-ready Uniswap v4 hook enabling confidential portfolio rebalancing using Fully Homomorphic Encryption (FHE)",
      "Architected and implemented 1,600+ line Solidity smart contract integrating Fhenix FHE library with Uniswap v4 hooks architecture",
      "Designed homomorphic computation system for encrypted portfolio calculations without revealing sensitive data",
      "Built comprehensive security features including reentrancy protection, MEV resistance, and encrypted timing randomization",
      "Implemented cross-pool coordination for synchronized multi-asset rebalancing across multiple Uniswap pools",
      "Developed governance integration with DAO treasury management, voting mechanisms, and compliance reporting",
      "Created extensive test suite with 28 passing tests covering privacy protection, MEV prevention, and real swap execution",
      "Optimized gas usage achieving ~655K gas for strategy creation and ~3.6M gas for rebalancing execution",
    ],
  },
  {
    title: "Smart Contract Developer | PayWithUSDC(Circle)",
    period: "Aug 2025 - Oct 2025",
    highlights: [
      "Architected and developed a gasless swap protocol on Uniswap V4, enabling users to execute token swaps without holding native blockchain tokens",
      "Implemented custom Uniswap V4 hook (CirclePaymasterHook) integrating with Circle's ERC-4337 Paymaster service for gas payments in USDC",
      "Designed and built protocol fee mechanism collecting 0.3% fees in USDC with secure fee management and withdrawal functionality",
      "Developed multiple integration contracts including CirclePaymasterIntegration, GaslessSwapRelayer, and ERC4337Integration for account abstraction",
      "Deployed and tested contracts across multiple testnets (Arbitrum Sepolia, Base Sepolia) using Foundry with comprehensive deployment scripts",
      "Implemented security best practices including OpenZeppelin's SafeERC20, ReentrancyGuard, and comprehensive input validation",
      "Created automated deployment scripts using Foundry Scripts with CREATE2 address mining and liquidity provisioning",
    ],
  },
  {
    title: "Full Stack Developer | 8BM Freight",
    period: "2024",
    highlights: [
      "Architected and developed enterprise logistics management system handling end-to-end order fulfillment and multi-department workflows",
      "Built RESTful API with Express.js serving 10,000+ daily requests with 50+ endpoints for order, payment, vehicle, and invoice management",
      "Developed React SPA with TypeScript serving 500+ daily active users with 15+ feature-rich pages including order tracking and HR management",
      "Implemented multi-level approval workflow system with role-based access control supporting Sales, Operations, Finance, and HR departments",
      "Created comprehensive order management with multi-location support, real-time status tracking, and automated email notifications",
      "Built secure JWT authentication system and integrated Stripe API for payment processing across departments",
      "Developed vehicle and driver management system with image upload, fleet tracking, and assignment workflows",
      "Designed MongoDB schemas with Mongoose for 11+ models with complex relationships; optimized queries reducing query time by 40%",
    ],
  },
  {
    title: "Full Stack Developer | Blockchain Innovation Hub",
    period: "Oct 2023 - Dec 2025",
    highlights: [
      "Designed P2P trading UI/UX dashboard with seamless user flows",
      "Integrated blockchain smart contracts with custom React hooks",
      "Developed marketplace UI with Stripe payment integration",
      "Built RESTful APIs handling 10,000+ daily requests",
      "Deployed applications using Docker & AWS",
      "Instructed students on ReactJS, NextJS, Tailwind CSS",
    ],
  },
  {
    title: "Frontend Engineer | HNG Internship",
    period: "Oct 2023 - Nov 2023",
    highlights: [
      "Created Chrome extension using Manifest & Chrome Tabs API",
      "Developed assessment LMS platform for 3,000+ users",
      "Implemented drag-and-drop functionality",
      "Conducted usability testing & gathered user feedback",
    ],
  },
  {
    title: "Full Stack Blockchain Engineer | Play 2 Learn",
    period: "Jan 2023 - Mar 2023",
    highlights: [
      "Designed user-friendly blockchain interfaces",
      "Developed backend marketplace microservices",
      "Integrated Paystack payment system",
      "Conducted feasibility research for scaling",
    ],
  },
  {
    title: "Backend Developer | MKAN",
    period: "Jun 2022 - Dec 2023",
    highlights: [
      "Wrote optimized Solidity code for Web3 projects",
      "Developed performance-optimized hooks (45% improvement)",
      "Built RESTful API for staff accreditation",
      "Developed Chrome screen recording extension",
    ],
  },
]

export default function Experience({ fullPage }: ExperienceProps) {
  const itemsToShow = fullPage ? experiences : experiences.slice(0, 4)

  return (
    <section id="experience" className={`${fullPage ? "py-20" : "py-20"} px-6 bg-background`}>
      <div className={`${fullPage ? "max-w-5xl" : "max-w-4xl"} mx-auto`}>
        <h2 className={`${fullPage ? "text-4xl" : "text-3xl"} font-bold mb-16`}>Experience</h2>

        <div className="space-y-8">
          {itemsToShow.map((exp, idx) => (
            <div
              key={idx}
              className="pb-8 border-b border-border last:border-b-0 hover:bg-card/50 p-6 rounded-lg transition-all duration-300 hover:border-primary/30 stagger-item hover:-translate-x-1"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                <h3 className="text-xl font-semibold text-primary hover:text-accent transition-colors duration-300">
                  {exp.title}
                </h3>
                <span className="text-sm text-muted-foreground md:text-right">{exp.period}</span>
              </div>

              <ul className="space-y-2">
                {exp.highlights.map((highlight, i) => (
                  <li
                    key={i}
                    className="text-muted-foreground flex gap-3 hover:text-foreground transition-colors duration-200 group"
                  >
                    <span className="text-primary font-bold mt-1 group-hover:text-accent group-hover:scale-125 transition-all duration-300">
                      →
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
