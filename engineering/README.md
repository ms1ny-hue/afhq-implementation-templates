# Three engineering handoffs you can run locally

`python3 validate.py` runs three filled examples and three intentionally failing variants. No packages, services, credentials, or writes to external systems. These are implementation artifacts and executable examples, not production security certification.

## 1. Agent tool contract: answer a library hold question

Pair with https://agenticfinancehq.com/resources/ai-agent-harness-engineering. Open `tool-contract.json`: policy describes allowed role, tool, result fields, statuses, and call budget. Trusted context comes from the application, never from the model. Requests contain only the hold ID, and the reply cites the row actually read. The filled outcome is "ready", supported by hold-42; a request for hold-99 is rejected.

Adapt it by replacing the role and resource IDs from your authorization model. Define allowed tool arguments and a small response vocabulary. Put the ownership check before dispatch, enforce the call budget in the runner, and validate tool output before accepting the application response. Specify a separate abstention response for missing or unauthorized evidence; never reveal whether a resource outside the caller's scope exists. The fixture checks one call, ownership, result contract, and fidelity of the final answer; it does not test your deployed authorization service or multi-call budget.

## 2. SQL-to-review contract: select museum workshop follow-ups

Pair with https://agenticfinancehq.com/resources/agentic-sql. Unlike the Stripe Sigma checklist, the included `review.sql` and `sql-review.json` make an executable read-only candidate selection. One row per member, two distinct attended events minimum, strict as-of cutoff, and an application-maintained contact preference. In the fixture m1 is eligible; m2 opted out; m3 has a second event exactly at the excluded boundary. No outreach occurs.

Adapt by stating the entity grain, stable event key, timezone, cutoff rule, and eligibility source. Keep review selection separate from delivery. In a real outbox require a named reviewer to approve an exported candidate snapshot; recheck contact preference before sending and deduplicate by campaign plus member. Store the immutable cutoff and selection version with the approval. SQLite runs read-only after setup; this is not a sandbox for arbitrary or untrusted SQL. Before introducing real data, confirm that permission enforcement and output access belong to the application rather than trusting the query alone.

## 3. Feature integration handoff: museum loan request

Pair with https://agenticfinancehq.com/resources/how-to-build-an-app. Adapt `app-handoff.json` by replacing the system boundaries and the list of from-state, command, to-state and allowed role. The worked example submits a loan request, retries it, rejects approval from a curator, then accepts approval from lending staff. Exactly two events enter the outbox. Reusing an accepted event key for a different action fails the check.

Connect the actual database transaction to both state change and outbox insert. Use a uniqueness constraint for accepted event keys, compare stored payload on replay, and use version checks when concurrent edits can conflict. Let the notification worker consume the outbox separately; design its retry and deduplication. Launch with the feature off; rollback stops new submissions without erasing the decision history. Add your actual storage adapter and concurrent request checks before treating the fixture as implementation evidence.
