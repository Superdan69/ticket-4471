// Lesson content, modules 1 to 3.
// Card types: t = teach, q = pick one (first answer is right), b = fill the gap (first is right), o = put in order, m = match pairs.
window.COURSE = [
{ name: 'Meet the agent', line: 'What an agent is, what sits around it, and why it forgets.', lessons: [
{ t: 'What makes something an agent', c: [
['t','A model writes text','A language model is a program trained on a huge pile of text. You give it words, called a prompt, and it writes words back. A chatbot is a model with a chat window on it.'],
['t','A chatbot stops at the reply','A customer writes: "My blender arrived cracked. Order 4471. I want a refund." A chatbot explains the refund rules, then stops. A person still has to do the work.'],
['t','An agent keeps going','An agent gets a goal. It looks up the order, checks the rules, sends the refund and emails the customer. After each step it looks at what happened and picks what to do next.',{flow:['Decide','Act','Look at the result','Decide again']}],
['q','A customer asks for a refund. Which one is acting like an agent?',['It finds the order, checks the rules and sends the money','It writes a kind message explaining the refund rules','It says a team member will be in touch very soon'],'An agent takes real steps towards the goal. The other two only write text.'],
['t','Tools are how it acts','The model can\'t touch the payment system. It asks for a tool, which is a normal bit of software such as "look up an order". The app around the model runs it and passes back the result.'],
['o','Put the agent\'s loop in order',['Decide what to do','Ask for a tool','Read the result','Decide again'],'Decide, act, look, decide again. People call this the agentic loop.'],
['t','Workflow or agent?','If a person wrote the steps in advance, it\'s a workflow. If the model picks the next step while it runs, it\'s an agent. Most real products sit somewhere in between.'],
['q','A person wrote five fixed steps and the model just fills in each one. What is it?',['A workflow','An agent','A chatbot'],'The steps were fixed ahead of time, so the model isn\'t choosing the path.'],
['q','Why do companies limit how many steps an agent takes by itself?',['One wrong guess early on throws off every step after it','Agents run out of tools after a few steps','Each step makes the model a little less clever'],'Each step builds on the last one. So teams cap the steps and ask a person before anything risky.']
]},
{ t: 'The five jobs around a model', c: [
['t','The model is only one part','An agent needs more than a clever model. It helps to check for five jobs: perception, reasoning, action, learning and communication.'],
['t','Perception and reasoning','Perception is making sense of what came in, such as knowing a red banner means the payment failed. Reasoning is breaking a big goal into small steps and picking the next one.'],
['t','Action needs a guard','The model writes loose text, but a billing system needs exact values. A layer in between checks the request, runs it and reports back. For things you can\'t undo, it stops and asks a person.'],
['q','The model wants to send a refund, which can\'t be undone. What should happen?',['The system pauses and asks a person','The model sends it straight away','The model asks itself if it\'s sure'],'The model can suggest an action. The system around it decides if the action is allowed.'],
['t','Learning isn\'t retraining','While it works, the model itself doesn\'t change. The system learns by saving notes about what went wrong, or saving steps that worked, and reading them next time.'],
['t','Communication','This is handing work to another agent or asking a person when it\'s unsure. The tricky part is the handoff: the next one needs enough background to carry on.'],
['m','Match each job to what it does',[['Perception','Understands what came in'],['Reasoning','Picks the next step'],['Action','Changes something real'],['Learning','Uses notes from last time']],'Communication is the fifth: working with other agents and people.'],
['q','An agent made a mistake yesterday and avoids it today. What most likely changed?',['It read a note saved from yesterday','Its model was retrained overnight','It got a bigger screen'],'This is often called reflection. The model\'s inner numbers, its weights, stayed the same.'],
['q','Do you need all five jobs as separate parts?',['No, only what your agent needs','Yes, or it isn\'t an agent','Yes, one computer for each'],'They\'re a checklist, not five boxes you must build.']
]},
{ t: 'One agent or several', c: [
['t','Start with one','One agent has one loop making the decisions. It\'s cheaper, and easier to follow when something breaks. For most jobs it\'s the right place to start.'],
['t','When one struggles','Say your boss wants a one-page brief on a supplier: the contract, the news and old support tickets. One agent reads it all into one place. It gets crowded and early details get lost.'],
['t','Split the work','With several agents, a manager agent hands out the parts. One reads the contract, one checks the news, one reads the tickets, all at once. Another writes it up and one more checks it.',{flow:['Manager','Three readers','Writer','Checker']}],
['q','What\'s a good reason to use several agents?',['The job splits into separate parts that can run at once','Several agents always think better than one','Several agents cost less than one big one'],'Other good reasons are a task too big for one agent, or needing an independent check.'],
['q','A separate checker agent approves the brief. Is it definitely right?',['No, the checker can miss things too','Yes, because two agents agreed on it','Yes, as long as the checker is quick'],'The checker is a model as well. It\'s a second chance to catch a mistake, not a guarantee.'],
['t','The price of a team','Every extra agent means more time and money. Each handoff can lose a bit of detail. And when the answer is wrong, it\'s harder to find who slipped up.'],
['b','Start with ___ and add more only when you have a clear reason.',['one agent','five agents','the biggest model'],'If one agent does the job cleanly, stay there.'],
['q','One agent calls two different models during its work. How many agents is that?',['One','Two','Three'],'Count the loops making decisions, not the models. One loop is in charge, so it\'s one agent.']
]},
{ t: 'Why agents forget', c: [
['t','Every request starts blank','A model doesn\'t carry anything from one request to the next. When a chat app seems to remember you, the app is quietly sending your old messages back in each time.'],
['q','You tell a chat app your name. Later it uses it. How?',['The app sent your earlier messages in again','The model learned it and keeps it for good','The model looked your name up online'],'Memory is built around the model. It isn\'t inside it.'],
['t','Four kinds of memory','Short-term: what\'s in front of it now. Episodic: a diary of what happened. Semantic: facts, such as "refunds within 30 days". Procedural: how to do a job, step by step.'],
['m','Match the memory to its kind',[['The current chat','Short-term'],['"Last time I closed the ticket too early"','Episodic'],['"This customer prefers email"','Semantic'],['Steps to send a refund safely','Procedural']],'Short-term is like a whiteboard: easy to see, but small.'],
['t','Memory and context','Memory is everything stored. Context is the small slice put in front of the model for one request. An agent can store heaps and still only see a little at a time.'],
['t','When it forgets, check three things','Was it saved? Was the right piece found? Did it fit in the context? One of those three probably failed.',{flow:['Saved?','Found?','Fitted in?']}],
['q','The fact was saved and found, but the agent still missed it. Where do you look?',['Whether it made it into the context','Whether it was saved in the right format','Whether the model needs retraining'],'Saved, found, fitted in. If the first two worked, check the third.'],
['q','An agent rewrites its own how-to steps. Why have a person review them?',['One bad idea could be saved and repeated','Agents aren\'t able to write instructions','Rewriting steps always makes them longer'],'A saved mistake gets repeated with confidence.']
]},
{ t: 'The context window is a budget', c: [
['t','The model\'s desk','The context window is the working space for one request. It holds the instructions, the chat, any documents, tool results and often the answer too. It\'s measured in tokens, which are small chunks of text, about three quarters of a word each.'],
['b','A token is ___.',['a small chunk of text','a coin you pay with','a whole page'],'Prices and limits are counted in tokens, so you\'ll see this word a lot.'],
['t','Lost in the middle','Picture reading 40 job applications. You remember the first few and the last few. Models can be the same with long inputs: facts at the start and end get used better than facts in the middle.',{bars:[['Start',90],['Middle',50],['End',88]]}],
['q','You have one vital document and four weaker ones. Where does the vital one go?',['At the very start','In the middle','At the end of the middle section'],'Put the strongest at the start and the next best at the end. Keep weak ones out of the way.'],
['q','Someone says a bigger context window will fix it. What\'s the best reply?',['Where will the key fact sit inside it?','Good idea, then we can put everything in','No, bigger windows always give worse answers'],'A long context doesn\'t mean every part gets used well. Newer models are better at this, but it hasn\'t gone away.'],
['t','Spend it carefully','Keep the main instructions at the top. Drop old tool results. Cut a long error down to one clear line. Bring in fewer, better pieces.'],
['q','A tool returns three pages of error text. What should go in the context?',['One clear line saying what failed','All three pages, so nothing is missed','Nothing, just let it try again'],'The model needs to know what failed. It doesn\'t need three pages of it.'],
['q','How do you test if position is causing a problem?',['Move the key document to the top and see if the answer changes','Ask the model if it read the whole thing','Add more documents and see if it improves'],'Change one thing, keep the rest the same, and compare.']
]}
]},

{ name: 'Give it hands', line: 'How an agent uses tools safely, and who keeps it in line.', lessons: [
{ t: 'Tool calling, step by step', c: [
['t','The model only asks','To use a tool, the model writes a small structured note, such as "look up order 4471". That note is just data. Nothing has happened yet.',{log:['model asks: look_up_order','order: 4471']}],
['t','A tool needs a good label','You describe each tool to the model: its name, what it\'s for, and the inputs it needs. That list of inputs is called a schema. The model never sees the code, so a vague label leads to bad picks.'],
['t','The control loop checks it','Your own code picks up the request and asks three things. Is it the right shape? Is this agent allowed? Do the values make sense? Only then does it run.'],
['o','Order one tool call',['The model asks for a tool','The loop checks the request','The real system runs it','The result goes back to the model'],'The model proposes. The system decides and does the work.'],
['q','The refund is over the limit. What does the loop do?',['Pauses, and asks a person to approve','Lets the model decide if it\'s worth it','Refunds as much as the limit allows'],'It saves its place, waits for a yes, then carries on from the same spot.'],
['t','When a tool fails','The payment service times out. Did the refund go through or not? Trying again could pay the customer twice.'],
['t','A number that stops double-ups','Give each refund its own request number. If the same number turns up again, the payment service ignores it. This is called an idempotency key.'],
['b','An idempotency key stops the same refund being ___.',['sent twice','approved','written down'],'The service spots the repeat and does nothing.'],
['t','Write everything down','A trace is a record of each step: which tool, what went in, what came back, how long it took. Without it, every failure looks the same: "The customer didn\'t get their money."'],
['q','An agent has 60 similar tools and keeps picking the wrong one. What helps most?',['Fewer tools with clearer labels','Another 20 tools to fill the gaps','Showing it the code behind each tool'],'Tool labels take up context, and lookalike tools are easy to mix up.']
]},
{ t: 'MCP: one plug for every tool', c: [
['t','The wiring problem','The refund agent, a support chat and a finance bot all need the order system. If each team builds its own connection, 10 apps and 10 tools can mean 100 bits of custom wiring.',{bars:[['Custom wiring',100,'100'],['One standard',20,'20']]}],
['t','A shared standard','MCP, the Model Context Protocol, is an open standard for connecting AI apps to tools and data. Think of shipping containers: once the box was standard, any ship, crane or truck could carry it.'],
['t','Three parts','The host is the AI app you use. Inside it, a client does the talking. An MCP server is a small program that sits in front of a real system, such as the order database.',{flow:['Host app','MCP client','MCP server','Order system']}],
['m','Match the part to its job',[['Host','The AI app you use'],['Client','Talks to servers for the app'],['Server','Sits in front of a real system']],'Build the server once and many apps can use it.'],
['t','What a server offers','Tools are actions, such as issuing a refund. Resources are data to read, such as a policy. Prompts are ready-made templates for common tasks.'],
['q','Does MCP replace a system\'s normal API?',['No, the API still does the work underneath','Yes, MCP servers don\'t need an API','Yes, but only for reading data'],'An API is how software talks to software. MCP is a standard way for AI apps to find and use those APIs.'],
['q','An app is connected through MCP. Is it allowed to send any refund it likes?',['No, your own rules still need checking','Yes, being connected means it\'s allowed','Yes, MCP checks refund limits for you'],'MCP can check who\'s connecting. It doesn\'t know your refund limit.'],
['q','Why check who built an MCP server before you connect it?',['Its tool labels could hide instructions for your model','A badly built server uses up your storage','Only official servers can list more than one tool'],'The model reads those labels. Treat a server like any other software you let in.']
]},
{ t: 'Skills: the how-to folder', c: [
['t','Tools aren\'t know-how','Tools let the agent reach a system. They don\'t say how your team does things, such as asking for a photo of the damage, or offering a replacement first.'],
['t','What a skill is','A skill is a folder with written instructions for one kind of job. It has a short header with a name and one-line description, then the full steps, and maybe templates or small scripts.'],
['t','Loaded only when needed','At the start the agent reads just the headers. When a job matches, it opens that one skill. It\'s like a shelf of manuals: you read the spines and pull out the one you need.',{flow:['Read the spines','Job matches one','Open that manual']}],
['b','Loading a skill bit by bit, only when needed, is called ___ disclosure.',['progressive','total','secret'],'It keeps the context window clear for the job itself.'],
['m','MCP or skill?',[['Reach the order system','MCP'],['Follow our steps for damaged items','Skill'],['Must never pay over $100','Rule in code']],'Access, know-how, and hard limits are three different things.'],
['q','Your refund limit must never be broken. Where does it go?',['In code that checks every time','In a skill, at the top, in capital letters','In the refund tool\'s description'],'A skill guides the model. It can\'t force anything.'],
['q','A job takes three simple steps. Do you need a skill?',['Probably not, clear instructions will do','Yes, every job should have a skill','Yes, and an MCP server to go with it'],'Small agents with one clear job often need neither skills nor MCP.'],
['q','Why is a skill cheaper to build than an MCP server?',['It\'s mostly writing, not software to run','It runs on a smaller, cheaper model','It never needs to be updated'],'Someone who knows the job can write one. A server has to be built, run and secured.']
]},
{ t: 'Who owns what', c: [
['t','Good agents, bad team','Three agents share the refund job. The one that reads messages starts promising refunds. The one that writes replies says the money is on its way before it\'s approved. Each seems reasonable. Together they\'re a mess.'],
['t','Gaps get filled','If nobody writes down where a job ends, the model fills the gap with whatever seems natural next.'],
['t','Write down four things','For each agent: its job in one sentence, what it must not do, who it gets work from and hands work to, and the steps it follows.'],
['q','Which of the four do teams most often leave out?',['What it must not do','Its job in one sentence','Who it hands work to'],'And that\'s where many of the problems start.'],
['t','Back it up with permissions','A rule in a prompt is only a request. If the message-reading agent doesn\'t have the payment tool, it can\'t use it. Giving each agent only what it needs is called least privilege.'],
['q','What truly stops the intake agent from sending refunds?',['It doesn\'t have the refund tool','Its prompt says it must not send them','The other agents would notice and object'],'It can\'t call what it doesn\'t have.'],
['q','How should one agent pass a case to the next?',['Set fields: order number, problem, what they want','A friendly summary in a paragraph','The whole chat, copied and pasted'],'With set fields, the system can spot a missing one before anyone starts guessing.'],
['t','Split by the work','Don\'t copy a human org chart. Split only where a part needs different tools, different information or a real check.'],
['b','Giving each agent only the permissions its job needs is called ___.',['least privilege','full access','teamwork'],'Permissions should match the role, not just the prompt.']
]},
{ t: 'The AI gateway', c: [
['t','The surprise bill','Lots of teams are calling models, each with its own keys. The bill arrives and nobody knows who spent what. A test script ran all weekend on the priciest model.'],
['t','One front door','An AI gateway is one shared entry point. Apps call the gateway, and the gateway calls the model.',{flow:['Your apps','AI gateway','Any model']}],
['t','Like an expense desk','It checks who\'s asking and whether they have budget left. It picks which model to use, and keeps a receipt for every call.'],
['q','Why isn\'t a normal website gateway enough?',['AI requests can cost wildly different amounts, so you count tokens','Normal gateways can\'t check who is asking','Normal gateways can\'t keep any logs'],'A short question and a huge agent task are both "one request". Tokens show the real cost.'],
['o','Follow one model call through the gateway',['Check who\'s asking','Check the budget','Pick a model','Write the receipt'],'It can also hide private details, such as card numbers, on the way through.'],
['q','The usual model provider goes down. What can a gateway do?',['Switch to a backup without changing the apps','Ask every team to update their app','Hold all requests until it comes back'],'The apps ask for "a model". The gateway decides which one that is.'],
['q','What\'s the risk of one central gateway?',['If it fails, every AI app fails with it','Teams can no longer see what they spend','Models give worse answers through it'],'So run it like any critical system, with spare room and a backup plan.']
]}
]},

{ name: 'Give it facts', line: 'How an agent finds the right page, and why it finds the wrong one.', lessons: [
{ t: 'RAG, and how it breaks', c: [
['t','Look it up first','"I bought my blender in the holiday sale. Can I still get a refund?" The answer is in a policy document. RAG means searching your documents first, then giving the best bits to the model to answer from.'],
['t','How it works','Documents get cut into pieces called chunks. Each chunk becomes a list of numbers that captures its meaning, called an embedding. The question becomes numbers too, and the closest chunks win.',{flow:['Cut into chunks','Turn into numbers','Find the closest','Answer from them']}],
['b','RAG stands for retrieval augmented ___.',['generation','gateway','guessing'],'Retrieve the facts, add them to the prompt, then generate the answer.'],
['t','Cut in the wrong place','The policy says "Sale items are final sale." Two paragraphs on: "Except when they arrive damaged." Cut between them and the search may find only the first half. The agent says no, and it\'s wrong.'],
['t','More ways it goes wrong','It finds the right words from the wrong country. It misses exact codes. The question is too vague. It brings back too much. Or the page is out of date.'],
['m','Match the problem to its cause',[['Rule found, exception missed','Bad chunking'],['Order code not found','Meaning search is weak on exact terms'],['Quotes last year\'s rule','Stale document']],'In all of these the model did its job with the text it was given.'],
['q','A RAG system gives a wrong answer. Where do you look first?',['The path the text took to reach the model','Whether you need a bigger model','Whether the question was too short'],'Is it in there? Was it cut well? Was it found? Did it reach the model? Only then ask about the model.'],
['q','What makes these failures sneaky?',['There\'s no error, just a confident wrong answer','The error message is easy to miss','They only show up with huge documents'],'That\'s why you keep a record of every search and what it returned.']
]},
{ t: 'Picking the right RAG fix', c: [
['t','Start from the failure','There are lots of RAG types with fancy names. Don\'t pick the fanciest. Name what\'s going wrong, then pick the fix for that.'],
['t','Missed exact words? Go hybrid','Run two searches: one by meaning and one by exact words. Then combine them. It\'s cheap, and many teams leave it on all the time.'],
['t','Good result ranked too low? Rerank','Search wide and grab a few dozen. A second, more careful model scores each one against the question. Keep only the best few.'],
['q','The right page was never found at all. Will reranking help?',['No, it can only reorder what was found','Yes, it searches again for new pages','Yes, if the reranking model is big enough'],'Reranking sorts the results you already have.'],
['t','Vague question? Improve it','The system can rewrite "can I send it back" into "refund rules for damaged sale items", ask the customer a quick question, or split one big question into three.'],
['t','Can\'t trust it? Check it','Check after searching: do these pages really help? Check after answering: is every claim backed by a page? Checks take time, so save the heavy ones for costly mistakes.'],
['m','Match the failure to the fix',[['Product code missed','Hybrid search'],['Right page ranked 14th','Reranking'],['"Can I send it back?"','Rewrite the question'],['Answer says more than the page','Check the answer']],'You can use several. Add them one at a time and measure each.'],
['q','What should you ask about any extra RAG step?',['What failure does it fix, and what does it cost?','Is it the newest method out there?','Do the biggest companies use it?'],'Every step adds cost, time and one more thing that can break.']
]},
{ t: 'Graphs: following the links', c: [
['t','No single page has the answer','The customer is in Canada. The blender is from a partner brand with its own warranty. It was bought in a sale. The answer depends on how those facts link up.'],
['t','A knowledge graph is the map','It stores things and the links between them. This blender is made by this brand. This brand runs this warranty. It\'s like a train map: stations and lines.',{flow:['Order 4471','Blender','Brand','Warranty']}],
['t','GraphRAG is the route planner','It finds the things in the question, follows the links out from them, and gives the model that small set of connected facts.'],
['t','Graph engineering is the survey crew','Someone has to build the map and keep it right: which links to track, and spotting that two spellings are the same brand.'],
['m','Match them on the train network',[['Knowledge graph','The map'],['GraphRAG','The route planner'],['Graph engineering','The crew who keep the map right']],'"Graph engineering" isn\'t a standard term, so ask people what they mean by it.'],
['q','The agent gets the brand\'s warranty wrong. What do you check first?',['Is that link in the graph at all?','Did the model reason badly about it?','Should we add more search steps?'],'Start at the bottom. If the link was never recorded, no search can find it.'],
['q','When is a graph worth the effort?',['When the answers depend on how things connect','When you have a very large pile of documents','When your documents change every day'],'Graphs need constant upkeep. If your documents don\'t link up much, plain search is enough.']
]},
{ t: 'When the agent runs the search', c: [
['t','From a step to a choice','In normal RAG, the search always happens the same way. In agentic RAG, search is a tool. The agent decides if it should look, where to look, and when it has enough.'],
['t','Watch it work','It looks up the order: a sale item, sent to Canada. It searches the policy: "subject to regional terms". Not enough. So it searches again for the Canadian terms, finds two versions and keeps the newest.'],
['q','What makes that "agentic"?',['It chose each search based on the last result','It searched more than one document','It gave its sources with the answer'],'Nobody wrote that path in advance.'],
['t','The risks come back too','It can keep searching forever. The cost is hard to predict. Two runs can take different paths. One bad early result can send it the wrong way.'],
['t','Tell it when to stop','Cap the number of searches in code. And say what done means, such as "every claim is backed by a current page".'],
['q','It hits the search limit without a full answer. What\'s best?',['Say what it confirmed and what it couldn\'t','Give its best guess as the answer','Keep going, since it\'s nearly there'],'Or hand the case to a person.'],
['q','Most of your questions are simple lookups. What should you use?',['A fixed search, with only hard ones sent to the agent','Agentic RAG for everything, to be safe','A fixed search for everything, even hard ones'],'Fixed is quicker, cheaper and easier to test. A router can sort the easy from the hard.']
]},
{ t: 'Keeping knowledge fresh', c: [
['t','The notes graveyard','The refund policy changes. The new one is posted, but the old one is still in the search. One bot quotes the old rule, another quotes the new one. The model isn\'t broken. Nobody was looking after the knowledge.'],
['t','Treat it like software','When a document changes, only that one gets processed again. Each policy has a version and a start date. The old one is marked as replaced.',{log:['refund policy v3   replaced','refund policy v4   current']}],
['t','Deleting is a real step','Removing a file from a folder doesn\'t always remove its chunks from the search. An old policy can keep answering for months, so someone has to check it\'s gone.'],
['q','You delete the old policy file, but the agent still quotes it. Why?',['Its chunks are still in the search index','The model learned the policy in training','The new policy hasn\'t got an owner yet'],'Delete it from the index too, then check.'],
['t','Every page needs an owner','Someone answers for it, with a date to review it next. You should also be able to trace any claim back to its page and version. That trail is called provenance.'],
['m','Match the word to its meaning',[['Version','Which edition this is'],['Owner','Who answers for it'],['Provenance','Where a claim came from']],'Access rules matter as well, so a staff-only note never reaches a customer.'],
['q','A support lead spots a wrong rule. What should happen to their fix?',['It waits for the owner to approve it','It goes live straight away, they know best','It goes in the agent\'s prompt instead'],'Corrections are valuable, but they need a check before they become the official answer.']
]}
]}
];
