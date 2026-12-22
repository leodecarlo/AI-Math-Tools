---
name: astra-api-cost-reporting
description: "Use whenever Astra-API makes a GPT-6.3 Astra API call, so its cost is shown in the chat."
---

# Report Astra-API call cost

After `astra_api_start` or `astra_api_continue`, use `astra_api_get` as needed until that response reaches a final status. Report the response ID, final status, and `pricing.estimated_model_usd` in the chat. Label the amount **estimated model cost (USD)**. If that field is null or missing, say that the estimate is unavailable.

For a chain with continuations, report the estimate for each distinct response ID and the sum of available estimates. Count each response only once; repeated `astra_api_get` checks are not additional model calls. If any estimate is unavailable, label the sum as partial.

The estimate covers model tokens only. State that tool and container charges are excluded and that the OpenAI Platform billing record is authoritative for the final charge. Do not present the estimate or partial sum as the complete bill.
