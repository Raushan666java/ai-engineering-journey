---
id: 11-observability-debugging
slug: /ai-agent-engineer/agentic-ai-book/11-observability-debugging
title: "Observability & Debugging Agents"
sidebar_label: "Observability & Debugging Agents"
sidebar_position: 12
description: "A traditional bug: you can step through deterministic code and know exactly why line 47 produced the wrong output. An agent bug: the model made a"
---
## 11.1 Why This Is Harder Than Debugging Normal Code

A traditional bug: you can step through deterministic code and know exactly why line 47 produced the wrong output. An agent bug: the model made a *reasoning decision* that led to a wrong tool call — the "why" lives inside a non-deterministic model's output, not in code you wrote. You can't set a breakpoint inside an LLM's reasoning.

Use an execution trace to reconstruct the model calls, tool calls, and state changes your application can observe. Record the minimum data needed to diagnose failures.

## 11.2 What to Log, At Minimum

For every agent run, persist:
- The request type and schema version
- For each model call: model, prompt version, token counts, latency, and outcome
- For each tool call: tool name, outcome, latency, and a sanitized error category
- The final outcome and total elapsed time
- A run ID / trace ID tying it all together

```python
from time import perf_counter

def logged_tool_executor(name, input_data, trace_id):
    start = perf_counter()
    status = "error"
    error_type = None
    try:
        result = execute_tool(name, input_data)
    except Exception as exc:
        error_type = type(exc).__name__
        raise
    else:
        status = "success"
        return result
    finally:
        try:
            emit_tool_metric(
                trace_id=trace_id,
                tool=name,
                status=status,
                error_type=error_type,
                latency_ms=round((perf_counter() - start) * 1000, 1),
            )
        except Exception:
            # Losing a metric must not change the tool's result or error.
            pass
```

## 11.3 Tools for This

- **LangSmith** (LangChain's tracing product) — plugs directly into LangGraph, gives you a visual trace of every node, tool call, and LLM call per run with minimal setup. Good starting point.
- **Roll-your-own** — a `agent_logs` table in Postgres (you already run this kind of infra) is entirely sufficient for a single-team production system, and gives you full control to build custom dashboards (e.g., "which tool fails most often," "average iterations per task type").

## 11.4 The Debugging Workflow in Practice

Find the trace by `trace_id` and identify the first step where the observed outcome differs from the expected one. A wrong tool choice suggests reviewing tool definitions. A correct tool call followed by a timeout points toward the dependency or timeout policy. A valid tool response followed by a wrong answer calls for checking how the application presents the response to the model.

### Practice: Diagnose a slow answer

A support request takes 2.1 seconds. The trace records 320 ms for the model's first call, 1,500 ms for a failed order lookup, and 280 ms for the final model call. Which step would you investigate first? The lookup accounts for about 71% of the elapsed time. Check whether it reached its timeout and reproduce the dependency failure with a test double. Verify that the application returns a useful fallback in that case. In the example above, `emit_tool_metric` represents a best-effort telemetry sink that must avoid masking the original error if logging fails.

---

