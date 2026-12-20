// Only send synthetic cases. Map the returned ID to a local question.
const questions = {
  access: 'Can the widest vehicle turn between rows and reach the entrance?',
  drainage: 'Where does roof runoff go during heavy rain?',
  survey: 'Which boundary measurements have been checked on site?'
}

export async function review(cases, request = fetch, env = process.env) {
  const { XAI_API_KEY: key, XAI_MODEL: model } = env
  if (!key || !model) throw new Error('Set XAI_API_KEY and XAI_MODEL for live mode')
  const response = await request('https://api.x.ai/v1/responses', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(60000),
    body: JSON.stringify({
      model, store: false,
      input: 'A grower is choosing a gap between greenhouse rows for vehicle movement. ' +
        'Pick the most relevant check before choosing. Reply with exactly one lowercase ID: ' +
        'access, drainage, or survey. Synthetic layouts in metres: ' + JSON.stringify(cases)
    })
  })
  if (!response.ok) throw new Error('xAI HTTP ' + response.status)
  const data = await response.json()
  const id = data.output?.filter(item => item.type === 'message')
    .flatMap(item => item.content).filter(part => part.type === 'output_text')
    .map(part => part.text).join(' ').trim()
  if (data.status !== 'completed' || !Object.hasOwn(questions, id))
    throw new Error('No validated question')
  return questions[id]
}
