# AFHQ implementation template library

Seven original resources for building, delivering and commercializing software. Each has a realistic filled example, boundaries, and implementation guidance. All examples are synthetic and no account credentials are needed.

[Open the interactive template catalog](https://ms1ny-hue.github.io/afhq-implementation-templates/).

| Template | Outcome | Format | Companion guide |
|---|---|---|---|
| AI workflow cost and capacity planner | Price delivery, quantify handling cost and estimate concurrent slots | [Interactive](deployment-economics/index.html) / [ZIP](deployment-economics.zip) | [Before You Build](https://agenticfinancehq.com/resources/before-you-build) |
| Agent tool contract | Define authorized tool scope, structured tool results and evidence-backed responses | [JSON](engineering/tool-contract.json) / [engineering bundle](engineering.zip) | [Agent harness engineering](https://agenticfinancehq.com/resources/ai-agent-harness-engineering) |
| SQL-to-review contract | Select consented museum workshop follow-ups using explicit as-of rules; never dispatch | [JSON](engineering/sql-review.json) / [SQL](engineering/review.sql) | [Agentic SQL](https://agenticfinancehq.com/resources/agentic-sql) |
| Feature integration handoff | Specify states, role boundaries, idempotency and outbox records for a museum loan | [JSON](engineering/app-handoff.json) / [engineering bundle](engineering.zip) | [How to Build an App](https://agenticfinancehq.com/resources/how-to-build-an-app) |
| Buyer trigger to pilot | Define a real trigger, buyer, comparable baseline and measurable pilot | [XLSX](commercial/buyer-trigger-to-pilot.xlsx) | [Builder Opportunities](https://agenticfinancehq.com/resources/builder-opportunities) |
| Partner vs. direct economics | Compare cash contribution and partner break-even over an equivalent period | [XLSX](commercial/partner-vs-direct-economics.xlsx) | [Sales Hire or Channel Partner](https://agenticfinancehq.com/resources/sales-hire-or-channel-partner) |
| First-customer offer scoreboard | Bound the offer, calculate a price floor and evaluate actual acceptance | [XLSX](commercial/first-customer-offer-scoreboard.xlsx) | [Find Your First Customers With AI](https://agenticfinancehq.com/resources/how-agentic-gtm-companies-work) |

## Verification

- The engineering bundle includes a standard-library Python validator that runs three positive and three deliberate-negative cases.
- The cost/capacity planner has 21 Node.js arithmetic, boundary and example checks. Browser validation covered scenario recalculation and CSV export.
- The three workbook files were independently recalculated in LibreOffice with 13 numeric/text formula checks. Editable inputs are highlighted; examples are identified as synthetic.

The templates are independent educational resources, not legal advice, live customer results, production certification or a guarantee of revenue. Use customer-specific requirements and measured results before deploying.

Explore [AFHQ Build Studio](https://agenticfinancehq.com/resources/build-studio), the [Build Notes](https://agenticfinancehq.com/resources/build-notes) and [Agent Skills & MCP](https://agenticfinancehq.com/resources/agent-skills).
