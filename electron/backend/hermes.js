const OpenAI = require('openai');
const { TOOL_SCHEMAS, TOOL_IMPLEMENTATIONS } = require('./tools');
const { HERMES_SYSTEM_PROMPT } = require('./system-prompt');

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const MAX_TOOL_ROUNDS = 6;

async function runHermes(userMessage, history = []) {
  const messages = [
    { role: 'system', content: HERMES_SYSTEM_PROMPT }
  ];

  if (Array.isArray(history)) {
    history.forEach(msg => {
      if ((msg.role === 'user' || msg.role === 'assistant') && typeof msg.content === 'string') {
        messages.push({ role: msg.role, content: msg.content });
      }
    });
  }

  messages.push({ role: 'user', content: userMessage });

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      max_tokens: 4096,
      tools: TOOL_SCHEMAS,
      messages,
    });

    const choice = response.choices[0];
    const message = choice.message;

    // If no tool calls, we're done
    if (!message.tool_calls || message.tool_calls.length === 0) {
      return message.content;
    }

    // Add assistant message with tool calls
    messages.push(message);

    // Execute each tool call and add results
    for (const toolCall of message.tool_calls) {
      const fn = TOOL_IMPLEMENTATIONS[toolCall.function.name];
      let result;
      try {
        const args = JSON.parse(toolCall.function.arguments);
        result = fn ? await fn(args) : { error: `unknown tool ${toolCall.function.name}` };
      } catch (err) {
        result = { error: err.message };
      }
      messages.push({
        role: 'tool',
        tool_call_id: toolCall.id,
        content: JSON.stringify(result),
      });
    }
  }

  return JSON.stringify({ type: 'error', message: 'Max tool rounds exceeded' });
}

module.exports = { runHermes };
