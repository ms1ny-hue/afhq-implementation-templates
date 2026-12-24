# AI workflow cost and capacity planner

Estimate the cost of delivering an applied AI workflow before choosing a price, infrastructure limit or support model. This original standalone calculator is for a founder, developer or product owner. It does not require an API key, send inputs to a third party or call a paid service.

## How to use

1. Open `index.html` directly in your browser. Select an illustrative document-intake, appointment-routing or shipment-exception scenario, then replace every input with your own estimate or measured value.
2. Define one started workflow and what counts as a completed workflow. Enter monthly starts and expected completion rate. Specify model calls per start; use observed average token counts and your actual model's input and output rates, per million tokens.
3. Enter additional-call overhead (e.g. 10% means 1.1× the base calls, not a failure probability), proportion that needs human handling, handling minutes per affected workflow and fully loaded hourly cost.
4. Enter additional variable cost per started workflow, fixed monthly delivery costs, and your price per completed workflow. Do not put the same fee in two inputs; taxes, customer acquisition, general overhead, one-time integration costs and financing are excluded unless entered separately.
5. Enter measured peak starts per minute and end-to-end p95 service duration. Concurrent slots are a conservative planning heuristic, not a measured load-test result. Real queues, burst distributions, tool fan-out and asynchronous waits need load measurements.
6. Inspect monthly delivery contribution, break-even starts, cost per completed workflow and peak concurrency. If contribution per start is zero or negative, there is no positive-volume break-even under those inputs.
7. Download CSV with the current input assumptions and outputs. Use the downside scenario button to examine lower completion, more retries and more human intervention; replace the stress assumptions with observed ranges.

## Formula reference

- Model cost per start = calls × (1 + extra-call fraction) × (input tokens × input rate + output tokens × output rate) / 1,000,000.
- Expected human cost per start = human-handled fraction × minutes / 60 × fully loaded hourly cost.
- Variable cost per start = model + human + other variable cost.
- Completed workflows = starts × completion fraction. This is an expected count, not a promise.
- Monthly revenue = completed workflows × price per completed workflow.
- Monthly delivery contribution = revenue − variable delivery cost − fixed delivery cost. It is not company profit.
- Break-even starts = ceiling(fixed delivery cost / positive contribution per start).
- Planning concurrent slots = ceiling(peak starts/minute × p95 seconds / 60 × (1 + headroom fraction)). This is deliberately a rough sizing heuristic.

The synthetic examples are original, not benchmarks, and use assumed provider rates; no diagnosis, legal determination or regulated transaction is performed. Customer-owned production infrastructure requires provider-specific limits, security, privacy, retry controls and actual performance validation.

## Run the verification

`node test.js` uses Node's built-in assertions and synthetic cases. No package installation required.

Related resources: [Before You Build](https://agenticfinancehq.com/resources/before-you-build) · [Build Studio](https://agenticfinancehq.com/resources/build-studio) · [Applied AI deployment](https://agenticfinancehq.com/services/applied-ai-deployment)
