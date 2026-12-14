export const lessons = [
  ['python', 'Python foundations', 'Run the Python basics lab and explain how its data structures model the input.', 'l00_python_basics.py'],
  ['agent', 'Build an agent loop', 'Trace one tool call from model output through dispatch and back to the model.', 'l01_agent_loop.py'],
  ['tools', 'Define a tool schema', 'Identify the required arguments and explain where invalid input is rejected.', 'l02_tool_schema.py'],
  ['llm', 'Call an LLM', 'Run a model call and record the response and usage for the same input twice.', 'l03_llm_calls.py'],
  ['eval', 'Evaluate an agent', 'Run the evaluation lab and describe one failure the checks catch.', 'l04_eval.py'],
  ['rag', 'Retrieve supporting context', 'Trace a query through retrieval and inspect the returned context.', 'l05_rag.py'],
  ['guardrails', 'Add agent guardrails', 'Run the guardrails lab and identify where unsafe input is rejected.', 'l06_guardrails.py'],
].map(([id, title, objective, filename]) => ({ id, title, objective, filename }));
