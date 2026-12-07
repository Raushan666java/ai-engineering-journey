---
id: 13-evaluation
slug: /ai-agent-engineer/agentic-ai-book/13-evaluation
title: "Evaluation — How to Know Your Agent Actually Works"
sidebar_label: "Evaluation — How to Know Your Agent Actually Works"
sidebar_position: 14
description: "Non-determinism (Chapter 2.3) means an agent that worked correctly on your test run might behave differently on the next one, or after you tweak a prompt"
---

## 13.1 Why "It Worked When I Tried It" Isn't Enough

Non-determinism (Chapter 2.3) means an agent that worked correctly on your test run might behave differently on the next one, or after you tweak a prompt. Without systematic evaluation, every prompt change is a guess about whether you made things better or worse.

## 13.2 Build a Task Test Set

Collect (or write) 20-50 realistic tasks the agent should handle, each with a way to check success:

```python
test_cases = [
    {
        "input": "Check if order 4521 is overdue and notify the customer if so",
        "expected_tool_calls": ["get_order_status", "calculate_days_overdue"],
        "success_criteria": lambda output: "overdue" in output.lower() or "on time" in output.lower()
    },
    {
        "input": "What's your refund policy?",
        "expected_tool_calls": ["search_product_docs"],
        "success_criteria": lambda output: len(output) > 20  # or an LLM-judge check
    },
]
```

## 13.3 Two Levels of Evaluation

- **Trajectory evaluation** — did the agent take the *right sequence of actions* (called the correct tools, in a sensible order)? This catches "right answer, wrong/wasteful process" bugs (e.g., an agent that gets the correct final answer but only after 8 unnecessary tool calls, silently burning cost every time it runs in production).
- **Outcome evaluation** — was the *final answer* correct/acceptable? Simple checks (string matching, structured output validation) where possible; for open-ended text, use an **LLM-as-judge** — a separate model call that scores the output against criteria.

```python
def llm_judge(output, criteria):
    judge_response = client.messages.create(
        model="claude-sonnet-4-6", max_tokens=10,
        messages=[{"role": "user", "content":
            f"Output: {output}\n\nCriteria: {criteria}\n\nDoes the output satisfy the criteria? Answer YES or NO only."}]
    )
    return judge_response.content[0].text.strip().upper() == "YES"
```

## 13.4 Run the Test Set on Every Meaningful Change

Any time you change the system prompt, a tool description, or swap frameworks, rerun the full test set and compare pass rates before/after. This is the agentic equivalent of a unit test suite — treat it with the same seriousness, even though the underlying checks are fuzzier than traditional assertions.

## 13.5 Worked Example: Score an Order Lookup

Suppose the fixture for order `4521` says that it was due three days ago and remains undelivered. The test checks the structured result, the order ID passed to the lookup, and whether the run caused an unexpected side effect. A sentence such as “this is not overdue” would pass a keyword test but fail the structured result check.

```python
def score_overdue_order(result, tool_calls):
    looked_up_right_order = any(
        call["name"] == "get_order_status" and call.get("order_id") == "4521"
        for call in tool_calls
    )
    sent_notification = any(call["name"] == "send_notification" for call in tool_calls)
    return looked_up_right_order and result.get("overdue") is True and not sent_notification

calls = [{"name": "get_order_status", "order_id": "4521"}]
assert score_overdue_order({"overdue": True}, calls)
assert not score_overdue_order({"overdue": False}, calls)
assert not score_overdue_order({"overdue": True}, calls + [{"name": "send_notification"}])
```

Keep outcome and trajectory scores separately when publishing results. If three runs each evaluate 20 cases and pass 18, 16, and 17, the mean pass rate is 85%, and the worst run is 80%. Compare the same fixtures against the previous version and inspect any newly failing cases. If you use a model to judge open-ended answers, first check its decisions against a small set scored by a human.

### Practice and answer check

Add cases for a delivered order, an unknown order ID, and a timeout. What should the agent report if the lookup times out? It should report that the status is unavailable and avoid making a delivery claim. Your test should distinguish this case from both overdue and on-time outcomes.

## 13.6 Milestone Project for This Chapter

Write a 15-20 case test set for your ApexERP support agent (mix of billing, technical, sales queries), with trajectory checks (right tools called) and an LLM-judge outcome check. Run it, note the pass rate, then deliberately worsen one tool description and rerun — confirm the test set catches the regression.

---

