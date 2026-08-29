import agenticBank from './agentic-ai-questions.json'

export type Question = { prompt: string; code?: string; options: string[]; answer: number; explanation: string }

const python: Question[] = [
  { prompt: 'What value is stored in result?', code: 'def add_one(x):\n    return x + 1\n\nresult = add_one(5)', options: ['5', '6', 'x + 1', 'Nothing'], answer: 1, explanation: 'The function returns 6, and that returned value is assigned to result.' },
  { prompt: 'Which value does this dictionary lookup return?', code: 'payload = {"case_id": "case_01"}\ncase_id = payload["case_id"]', options: ['payload', 'case_id', 'case_01', 'A KeyError'], answer: 2, explanation: 'The key case_id exists, so Python returns its stored string value case_01.' },
  { prompt: 'What happens first?', code: 'response = invoke_agent(build_payload(case))', options: ['response is assigned', 'build_payload is called', 'invoke_agent returns', 'The response is printed'], answer: 1, explanation: 'Nested calls run inside out: build_payload(case) runs before invoke_agent receives its result.' },
  { prompt: 'What does .get help you avoid?', code: 'decision = result.get("decision")', options: ['A missing-key crash', 'A network error', 'A syntax error', 'A loop'], answer: 0, explanation: '.get returns None when the key is missing instead of raising KeyError.' },
  { prompt: 'What does a function without return produce?', options: ['0', 'False', 'None', 'An exception'], answer: 2, explanation: 'Python functions without an explicit return finish with None.' },
]
const engineering: Question[] = [
  { prompt: 'What does git add do?', options: ['Uploads code', 'Stages changes', 'Creates a branch', 'Deletes a file'], answer: 1, explanation: 'git add places selected changes in the staging area for the next commit.' },
  { prompt: 'Which command shows the working directory?', options: ['ls', 'pwd', 'cd', 'mkdir'], answer: 1, explanation: 'pwd prints the current working directory.' },
  { prompt: 'Why use a virtual environment?', options: ['To speed up Python', 'To isolate dependencies', 'To deploy AWS', 'To encrypt a repository'], answer: 1, explanation: 'A virtual environment keeps one project’s packages separate from another’s.' },
  { prompt: 'What does HTTP 403 usually mean?', options: ['Success', 'Not found', 'Permission denied', 'Server error'], answer: 2, explanation: '403 means the server understood the request but refused authorization.' },
  { prompt: 'Why mock an agent client in a unit test?', options: ['To call production faster', 'To test without an external service', 'To hide errors', 'To change credentials'], answer: 1, explanation: 'Mocks let tests verify local behavior without invoking AWS or an LLM runtime.' },
]
const aws: Question[] = [
  { prompt: 'What does boto3.Session represent?', code: 'session = boto3.Session(region_name="us-east-1")', options: ['A deployed agent', 'AWS configuration and credentials context', 'A Terraform plan', 'A JSON payload'], answer: 1, explanation: 'A Session holds the context used to create service clients, including region and credentials.' },
  { prompt: 'What does this method call require first?', code: 'client = session.client("bedrock-agentcore")', options: ['A Session object', 'A CloudWatch log', 'A Terraform apply', 'A Git commit'], answer: 0, explanation: 'session must already refer to a Session object before its client method can be called.' },
  { prompt: 'Which IAM question identifies the caller?', options: ['What action?', 'On which resource?', 'Who made the request?', 'Which region?'], answer: 2, explanation: 'Access debugging starts by identifying the identity or role making the request.' },
  { prompt: 'What does terraform plan do?', options: ['Changes infrastructure', 'Shows proposed changes', 'Deletes state', 'Creates credentials'], answer: 1, explanation: 'plan previews the creates, updates, and destroys before apply changes anything.' },
  { prompt: 'Where would you inspect runtime logs?', options: ['CloudWatch', 'Git history', 'requirements.txt', 'A virtual environment'], answer: 0, explanation: 'CloudWatch collects and displays application and runtime logs.' },
]
const agentic: Question[] = [
  { prompt: 'What is tool calling?', options: ['The model changing Python syntax', 'The model requesting a defined external action', 'A Git operation', 'An IAM policy'], answer: 1, explanation: 'Tool calling lets an LLM request a structured action that the application executes.' },
  { prompt: 'What does MCP help standardize?', options: ['Python indentation', 'Connections between agents and tools', 'AWS account IDs', 'Terraform state'], answer: 1, explanation: 'Model Context Protocol provides a standard way for models and clients to connect with tools and context.' },
  { prompt: 'What is an evaluation case?', options: ['A production credential', 'A known input with an expected outcome', 'A log group', 'A Git branch'], answer: 1, explanation: 'Evaluation cases let you measure an agent against repeatable, known scenarios.' },
  { prompt: 'What is LLM-as-a-judge used for?', options: ['Deploying an agent', 'Scoring an output against criteria', 'Creating an IAM role', 'Parsing JSON'], answer: 1, explanation: 'A judge model can score responses using a rubric when deterministic checks are not enough.' },
  { prompt: 'What does a trace connect?', options: ['Only errors', 'Related spans across one request', 'Git commits', 'Terraform modules'], answer: 1, explanation: 'A trace groups spans so you can follow one request through an agent system.' },
]

export function questionsFor(topic: string): Question[] {
  const awsTopics = ['AWS', 'IAM', 'Terraform', 'ARNs', 'Regions', 'Credentials']
  const agentTopics = ['LLM', 'Prompts', 'Tokens', 'Context', 'Tool', 'Agent', 'MCP', 'Evaluation', 'Trace', 'OpenTelemetry', 'Orchestration']
  const engineeringTopics = ['Git', 'Files', 'Running', 'Virtual', 'Packages', 'Project', 'API', 'HTTP', 'Request', 'Response', 'Authentication', 'Environment', 'Config', 'Logging', 'Unit', 'Mocking']
  const importedTopic = agenticBank.topics[topic as keyof typeof agenticBank.topics]
  if (importedTopic) return importedTopic.map(question => ({
    prompt: question.question,
    code: question.code ?? undefined,
    options: question.options.map(option => option.text),
    answer: question.options.findIndex(option => option.id === question.correctOptionId),
    explanation: question.feedback[question.correctOptionId as keyof typeof question.feedback],
  }))
  const bank = awsTopics.some(item => topic.includes(item)) ? aws : agentTopics.some(item => topic.includes(item)) ? agentic : engineeringTopics.some(item => topic.includes(item)) ? engineering : python
  const first = bank[0]
  const lesson = [
    { ...first, prompt: `For ${topic}, ${first.prompt.charAt(0).toLowerCase()}${first.prompt.slice(1)}` },
    { ...bank[1], prompt: `In a ${topic} workflow, ${bank[1].prompt.charAt(0).toLowerCase()}${bank[1].prompt.slice(1)}` },
    { ...bank[2], prompt: `When working with ${topic}, ${bank[2].prompt.charAt(0).toLowerCase()}${bank[2].prompt.slice(1)}` },
    { ...bank[3], prompt: `Which practice is most useful for ${topic}?` },
    { ...bank[4], prompt: `What is the correct mental model for ${topic}?` },
  ]
  return lesson
}
