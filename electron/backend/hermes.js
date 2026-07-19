const OpenAI = require('openai');
const { TOOL_SCHEMAS, TOOL_IMPLEMENTATIONS } = require('./tools');
const { HERMES_SYSTEM_PROMPT } = require('./system-prompt');

const MAX_TOOL_ROUNDS = 6;

async function runHermes(userMessage, history = []) {
  // Initialize both clients
  const hermesClient = new OpenAI({ 
    baseURL: 'http://localhost:8642/v1',
    apiKey: process.env.HERMES_LOCAL_KEY || 'local-key',
    maxRetries: 0 // Fail fast if local daemon is offline
  });

  const openaiClient = new OpenAI({ 
    apiKey: process.env.OPENAI_API_KEY 
  });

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

  let activeClient = hermesClient;
  let activeModel = 'hermes-agent';
  let usingFallback = false;

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    let response;
    try {
      response = await activeClient.chat.completions.create({
        model: activeModel,
        max_tokens: 4096,
        tools: TOOL_SCHEMAS,
        messages,
      });
    } catch (err) {
      // If the local Hermes server is offline or fails, fallback to OpenAI instantly
      if (!usingFallback) {
        console.warn('Hermes local agent offline or errored, falling back to OpenAI cloud (GPT-4o)...');
        activeClient = openaiClient;
        activeModel = 'gpt-4o';
        usingFallback = true;
        
        // Retry with OpenAI
        response = await activeClient.chat.completions.create({
          model: activeModel,
          max_tokens: 4096,
          tools: TOOL_SCHEMAS,
          messages,
        });
      } else {
        throw err;
      }
    }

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
