const sections = [
  {
    id: "foundations",
    title: "Foundations of Good Writing",
    icon: "\u{1F4D0}",
    description:
      "The fundamental principles every writer must internalize before anything else.",
    intro:
      "Good writing isn't talent \u2014 it's a set of learnable principles. Before diving into style or grammar, you need to understand what makes writing work at the most basic level. These foundations apply to every form of writing, from emails to novels.",
    theory: [
      {
        title: "Writing is thinking made visible",
        explanation:
          "The quality of your writing reflects the quality of your thinking. Unclear writing almost always means unclear thinking. Before you write, ask: What exactly am I trying to say? If you can't answer that in one sentence, you're not ready to write yet. The act of writing itself helps clarify your thoughts \u2014 but your first draft captures your thinking process, not your final thought. That's why revision exists.",
      },
      {
        title: "Every piece of writing has a job to do",
        explanation:
          "Before writing anything, identify its purpose. Are you informing, persuading, entertaining, or instructing? A progress report has a different job than a blog post. When you know the job, every decision \u2014 word choice, structure, tone \u2014 becomes easier. If a sentence doesn't serve the piece's purpose, it doesn't belong.",
      },
      {
        title: "The reader is doing you a favor",
        explanation:
          "Your reader has a hundred other things competing for their attention. They owe you nothing. This means the burden of clarity falls entirely on you, the writer. Never make the reader work to understand you. Never assume they'll re-read a confusing sentence. If they have to pause and decode your meaning, you've already lost them.",
      },
      {
        title: "Simple does not mean simplistic",
        explanation:
          "Many writers confuse complexity with intelligence. They use long words, convoluted sentences, and jargon to sound smart. In reality, the hardest thing to do is explain a complex idea simply. Einstein, Feynman, and Orwell all championed plain language. It takes more skill to write 'The test failed' than 'The experimental procedure did not yield the anticipated results.'",
        example: {
          before:
            "The implementation of the aforementioned organizational restructuring initiative has been undertaken with the objective of optimizing operational efficiency.",
          after: "We reorganized the team to work more efficiently.",
        },
      },
      {
        title: "Writing is rewriting",
        explanation:
          "Ernest Hemingway said, 'The first draft of anything is garbage.' Professional writers don't produce polished prose on the first try. They produce rough drafts and then sculpt them through revision. Your writing process should be: (1) get ideas down without judging them, (2) organize and restructure, (3) refine language and cut, (4) polish grammar and flow. Trying to do all four at once leads to writer's block.",
      },
      {
        title: "Read like a writer",
        explanation:
          "The single best way to improve your writing is to read widely and read actively. When you encounter a sentence that stops you in your tracks, ask: Why does this work? When a paragraph bores you, ask: What went wrong? Pay attention to how writers you admire handle transitions, openings, pacing, and word choice. Reading fills your subconscious toolbox with patterns and techniques you'll draw on when you write.",
      },
    ],
    exercises: [
      {
        prompt:
          "State the purpose of this paragraph in one clear sentence, then rewrite it to serve that purpose better:",
        text: "There are a lot of things that can be said about the current state of education in this country, and many people have opinions about it, some of which are good and some of which aren't so good, but the main point is that something needs to change because students aren't learning as well as they used to, or at least that's what some studies seem to suggest, although other studies show different results.",
        hint: "What is this paragraph actually trying to say? Strip away all the hedging and qualifiers. Say it directly in 2\u20133 sentences.",
      },
      {
        prompt:
          "This passage tries to sound impressive. Rewrite it in plain language without losing any meaning:",
        text: "The utilization of pedagogical methodologies predicated upon constructivist epistemological frameworks has demonstrated a propensity to engender enhanced cognitive engagement amongst learners situated within secondary educational institutional contexts.",
        hint: "Translate each phrase: 'utilization of' = 'using', 'pedagogical methodologies' = 'teaching methods', etc. The idea is actually simple.",
      },
      {
        prompt:
          "You need to email your team about a missed deadline. Write two versions: one that's a rough brain-dump (first draft thinking), and one that's the polished version you'd actually send:",
        text: "[Write both versions \u2014 your messy first draft and your polished revision. Notice the difference.]",
        hint: "In the rough draft, just get your thoughts out. In the polished version, lead with the key info, be specific about what happened and what happens next.",
      },
      {
        prompt:
          "Read these two sentences. One is clear, one is not. Explain WHY the unclear one fails, then fix it:",
        text: "Clear: 'The bridge collapsed because the support cables snapped during the storm.' Unclear: 'It was determined that the structural failure of the infrastructure was attributable to environmental factors impacting load-bearing components.'",
        hint: "Count the abstract nouns in the unclear version vs. the concrete nouns in the clear one. Abstract language hides the actors and actions.",
      },
    ],
  },
  {
    id: "clarity",
    title: "Clarity & Conciseness",
    icon: "\u2702\uFE0F",
    description: "Eliminate fog from your writing. Say more with fewer words.",
    intro:
      "Clarity is the writer's first obligation. If your reader can't understand you, nothing else matters \u2014 not your vocabulary, not your style, not your ideas. Conciseness is clarity's partner: the fewer words you use to express an idea, the more forcefully it lands.",
    theory: [
      {
        title: "Kill filler words ruthlessly",
        explanation:
          "Filler words are verbal tics that sneak into writing: very, really, just, quite, rather, somewhat, basically, actually, literally, definitely, certainly, simply. They add no meaning \u2014 they're the writer's equivalent of 'um.' Train yourself to search for these words in every draft and delete them. Your writing will instantly improve. 'She was very tired' \u2192 'She was exhausted.' 'It's really important' \u2192 'It's critical.' The strong word already carries the weight; the filler dilutes it.",
        example: {
          before:
            "It's really quite important to basically just try to actually eliminate the words that don't really add very much meaning to your writing.",
          after: "Eliminate words that add no meaning.",
        },
      },
      {
        title: "Active voice puts the doer first",
        explanation:
          "In active voice, the subject performs the action: 'The dog bit the man.' In passive voice, the subject receives the action: 'The man was bitten by the dog.' Active voice is almost always clearer, shorter, and more energetic. Passive voice has its uses \u2014 when the doer is unknown ('The window was broken'), unimportant ('The samples were tested'), or when you want to emphasize the receiver ('The president was assassinated'). But defaulting to passive voice makes writing feel bureaucratic and evasive. A telltale sign: any sentence with 'was [verb]ed by' can usually be rewritten in active voice.",
        example: {
          before:
            "The decision was made by the committee to postpone the project, and a report was prepared by the analysts that was then reviewed by the director.",
          after:
            "The committee decided to postpone the project. The analysts prepared a report, and the director reviewed it.",
        },
      },
      {
        title: "One idea per sentence",
        explanation:
          "Long sentences aren't inherently bad, but sentences that try to do too much always are. If a sentence contains two distinct ideas connected by 'and,' consider splitting it. If a sentence requires the reader to hold three clauses in memory before reaching the verb, it needs restructuring. The test: can you summarize your sentence in one breath when reading aloud? If not, break it up. Note: this doesn't mean making every sentence short. Variety is important. But each sentence should have one clear purpose.",
        example: {
          before:
            "The company decided to expand into international markets because the domestic market was becoming saturated and competitors were taking market share, and they also wanted to diversify their revenue streams while taking advantage of lower manufacturing costs abroad.",
          after:
            "The domestic market was saturated, and competitors were gaining ground. The company decided to expand internationally. This would diversify revenue and cut manufacturing costs.",
        },
      },
      {
        title: "Replace vague language with specific details",
        explanation:
          "Vague words \u2014 things, stuff, aspects, issues, factors, elements \u2014 are placeholders for thinking you haven't finished. 'Several factors contributed to the problem' tells the reader nothing. Which factors? How many is several? 'The system had some issues' \u2014 what kind? Specificity builds credibility. It shows you've done the work. Compare: 'The project had problems' vs. 'The project ran $40,000 over budget and delivered three weeks late because two engineers quit mid-sprint.' The second version is trustworthy.",
      },
      {
        title: "Compress wordy phrases",
        explanation:
          "English is full of bloated phrases that can be replaced with a single word. 'Due to the fact that' \u2192 'because.' 'In the event that' \u2192 'if.' 'At this point in time' \u2192 'now.' 'In order to' \u2192 'to.' 'Has the ability to' \u2192 'can.' 'A large number of' \u2192 'many.' 'In spite of the fact that' \u2192 'although.' Make a personal list of your most-used bloated phrases and practice compressing them. This alone can cut most writing by 20\u201330%.",
        example: {
          before:
            "In order to be in a position to make a decision with regard to the matter at hand, it is necessary for us to take into consideration a number of factors.",
          after: "To decide, we must consider several factors.",
        },
      },
      {
        title: "Cut redundancies",
        explanation:
          "Redundancies are phrases where one word already includes the meaning of the other: 'past history' (history is always past), 'free gift' (gifts are free), 'advance planning' (planning is done in advance), 'end result' (results come at the end), 'brief summary' (summaries are brief), 'completely eliminate' (eliminate means remove completely), 'each and every' (pick one), 'basic fundamentals' (fundamentals are basic). These seem minor, but they accumulate. A document riddled with redundancies feels padded and amateurish.",
      },
      {
        title: "Avoid nominalizations \u2014 use verbs, not noun-ified verbs",
        explanation:
          "A nominalization turns a verb into a noun: 'decide' becomes 'make a decision,' 'analyze' becomes 'conduct an analysis,' 'fail' becomes 'experience a failure.' Nominalizations suck the energy out of sentences because they bury the action inside a noun and require a weak supporting verb (make, conduct, perform, carry out). Whenever you see 'make a,' 'conduct a,' 'perform a,' or 'carry out a,' check if there's a verb hiding in the noun.",
        example: {
          before:
            "We conducted an investigation into the causes of the failure and made a recommendation for the implementation of corrective measures.",
          after: "We investigated why it failed and recommended fixes.",
        },
      },
    ],
    exercises: [
      {
        prompt:
          "Rewrite this sentence to be more concise (target: under 15 words):",
        text: "There are many people who believe that in order to be successful, it is absolutely necessary to work very hard every single day without exception.",
        hint: "Core idea: 'Many people believe success requires daily hard work.' Can you tighten further?",
      },
      {
        prompt: "Convert these passive sentences to active voice:",
        text: "The report was written by the analyst and then reviewed by the manager before being sent to the client. A decision was made by the board to delay the launch. The error was discovered by the QA team during the final testing phase.",
        hint: "Find the real doer in each sentence and make them the subject.",
      },
      {
        prompt:
          "This paragraph is 62 words. Cut it to under 25 without losing any meaning:",
        text: "Due to the fact that the weather conditions were extremely unfavorable, the organizing committee arrived at the decision to cancel the outdoor event that had been previously planned and scheduled for this coming Saturday. All of the attendees who had registered will be sent a full refund of their registration fees.",
        hint: "Compress 'due to the fact that' \u2192 'because', 'arrived at the decision' \u2192 'decided', etc.",
      },
      {
        prompt:
          "Replace every vague word with something specific (invent realistic details):",
        text: "The project had some issues that affected things. Several people raised concerns about various aspects of the timeline. Management said they would look into it soon and get back to the team about the stuff that needed to change.",
        hint: "What project? What issues? Which people? What aspects? When is 'soon'? Be concrete.",
      },
      {
        prompt: "Find and fix all the nominalizations in this passage:",
        text: "The team performed an evaluation of the system and reached the conclusion that a modification of the database architecture was necessary. They made the decision to conduct a migration to a new platform and gave authorization for the allocation of additional budget.",
        hint: "Look for 'performed an evaluation' (\u2192 evaluated), 'reached the conclusion' (\u2192 concluded), etc.",
      },
    ],
  },
  {
    id: "structure",
    title: "Structure & Organization",
    icon: "\u{1F3D7}\uFE0F",
    description: "Build a skeleton for your ideas so readers never feel lost.",
    intro:
      "Structure is the invisible architecture of your writing. When it's good, readers don't notice it \u2014 ideas simply flow. When it's bad, readers feel lost, confused, or fatigued without knowing why. Learning to structure your writing is like learning to draw \u2014 it makes everything else possible.",
    theory: [
      {
        title: "The paragraph is your fundamental unit",
        explanation:
          "A paragraph is a container for one idea. It starts with a topic sentence that tells the reader what the paragraph is about, followed by sentences that develop, support, or illustrate that idea. When you move to a new idea, start a new paragraph. The most common structural mistake in amateur writing is the mega-paragraph: a wall of text that contains five different ideas smooshed together. When in doubt, break it up. White space is your friend \u2014 it gives readers' eyes and brains a rest.",
      },
      {
        title: "Topic sentences are promises",
        explanation:
          "The first sentence of each paragraph makes a promise to the reader: 'This paragraph will be about X.' Every subsequent sentence must fulfill that promise. If you find yourself writing a sentence that doesn't relate to the topic sentence, it belongs in a different paragraph. Test your structure by reading only the first sentence of each paragraph in sequence. They should form a coherent outline of your entire piece. If they don't, your structure needs work.",
        example: {
          before:
            "Coffee is popular worldwide. Brazil produces the most coffee beans. I prefer dark roast. The caf\u00E9 on Main Street has great pastries. Coffee contains caffeine, which affects sleep. My grandmother used to drink two cups every morning.",
          after:
            "Coffee is one of the most widely consumed beverages in the world. Brazil leads global production, contributing roughly one-third of the world's supply. The drink's popularity stems partly from caffeine, a stimulant that boosts alertness \u2014 though it can also disrupt sleep if consumed late in the day.",
        },
      },
      {
        title: "Transitions are bridges between ideas",
        explanation:
          "Transitions tell the reader how the next idea relates to the previous one. Without them, your writing feels like a list of disconnected statements. There are several types: Addition (furthermore, moreover, also, in addition), Contrast (however, nevertheless, on the other hand, yet), Cause/effect (therefore, consequently, as a result, thus), Sequence (first, next, then, finally), Example (for instance, specifically, to illustrate). The best transitions aren't single words \u2014 they're bridge sentences that echo the previous paragraph's idea while introducing the next one.",
        example: {
          before:
            "Exercise improves physical health. It helps mental health too.",
          after:
            "Exercise improves physical health by strengthening the heart and reducing disease risk. Beyond these physical benefits, regular exercise also acts as a powerful antidepressant, reducing anxiety and boosting mood through endorphin release.",
        },
      },
      {
        title: "The inverted pyramid: lead with your point",
        explanation:
          "Journalism's inverted pyramid puts the most important information first, followed by supporting details in decreasing order of importance. This structure respects the reader's time: if they stop reading after the first paragraph, they've still gotten the key message. This applies far beyond journalism. In emails, lead with the ask or the decision \u2014 don't make your boss read three paragraphs of context before discovering what you need. In reports, put the conclusion first, then the evidence. In essays, state your thesis early.",
      },
      {
        title: "The three classic structures",
        explanation:
          "Most nonfiction follows one of three patterns. Chronological: events in time order \u2014 best for narratives, histories, and process descriptions. Logical: premises building to a conclusion \u2014 best for arguments and analyses. Order of importance: most critical point first, then supporting points \u2014 best for business writing, journalism, and recommendations. Choose your structure before you start writing. Outlining isn't optional for anything longer than a few paragraphs. Even a rough outline (three bullet points on a napkin) prevents the aimless wandering that kills so much writing.",
      },
      {
        title: "Openings and closings carry disproportionate weight",
        explanation:
          "Readers pay maximum attention to the first and last sentences of any piece, paragraph, or section. These are prime real estate \u2014 don't waste them on throat-clearing ('In this essay, I will discuss...') or filler ('In conclusion, to summarize everything that has been said...'). Your opening should hook the reader with something specific, surprising, or immediately relevant. Your closing should land with impact: a call to action, a thought-provoking question, a vivid image, or a return to the opening motif. Never introduce new ideas in your closing.",
      },
      {
        title: "Use parallel structure for lists and series",
        explanation:
          "When you present a list of items \u2014 whether in a sentence, a bullet list, or a series of headings \u2014 they should follow the same grammatical pattern. If the first item starts with a verb, they all should. If the first is a noun phrase, they all should. Broken parallelism is like a musical rhythm that stumbles.",
        example: {
          before:
            "The new policy aims to: reduce costs, improving efficiency, and the elimination of redundancy.",
          after:
            "The new policy aims to reduce costs, improve efficiency, and eliminate redundancy.",
        },
      },
    ],
    exercises: [
      {
        prompt:
          "Rearrange these sentences into a well-structured paragraph with a topic sentence first:",
        text: "(A) Therefore, regular exercise is essential for a healthy life. (B) Studies show that 30 minutes of daily activity reduces heart disease risk by 40%. (C) Exercise has profound effects on both physical and mental health. (D) Beyond the body, it also reduces anxiety and improves mood. (E) Even a short walk can measurably lower cortisol levels within 20 minutes.",
        hint: "C is the broadest claim (topic sentence). B and E provide specific evidence. D expands scope. A is the conclusion. Order: C, B, E, D, A.",
      },
      {
        prompt:
          "This paragraph has no topic sentence. Write one and place it at the beginning:",
        text: "The morning light filters through the curtains at 6 AM. By 6:15, coffee is brewing. At 6:30, the notebook comes out for a 20-minute journaling session. The day's priorities are set before 7 AM. By the time most people are hitting snooze for the third time, the most important thinking of the day is already done.",
        hint: "What is this paragraph about? A disciplined morning routine? The value of early starts? State it directly.",
      },
      {
        prompt:
          "Add transition sentences to connect these four short paragraphs into a flowing piece:",
        text: "Remote work increases flexibility for employees.\n\nHowever, it can lead to feelings of isolation and disconnection from colleagues.\n\nCompanies should create structured virtual social events and casual check-ins.\n\nEmployees also need firm boundaries between work hours and personal time.",
        hint: "Don't just add transition words \u2014 write bridge sentences that connect the end of one idea to the start of the next.",
      },
      {
        prompt:
          "Read only the first sentence of each paragraph. Do they form a coherent outline? Fix any that don't:",
        text: "P1: 'Solar panels have become increasingly affordable over the past decade.' P2: 'My uncle lives in Arizona.' P3: 'Government subsidies play a crucial role in adoption rates.' P4: 'Despite these advantages, solar energy faces storage challenges.' P5: 'The weather has been nice lately.'",
        hint: "Paragraphs 2 and 5 clearly don't fit the outline about solar energy economics. Rewrite their topic sentences to serve the piece's argument.",
      },
      {
        prompt:
          "Rewrite this opening to hook the reader instead of throat-clearing:",
        text: "In this essay, I am going to discuss the topic of artificial intelligence and its impact on modern society. There are many different opinions on this subject, and I will explore several of them. First, I will provide some background information, and then I will present my own views on the matter.",
        hint: "Start with a striking fact, a vivid scenario, a bold claim, or a question. Drop the meta-commentary about what you're 'going to discuss.'",
      },
    ],
  },
  {
    id: "sentences",
    title: "Sentence Craft",
    icon: "\u{1F517}",
    description: "Master the sentence \u2014 the atom of all writing.",
    intro:
      "Sentences are the building blocks of everything you write. A writer who can construct clean, varied, rhythmic sentences can make any subject compelling. A writer who can't will bore readers regardless of how good their ideas are. Sentence craft is a skill you can practice deliberately.",
    theory: [
      {
        title: "Front-load your sentences",
        explanation:
          "Place the subject and verb near the beginning of the sentence. Readers need to know who is doing what before they can process any qualifications, conditions, or context. Sentences that delay the main action force readers to hold modifiers in memory while waiting for the point.",
        example: {
          before:
            "After careful consideration of all the factors involved, including budget constraints, team capacity, and market timing, the leadership team reached a decision to postpone the product launch.",
          after:
            "The leadership team postponed the product launch after weighing budget constraints, team capacity, and market timing.",
        },
      },
      {
        title: "Vary sentence length deliberately",
        explanation:
          "Monotonous sentence length makes writing feel robotic. If every sentence is 20 words, readers zone out. The fix: alternate between long and short. Use a long sentence to develop a complex idea, then follow it with a short one to let it land. Short sentences create emphasis, urgency, and clarity. Long sentences create flow, nuance, and complexity. The interplay between them creates rhythm \u2014 the music of prose. Read your work aloud. If it sounds like a metronome, vary the lengths.",
      },
      {
        title: "The power of short sentences",
        explanation:
          "Short sentences hit hard. They cut through noise. They make readers stop and pay attention. After a long, flowing, complicated sentence full of subordinate clauses and qualifying phrases that takes the reader on a winding journey through your reasoning \u2014 a short sentence lands like a punch. Use them for emphasis, for revelations, for key points you don't want the reader to miss. 'The experiment failed.' 'She said no.' 'That changed everything.' Notice how these stop you? That's the power of brevity after complexity.",
      },
      {
        title: "Eliminate 'there is/are' and 'it is' constructions",
        explanation:
          "Sentences starting with 'There is,' 'There are,' 'It is,' or 'It was' almost always bury the real subject. These constructions are called expletives (grammatically, not profanity). They delay the action and pad the sentence. 'There are three reasons we should invest' \u2192 'Three reasons support this investment.' 'It is important that we finish on time' \u2192 'We must finish on time.' Search your drafts for these patterns \u2014 cutting them tightens every paragraph.",
        example: {
          before:
            "There are several researchers who believe that it is possible that there will be significant advances in the field within the next decade.",
          after:
            "Several researchers expect significant advances within the next decade.",
        },
      },
      {
        title: "Use concrete subjects and strong verbs",
        explanation:
          "The skeleton of every sentence is subject + verb. When both are strong and concrete, the sentence works. When either is abstract or weak, the sentence sags. Weak: 'The situation is one that requires attention.' (Abstract subject, weak verb.) Strong: 'The server is crashing every four hours.' (Concrete subject, vivid verb.) Watch for sentences where the subject is a vague concept (situation, factor, aspect, element) paired with a limp verb (is, was, has, involves, relates to). Replace them with a real person or thing doing a real action.",
      },
      {
        title: "Periodic vs. cumulative sentences",
        explanation:
          "A cumulative sentence starts with the main clause and adds details: 'She walked into the room, her heels clicking on the marble floor, her briefcase in one hand and a coffee in the other.' A periodic sentence builds suspense, saving the main clause for the end: 'After three years of research, two failed prototypes, and one near-bankruptcy, the team finally cracked it.' Cumulative sentences feel natural and flowing. Periodic sentences create anticipation and drama. Use both.",
      },
    ],
    exercises: [
      {
        prompt:
          "Rewrite these sentences by front-loading the subject and verb:",
        text: "1. In light of the recent developments in the marketplace and after having conducted extensive research into consumer behavior patterns, the marketing department has recommended a shift in strategy.\n2. Despite the fact that the weather forecast predicted rain and temperatures were expected to drop below freezing, the organizers decided to proceed with the outdoor festival.\n3. Having been informed by multiple reliable sources about the potential security vulnerability, the IT director immediately ordered a full system audit.",
        hint: "Start each sentence with WHO did WHAT, then append the context.",
      },
      {
        prompt:
          "Rewrite this passage to vary sentence length. The current sentences are all roughly the same length:",
        text: "The company launched a new product last week. The product targets young professionals in urban areas. Early reviews have been mostly positive so far. Sales numbers are tracking above initial projections. The marketing team plans to expand the campaign. They will focus on social media platforms next.",
        hint: "Combine some sentences into longer ones. Keep one or two punchy and short. Create rhythm through contrast.",
      },
      {
        prompt: "Eliminate every 'there is/are' and 'it is' construction:",
        text: "There are many students who struggle with writing. It is often the case that they have not been taught proper techniques. There is a need for more writing instruction in schools. It is clear that improvements in early education would help. There are studies that support this claim.",
        hint: "Find the real subject hiding behind each 'there is' and make it the actual subject of the sentence.",
      },
      {
        prompt:
          "Replace the weak subjects and verbs with concrete, vivid alternatives (invent details):",
        text: "The situation was concerning. The issue involved multiple factors. Things were not going well. The element that was most relevant was the one relating to the timeline. There was a need for improvement in several areas.",
        hint: "What situation? What issue? What things? Be specific. Give us people doing things.",
      },
    ],
  },
  {
    id: "wordchoice",
    title: "Word Choice & Precision",
    icon: "\u{1F3AF}",
    description: "Choose the exact right word \u2014 not its second cousin.",
    intro:
      "Mark Twain said the difference between the right word and the almost-right word is the difference between lightning and a lightning bug. Word choice is where good writing becomes great writing. Every word carries not just a meaning (denotation) but a feeling, a history, and a set of associations (connotation).",
    theory: [
      {
        title: "Denotation vs. connotation",
        explanation:
          "'Thin,' 'slim,' 'slender,' 'skinny,' 'gaunt,' 'emaciated' \u2014 all denote low body weight, but their connotations range from positive (slim, slender) to neutral (thin) to negative (skinny, gaunt, emaciated). Word choice signals your attitude toward your subject. 'The politician explained' is neutral. 'The politician claimed' implies doubt. 'The politician admitted' implies guilt. 'The politician insisted' implies stubbornness. Choose words whose connotations match your intent.",
      },
      {
        title: "Prefer the specific to the general",
        explanation:
          "General words are comfortable because they're safe \u2014 they can't be wrong. But they can't be vivid, either. 'Tree' is general. 'Oak' is specific. 'A gnarled oak with roots cracking the sidewalk' is precise. The more specific you are, the more the reader can see, hear, and feel your writing. Don't write 'vehicle' when you mean 'pickup truck.' Don't write 'food' when you mean 'cold leftover pizza.'",
        example: {
          before:
            "She went to the place and got some stuff for the thing later.",
          after:
            "She drove to Home Depot and bought three gallons of primer for Saturday's kitchen repaint.",
        },
      },
      {
        title: "Use adjectives and adverbs sparingly",
        explanation:
          "Adjectives and adverbs are often crutches for imprecise nouns and verbs. 'He walked slowly' \u2014 try 'He ambled,' 'He shuffled,' 'He plodded.' 'She said loudly' \u2014 try 'She shouted,' 'She bellowed,' 'She snapped.' Strong nouns and verbs carry their own weight. When you do use modifiers, make them do real work: 'bright red' adds information; 'very unique' does not (something is either unique or it isn't).",
        example: {
          before:
            "He quickly ran very fast across the extremely busy and congested street.",
          after: "He sprinted across the gridlocked street.",
        },
      },
      {
        title: "Avoid jargon unless your audience expects it",
        explanation:
          "Every field has its jargon \u2014 specialized vocabulary that insiders understand and outsiders don't. Jargon isn't inherently bad. Among specialists, it's precise and efficient. But when jargon leaks into writing for general audiences, it creates a wall. Business writing is especially prone: 'leverage synergies,' 'paradigm shift,' 'move the needle,' 'circle back,' 'low-hanging fruit.' These phrases feel professional but say nothing concrete.",
      },
      {
        title: "The right level of formality",
        explanation:
          "English offers near-synonyms at different formality levels. Casual: 'find out,' 'set up,' 'look into.' Standard: 'discover,' 'establish,' 'investigate.' Formal: 'ascertain,' 'institute,' 'scrutinize.' None is inherently better. The right choice depends on context. An email to a colleague uses casual language. A legal brief uses formal language. The mistake is defaulting to formality to sound authoritative \u2014 it often sounds stiff and pretentious instead.",
      },
      {
        title: "Concrete vs. abstract language",
        explanation:
          "Abstract language deals in concepts: freedom, justice, quality, efficiency, innovation. Concrete language deals in things you can see, touch, or measure: a ballot, a courtroom, a 3-second load time, a 40% reduction, a new search algorithm. Abstract ideas need concrete examples to become real to readers. If you write 'We value innovation,' the reader nods and forgets. If you write 'Last quarter, engineers spent 20% of their time on self-directed projects, producing the voice-search feature and the dark-mode redesign,' the reader understands exactly what you mean.",
      },
    ],
    exercises: [
      {
        prompt:
          "Replace each capitalized word with a more precise alternative. Explain how the connotation changes:",
        text: "The CEO SAID the company would CHANGE its PLAN. Workers were UNHAPPY about the THING. The GOOD results SURPRISED everyone.",
        hint: "For each word, think: what's the tone? Neutral, positive, negative? Then pick a synonym that better fits the probable context.",
      },
      {
        prompt:
          "Rewrite this passage replacing every vague noun and weak verb with something specific and vivid:",
        text: "The person went into the building and talked to someone about a problem. Then they went to another area and did some work on the project. Later, things improved and the situation got better.",
        hint: "Who is this person? What building? What problem? What work? Give us a movie-scene level of detail.",
      },
      {
        prompt:
          "Remove or replace every unnecessary adjective and adverb. Keep only modifiers that add real information:",
        text: "The incredibly talented young musician played a truly beautiful, deeply moving piece on the very old, extremely valuable antique piano during the really wonderful, absolutely fantastic evening concert.",
        hint: "Test each modifier: does it add information the reader needs, or is it just emphasis? 'Antique' does work (tells age). 'Very old' before 'antique' is redundant.",
      },
      {
        prompt: "Translate this jargon-heavy passage into plain English:",
        text: "We need to leverage our core competencies to drive synergistic value creation across verticals. By aligning stakeholder expectations with our go-to-market strategy, we can move the needle on key performance indicators and ensure best-in-class outcomes for all deliverables in the pipeline.",
        hint: "For each phrase, ask: 'What does this actually mean in concrete terms?' Then say that instead.",
      },
      {
        prompt:
          "Make this abstract passage concrete by adding specific examples, numbers, or details:",
        text: "Our company values innovation and believes in the importance of quality. We are committed to excellence in everything we do and strive to make a positive impact on our community. Our team members are our greatest asset.",
        hint: "What specific innovations? What quality standards? What impact? Give evidence, not claims.",
      },
    ],
  },
  {
    id: "grammar",
    title: "Grammar & Mechanics",
    icon: "\u{1F527}",
    description:
      "The rules of the road \u2014 master them so you can break them intentionally.",
    intro:
      "Grammar isn't about being pedantic. It's about being understood. Grammar rules are conventions that help readers parse your meaning without effort. When you break them accidentally, you create confusion. When you break them deliberately, you create style. But you need to know the rules before you can break them.",
    theory: [
      {
        title: "Subject-verb agreement (the tricky cases)",
        explanation:
          "Basic agreement is simple: 'The dog runs' (singular), 'The dogs run' (plural). The tricky cases involve phrases between subject and verb: 'The list of items IS long' \u2014 not 'are,' because the subject is 'list,' not 'items.' With 'either/or' and 'neither/nor,' the verb matches the nearest subject: 'Neither the students nor the teacher WAS ready.' Collective nouns (team, committee, audience) are singular when acting as a unit ('The team is winning') and plural when acting as individuals.",
      },
      {
        title: "Comma rules you actually need to know",
        explanation:
          "Commas have dozens of rules, but four cover 90% of cases. (1) Before a conjunction joining two independent clauses: 'I finished the report, and she sent it to the client.' (2) After introductory elements: 'After the meeting, we grabbed lunch.' (3) Around non-essential information: 'My brother, who lives in Texas, is visiting.' (4) Between items in a list: 'We need pens, paper, and notebooks.' The Oxford comma (the one before 'and' in a list) prevents ambiguity. Classic example: 'I love my parents, Batman and Wonder Woman' vs. 'I love my parents, Batman, and Wonder Woman.'",
      },
      {
        title: "Comma splices and run-on sentences",
        explanation:
          "A comma splice joins two independent clauses with only a comma: 'The deadline is tomorrow, we need to hurry.' Fixes: (1) Period: 'The deadline is tomorrow. We need to hurry.' (2) Semicolon: 'The deadline is tomorrow; we need to hurry.' (3) Conjunction: 'The deadline is tomorrow, so we need to hurry.' (4) Subordination: 'Because the deadline is tomorrow, we need to hurry.' A run-on sentence joins two independent clauses with no punctuation at all. Same fixes apply.",
        example: {
          before:
            "The project is behind schedule, the team is working overtime, morale is dropping, we need a new plan.",
          after:
            "The project is behind schedule, and the team is working overtime. Morale is dropping. We need a new plan.",
        },
      },
      {
        title: "Dangling and misplaced modifiers",
        explanation:
          "A modifier should sit next to the word it modifies. When it doesn't, meanings go haywire. Dangling modifier: 'Walking to the store, the rain started.' (The rain wasn't walking.) Fix: 'Walking to the store, I got caught in the rain.' Misplaced modifier: 'She nearly drove the car for six hours' vs. 'She drove the car for nearly six hours.' Position matters. Place modifiers as close as possible to what they modify.",
        example: {
          before:
            "Covered in mud, the homeowner found the dog under the porch.",
          after:
            "The homeowner found the dog, covered in mud, under the porch.",
        },
      },
      {
        title: "Pronoun reference and agreement",
        explanation:
          "Every pronoun needs a clear antecedent \u2014 the noun it refers to. 'When the manager talked to the employee, he was frustrated' \u2014 who was frustrated? Ambiguous. Fix: 'The manager was frustrated when he talked to the employee.' Also watch for pronoun-antecedent agreement: 'Every student should bring THEIR book' \u2014 singular 'they' is now widely accepted. The key is consistency within a piece.",
      },
      {
        title: "Semicolons, colons, and dashes",
        explanation:
          "Semicolons connect two related independent clauses: 'She loved the book; it changed how she thought about history.' They signal: 'These ideas are closely related.' Colons introduce what follows \u2014 a list, an explanation, or an elaboration: 'She had one goal: finishing the marathon.' Em dashes set off dramatic asides or interruptions \u2014 like this one \u2014 and add emphasis. They're more informal than commas or parentheses. Use em dashes sparingly, or they lose their punch.",
      },
      {
        title: "Common confusions: who/whom, which/that, affect/effect",
        explanation:
          "Who = subject (who did it?), Whom = object (to whom?). Shortcut: if you can answer with 'he/she,' use 'who'; if 'him/her,' use 'whom.' That = essential (restrictive) clauses: 'The car that I bought is red' \u2014 specifying which car. Which = non-essential (non-restrictive) clauses: 'My car, which is red, needs new tires' \u2014 adding info. Affect = verb (The drought affected crops). Effect = noun (The effect was devastating). Exception: 'effect' as verb means 'to bring about' (She effected change).",
      },
    ],
    exercises: [
      {
        prompt: "Fix all subject-verb agreement errors:",
        text: "The group of students are waiting for their results. Neither the teacher nor the students was prepared. Each of the reports need revision. The committee have reached their decision. The news are troubling. A number of issues has been raised.",
        hint: "Identify the true subject in each sentence (ignore prepositional phrases). 'Group' is singular; 'neither...nor' matches the nearer subject; 'each' is singular; 'news' is singular.",
      },
      {
        prompt:
          "Fix the comma splices and run-on sentences (use varied fixes):",
        text: "The deadline is tomorrow, we need to finish the report. I stayed up late working on it my colleague helped with the charts. We submitted it on time, the client was pleased, everyone celebrated afterward.",
        hint: "Use a period for one, a semicolon for another, a conjunction for another, and subordination for the last.",
      },
      {
        prompt: "Fix every dangling and misplaced modifier:",
        text: "Having finished the assignment, the TV was turned on. Running through the park, a tree branch scratched my face. Covered in chocolate, the children devoured the cake. The woman walked the dog in high heels. I almost read the entire book.",
        hint: "For each one: who is actually doing the action? Make that person the subject. Reposition misplaced modifiers next to what they modify.",
      },
      {
        prompt:
          "Fix the ambiguous pronoun references \u2014 rewrite so each pronoun has a clear antecedent:",
        text: "When Tom met Jerry, he told him that his project was behind schedule and that he needed to talk to his manager about it because he was worried they wouldn't finish on time.",
        hint: "Replace some pronouns with names. Break the sentence up so each pronoun can only refer to one person.",
      },
      {
        prompt:
          "Use semicolons, colons, and em dashes correctly to improve these sentences:",
        text: "She had three priorities. Getting hired. Finding an apartment. Making friends. The verdict was clear. The defendant was guilty. He was a brilliant surgeon. He also played cello professionally. Something incredible happened. No one believed it.",
        hint: "Use a colon before a list or explanation, a semicolon between related clauses, and an em dash for dramatic emphasis.",
      },
    ],
  },
  {
    id: "style",
    title: "Style & Voice",
    icon: "\u{1F3A8}",
    description:
      "Develop a distinctive voice that makes your writing unmistakably yours.",
    intro:
      "Style is what separates functional writing from writing people actually want to read. Everyone has a natural voice \u2014 the way they'd explain something to a friend. The goal isn't to create an artificial 'writing voice' but to refine and strengthen your natural one.",
    theory: [
      {
        title: "Voice vs. tone",
        explanation:
          "Voice is your consistent writing personality \u2014 it persists across everything you write. Tone is the mood of a specific piece and changes based on context. Think of it like a person: your voice is your personality; your tone is your mood. You're still you whether you're telling a joke at a party (playful tone) or giving condolences at a funeral (somber tone). In writing, develop a consistent voice while adjusting tone for each situation.",
      },
      {
        title: "Show, don't tell \u2014 the most important style principle",
        explanation:
          "Telling names an emotion or state: 'He was nervous.' Showing dramatizes it through specific details: 'He checked his phone for the third time in two minutes, then wiped his palms on his jeans.' Showing is harder \u2014 it requires you to think about what nervousness looks like, instead of just labeling it. But showing is immeasurably more powerful because it lets the reader experience the emotion rather than just being told about it. Use this in all writing, not just fiction. In a business report: don't say 'Customer satisfaction declined.' Say 'Support tickets doubled to 2,400 per week, and one-star reviews increased from 3% to 18%.'",
        example: {
          before:
            "The restaurant was bad. The food was terrible and the service was slow. We had a really unpleasant experience.",
          after:
            "We waited 40 minutes before a waiter materialized. The risotto arrived cold, with a grayish crust, and tasted vaguely of dishwater. When we flagged down the waiter to complain, he shrugged and walked away.",
        },
      },
      {
        title: "Rhythm and cadence",
        explanation:
          "Good prose has a rhythm, just like music. This rhythm comes from varying sentence length and structure. Short, medium, long. Long, long, short. The pattern creates emphasis \u2014 the short sentence after two long ones pops. Read your writing aloud: if it sounds monotonous, vary your sentence patterns. If it sounds breathless, add some longer, flowing sentences. Sentence fragments can work for emphasis. Like this. But use them sparingly.",
      },
      {
        title: "Avoid clich\u00E9s \u2014 find fresh language",
        explanation:
          "Clich\u00E9s are phrases so overused they've lost their meaning: 'at the end of the day,' 'think outside the box,' 'a perfect storm,' 'the elephant in the room,' 'move the needle,' 'low-hanging fruit,' 'deep dive,' 'game-changer.' When you use a clich\u00E9, you're borrowing someone else's thinking instead of doing your own. The fix isn't to find a fancier way to say the same thing \u2014 it's to think about what you actually mean and say THAT.",
      },
      {
        title: "Tone matching: know your audience",
        explanation:
          "The same information delivered in different tones lands completely differently. Academic: 'Research indicates a statistically significant correlation between sleep duration and cognitive performance (p < 0.01).' Journalistic: 'People who sleep less than six hours a night score 30% lower on memory tests, a new study found.' Blog: 'You know that foggy feeling when you've been running on four hours of sleep? Science says your brain is literally working at two-thirds capacity.' None is wrong \u2014 they serve different readers and contexts.",
      },
      {
        title: "The power of restraint",
        explanation:
          "Beginning writers over-explain, over-describe, and over-emphasize. They use three adjectives where one would do. They explain the joke. They signal the emotion instead of trusting the reader to feel it. Great writing trusts the reader. It gives them just enough to fill in the picture, then stops. If you write 'The house was empty. Her footsteps echoed,' you don't need to add 'which made her feel lonely and sad.' The reader already feels it. Learn to stop one sentence before you think you should.",
      },
    ],
    exercises: [
      {
        prompt:
          "Rewrite this paragraph for three different audiences: (1) a casual blog post, (2) a professional report, (3) an academic paper:",
        text: "Companies that let employees work from home see productivity go up by about 13%. But some workers feel lonely and disconnected when they work remotely all the time.",
        hint: "Same facts, different tone, vocabulary, and sentence structure for each audience.",
      },
      {
        prompt:
          "'Show, don't tell' \u2014 rewrite this passage using only concrete details and actions. Never name an emotion directly:",
        text: "The man was very tired after a long day at work. He was hungry and wanted to eat dinner. He was also stressed about a big presentation the next day.",
        hint: "What does exhaustion look like physically? What does he see when he opens the fridge? How does stress manifest in his body? Show us the scene.",
      },
      {
        prompt:
          "Replace every clich\u00E9 with an original expression that says the same thing more precisely:",
        text: "At the end of the day, we need to think outside the box and give 110%. It's not rocket science \u2014 we just need to hit the ground running and leave no stone unturned. Let's take a deep dive and move the needle on this low-hanging fruit.",
        hint: "For each clich\u00E9: What do you actually mean? 'Think outside the box' might mean 'try approaches our competitors haven't considered.' Be that specific.",
      },
      {
        prompt:
          "This passage over-explains. Cut it down to only what the reader needs, trusting them to fill in the rest:",
        text: "She walked through the door of the house, entering into the living room area, where she could see that all the furniture had been removed, taken away, leaving the room completely and totally empty with nothing in it at all. This made her feel a wave of deep sadness washing over her, because the empty room reminded her of the fact that everything was changing and nothing would ever be the same again, which was a very difficult thing to accept.",
        hint: "Try: 3 sentences max. Give us the empty room and one specific detail. Let the reader feel the sadness \u2014 don't name it.",
      },
    ],
  },
  {
    id: "argumentation",
    title: "Argumentation & Persuasion",
    icon: "\u2696\uFE0F",
    description:
      "Build arguments that convince through logic, evidence, and structure.",
    intro:
      "Persuasive writing isn't about manipulating readers \u2014 it's about giving them genuine reasons to agree with you. The strongest arguments combine clear logic, solid evidence, and honest engagement with opposing views.",
    theory: [
      {
        title: "The anatomy of an argument",
        explanation:
          "Every argument has three parts: a claim (what you believe), evidence (why you believe it), and reasoning (how the evidence supports the claim). Most weak arguments skip the third part. They state a claim and present evidence, but don't explain the connection. Example: Claim \u2014 'Schools should start at 9 AM.' Evidence \u2014 'Teen circadian rhythms shift by 1\u20132 hours during puberty.' Reasoning \u2014 'Starting at 9 AM aligns with biology, allowing teens to get the 8\u201310 hours of sleep the CDC recommends, which improves attention, memory, and test performance.'",
      },
      {
        title: "Types of evidence and their relative strength",
        explanation:
          "Not all evidence is equal. From strongest to weakest: (1) Peer-reviewed studies and meta-analyses. (2) Government and institutional data/statistics. (3) Expert testimony from credentialed authorities. (4) Case studies and documented examples. (5) Logical reasoning and analogies. (6) Personal anecdotes and individual experience. The weakest writers rely heavily on 5 and 6. The strongest use 1\u20133 as their foundation and supplement with 4\u20136 for vividness.",
      },
      {
        title: "Steel-man the opposition",
        explanation:
          "A straw-man argument misrepresents the opposing view to make it easier to knock down. A steel-man argument presents the strongest possible version of the opposing view, then addresses it. Steel-manning is counterintuitive \u2014 it feels like you're helping the other side. But it actually makes you more persuasive for three reasons: (1) It shows intellectual honesty. (2) It demonstrates you've thought deeply about the issue. (3) If you can defeat the strongest version of the counterargument, the reader has no escape route.",
      },
      {
        title: "The most common logical fallacies",
        explanation:
          "Ad Hominem: attacking the person instead of their argument. Straw Man: misrepresenting someone's argument to defeat a weaker version. False Dichotomy: presenting only two options when more exist. Appeal to Authority: 'A celebrity endorsed it, so it must be good.' Slippery Slope: 'If we allow X, then Y and Z will inevitably follow.' Circular Reasoning: using your conclusion as your premise. Hasty Generalization: drawing broad conclusions from small samples. Learn to spot these in others' writing AND in your own.",
      },
      {
        title: "Concession and qualification",
        explanation:
          "The most persuasive writers are comfortable with nuance. They don't claim certainty when they have probability. They make concessions where warranted: 'While it's true that remote work can reduce collaboration, the data shows that for individual-focused tasks, productivity increases by 13%.' Qualifying your claims with 'tends to,' 'in most cases,' 'research suggests' makes you more credible, not less. Absolute claims ('always,' 'never,' 'everyone') invite easy refutation.",
      },
      {
        title: "Emotional appeal: legitimate vs. manipulative",
        explanation:
          "Emotion in persuasive writing is not inherently dishonest. A vivid story about a real person affected by a policy can be powerful and legitimate evidence. The line is crossed when emotion replaces evidence or when it's used to bypass logical thinking. The strongest persuasive writing combines logos (logic), ethos (credibility), and pathos (emotion). Lead with logic and evidence. Establish credibility through fairness and expertise. Then use emotion to make the stakes feel real.",
      },
    ],
    exercises: [
      {
        prompt:
          "Identify every logical fallacy in this passage and rewrite it as a sound argument:",
        text: "We shouldn't listen to Dr. Smith's research on climate change because she once got a parking ticket. Besides, either we ban all fossil fuels tomorrow or we accept total environmental destruction. Everyone knows that green energy is the future \u2014 my neighbor installed solar panels and loves them. If we start regulating emissions, next they'll be telling us what to eat and where to live.",
        hint: "Ad hominem (parking ticket), false dichotomy (ban or destruction), hasty generalization (one neighbor), slippery slope (emissions \u2192 food control). Fix each one.",
      },
      {
        prompt:
          "Take this weak argument and strengthen it with evidence, reasoning, and a steel-manned counterargument:",
        text: "Schools should start later because teenagers are tired in the morning. Everyone knows teens like to sleep in. It would be better for everyone.",
        hint: "Add CDC sleep data, circadian rhythm research, test score studies. Then address the counterargument about parents' work schedules and bus logistics.",
      },
      {
        prompt:
          "Turn this opinion into a structured claim \u2192 evidence \u2192 reasoning argument (write 2\u20133 paragraphs):",
        text: "I think reading books is better than watching TV.",
        hint: "What specific aspect is better? Comprehension? Vocabulary? Attention span? Pick one, find evidence, explain the mechanism.",
      },
      {
        prompt:
          "This argument is all logic and no emotion. Add a human element without being manipulative:",
        text: "Childhood literacy programs return $7.90 for every $1 invested. Without them, 15% of children reach fourth grade unable to read at basic level. These children are 4x more likely to drop out of high school. Funding should be maintained.",
        hint: "Keep all the data. But open or close with a specific, real-feeling child's story that makes those statistics come alive.",
      },
    ],
  },
  {
    id: "storytelling",
    title: "Narrative & Storytelling",
    icon: "\u{1F4D6}",
    description:
      "Use story structure and techniques to make any writing memorable.",
    intro:
      "Stories are how humans have transmitted knowledge for 100,000 years. Even in nonfiction, business, and technical writing, narrative techniques make your writing stickier and more engaging. This section teaches you the mechanics of storytelling that apply everywhere.",
    theory: [
      {
        title: "Why stories work: the neuroscience",
        explanation:
          "When you read a list of facts, your brain's language-processing regions activate. When you read or hear a story, your brain lights up as if you were experiencing the events yourself \u2014 motor cortex, sensory cortex, emotional centers all fire. Stories trigger oxytocin release, which increases empathy and trust. They're also 22x more memorable than facts alone (Stanford research). This isn't a nice-to-have \u2014 it's biology.",
      },
      {
        title:
          "The basic story structure: situation \u2192 complication \u2192 resolution",
        explanation:
          "Every story \u2014 from a 30-second anecdote to a 500-page novel \u2014 follows this pattern. Situation: establish the world and the characters. 'The team was on track to launch in March.' Complication: something disrupts the status quo. 'Then the lead engineer quit, and we discovered a critical security flaw.' Resolution: the complication is addressed. 'We brought in a contractor, triaged the flaw, and launched three weeks late \u2014 but with a product we trusted.' This pattern works in case studies, presentations, and personal essays.",
      },
      {
        title: "Show character through action, not description",
        explanation:
          "Don't tell us someone is brave, generous, or brilliant. Show them doing something brave, generous, or brilliant. 'She was a dedicated teacher' tells us nothing. 'She stayed until 7 PM every night, tutoring the three students who were falling behind, using problems she wrote herself because the textbook examples didn't click for them' \u2014 that's a dedicated teacher. This applies to business writing too. Don't say 'We're customer-focused.' Say 'When the outage hit, three engineers cancelled their weekends to hand-call every affected customer.'",
      },
      {
        title: "Specific details create believability",
        explanation:
          "Compare: 'He drove to the store' vs. 'He drove the rusting Civic to the Walgreens on 5th and Polk.' The second feels real because of the details. Your brain assumes someone who knows these details must be telling the truth. In nonfiction, specific details signal authority: you were there, you did the research, you know the subject deeply. The details don't need to be unusual \u2014 just specific.",
      },
      {
        title: "Pacing: controlling speed through sentence structure",
        explanation:
          "Short sentences speed up. They create urgency. Tension. Movement. Long, winding sentences with multiple clauses, asides, and descriptive elements slow the reader down, making them linger over the details, absorb the atmosphere, and settle into the world you're building before the next moment of action arrives. Use short sentences for action, revelations, and turning points. Use long sentences for description, reflection, and buildup.",
      },
      {
        title: "The hook: earning the reader's first 10 seconds",
        explanation:
          "You have about 10 seconds \u2014 roughly one sentence \u2014 to convince a reader to keep going. A strong hook does one of these: (1) Drops the reader into the middle of action. 'The building was on fire and it was my fault.' (2) Makes a surprising claim. 'Everything you know about productivity is wrong.' (3) Creates a mystery. 'The envelope had been sitting on the kitchen table for three days before she worked up the nerve to open it.' (4) States a vivid, specific fact. 'Humans share 60% of their DNA with bananas.' Don't start with context, background, or definitions.",
      },
    ],
    exercises: [
      {
        prompt:
          "Turn these dry facts into a short narrative using situation \u2192 complication \u2192 resolution:",
        text: "Facts: Startup founded 2020. Built a fitness app. Had 50,000 users in year one. Server costs exceeded revenue. Company ran out of money. Pivoted to B2B corporate wellness. Now profitable with 200 enterprise clients.",
        hint: "Introduce the founders and their vision (situation). Make us feel the crisis (complication). Show the pivot as a dramatic decision with stakes (resolution).",
      },
      {
        prompt:
          "Write two versions of this opening: one that tells, one that shows:",
        text: "Tell version: 'Sarah was a perfectionist who couldn't let things go. She was also extremely organized and detail-oriented, which sometimes annoyed her coworkers.'",
        hint: "For the 'show' version: What does Sarah's desk look like? How does she handle a typo in a document? What does she do before leaving the office? Let her actions reveal her personality.",
      },
      {
        prompt:
          "Write a hook sentence for each of these topics that would make a reader want to continue:",
        text: "Topics: (1) An article about sleep deprivation. (2) A case study about a failed product launch. (3) A personal essay about moving to a new city. (4) A blog post about learning to cook.",
        hint: "For each: open in the middle of action, make a surprising claim, create a mystery, or state a vivid fact. Never start with 'In this article, I will discuss...'",
      },
      {
        prompt:
          "Rewrite this passage twice \u2014 once with short, urgent pacing and once with slow, atmospheric pacing:",
        text: "She walked into the abandoned warehouse. She heard a noise. She turned around. There was someone there.",
        hint: "Fast version: fragments, action verbs, no description. Slow version: long sentences, sensory details, atmosphere. Both describe the same scene.",
      },
    ],
  },
  {
    id: "research",
    title: "Research & Evidence",
    icon: "\u{1F52C}",
    description:
      "Find, evaluate, and integrate evidence that makes your writing credible.",
    intro:
      "Writing without evidence is just opinion. Research is what transforms personal belief into persuasive argument. But research isn't just about finding supporting facts \u2014 it's about evaluating sources, handling data honestly, and integrating evidence smoothly.",
    theory: [
      {
        title: "Primary vs. secondary vs. tertiary sources",
        explanation:
          "Primary sources are original materials: raw data, original research papers, eyewitness accounts, speeches, legal documents. Secondary sources analyze or interpret primaries: textbooks, review articles, biographies, news reports. Tertiary sources compile and summarize: encyclopedias, Wikipedia, databases. Good writing uses primarily primary and secondary sources. If Wikipedia says something interesting, follow its citation to the original source and cite that instead.",
      },
      {
        title: "Evaluating source credibility",
        explanation:
          "Use the CRAAP test: Currency (how recent?), Relevance (does it address your specific question?), Authority (who wrote it and what are their credentials?), Accuracy (is it supported by evidence? Can you verify claims?), Purpose (is it objective or selling something?). Red flags: no author listed, no sources cited, emotionally charged language, published by an advocacy group without disclosure. Be especially skeptical of sources that confirm what you already believe \u2014 confirmation bias is the biggest threat to honest research.",
      },
      {
        title: "Integrating evidence smoothly",
        explanation:
          "Evidence should support your argument, not replace it. Don't just drop a quote and move on. Follow the ICE method: Introduce the source (who said it and why they're credible), Cite the evidence (the quote, statistic, or finding), and Explain its significance (how it supports your specific point).",
        example: {
          before:
            "Climate change is a problem. 'Global temperatures have risen 1.1\u00B0C since pre-industrial times.' We need to act now.",
          after:
            "According to the IPCC's 2023 synthesis report, global temperatures have already risen 1.1\u00B0C above pre-industrial levels \u2014 crossing the threshold at which coral reef die-off, crop yield decline, and extreme weather events become significantly more likely. This isn't a future prediction; it's current reality measured across 150 years of data.",
        },
      },
      {
        title: "Paraphrasing vs. quoting",
        explanation:
          "Quote directly only when the exact words matter \u2014 when the phrasing is memorable, when the authority of the speaker is important, or when paraphrasing would change the meaning. In most cases, paraphrasing is better because it integrates the evidence into your own writing style. 'A 2023 Gallup study found that 56% of employees prefer hybrid work arrangements' (paraphrase is fine \u2014 the exact words of the study don't matter, the data does).",
      },
      {
        title: "Data honesty and intellectual integrity",
        explanation:
          "Cherry-picking data that supports your argument while ignoring contradictory evidence is intellectually dishonest \u2014 and readers can often tell. If a study supports your claim but has significant limitations, note them. If the evidence is mixed, say so. Writing 'Research suggests' rather than 'Research proves' is more honest and, paradoxically, more persuasive. Readers trust writers who acknowledge complexity.",
      },
    ],
    exercises: [
      {
        prompt:
          "This passage drops evidence without integrating it. Rewrite using the ICE method (Introduce, Cite, Explain):",
        text: "Breakfast is the most important meal. 'Students who eat breakfast score 17% higher on standardized tests.' Schools should provide breakfast programs. '44% of students skip breakfast due to lack of access.' The solution is obvious.",
        hint: "Who conducted these studies? Why are they credible? HOW does each statistic support the argument? Connect the dots for the reader.",
      },
      {
        prompt:
          "Evaluate these sources for a paper about smartphone effects on teenagers. Rank them and explain why:",
        text: "Source A: A 2024 meta-analysis of 87 studies published in The Lancet. Source B: A blog post titled '10 Reasons Phones Are Destroying Our Kids' by a parenting influencer. Source C: A 2022 survey by a phone manufacturer showing teens use phones responsibly. Source D: Interview data from 200 teenagers conducted by university researchers. Source E: A Wikipedia article on smartphone addiction.",
        hint: "Consider bias, methodology, credentials, and peer review for each. Who has motivation to skew results?",
      },
      {
        prompt:
          "Paraphrase these quotes, then decide which ONE should remain as a direct quote and explain why:",
        text: "1. 'The only thing we have to fear is fear itself.' \u2014 FDR\n2. 'Participants in the experimental group showed a 23% improvement in recall accuracy compared to the control group (p < 0.05).' \u2014 Chen et al., 2023\n3. 'I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin but by the content of their character.' \u2014 MLK Jr.",
        hint: "Scientific data is usually better paraphrased. Famous, powerful phrasing should stay as a direct quote.",
      },
      {
        prompt:
          "This argument cherry-picks data. Identify the dishonesty and rewrite with balanced evidence:",
        text: "Electric cars are terrible for the environment. Mining lithium for batteries devastates local ecosystems, and battery production generates 74% more CO2 than building a gas engine. Clearly, we should stick with gasoline vehicles to protect the planet.",
        hint: "The facts cited may be real, but what's missing? What about lifetime emissions? Present the full picture.",
      },
    ],
  },
  {
    id: "editing",
    title: "Editing & Revision",
    icon: "\u{1F50D}",
    description:
      "Transform rough drafts into polished writing through systematic revision.",
    intro:
      "Editing is where writing becomes good. First drafts are about getting ideas down \u2014 revision is about making them clear, compelling, and correct. Professional writers spend more time editing than drafting. This section teaches you a systematic approach to revision.",
    theory: [
      {
        title: "The four editing passes",
        explanation:
          "Don't try to fix everything at once. Edit in four distinct passes: (1) STRUCTURAL edit \u2014 Is the overall organization logical? Are the right ideas in the right order? (2) CONTENT edit \u2014 Is each point developed enough? Is the evidence convincing? (3) CLARITY edit \u2014 Is each sentence clear and concise? Are there filler words, nominalizations, passive voice? (4) POLISH edit \u2014 Grammar, spelling, punctuation, formatting. Always do them in this order. There's no point polishing a sentence that you're going to cut in the structural pass.",
      },
      {
        title: "Time separation: the secret weapon",
        explanation:
          "The single most effective editing technique is putting your draft away and coming back to it later. A few hours minimum, ideally overnight. When you return, you see it with fresh eyes \u2014 almost like reading someone else's work. Sentences that seemed fine yesterday suddenly feel awkward. Gaps in logic become obvious. If you don't have time for a break, try changing the font, printing it out, or reading it on a different device. Anything that disrupts your familiarity helps.",
      },
      {
        title: "Read aloud \u2014 your ear catches what your eyes miss",
        explanation:
          "Reading your work aloud is almost embarrassingly effective. Your ear detects awkward rhythm, repetitive sentence structure, accidental rhymes, and unnatural phrasing that your eyes glide over. If you stumble when reading a sentence aloud, your reader will stumble too. If you run out of breath, the sentence is too long. If you sound bored reading it, your reader will be bored reading it. Do it even though it feels silly.",
      },
      {
        title: "The 10% cut",
        explanation:
          "After completing your draft, try to cut 10% of the total word count. In a 1,000-word piece, find 100 words to remove. This forces you to find and eliminate filler, redundancy, and passages that don't earn their place. You'll find that almost every piece of writing can lose 10% and be better for it. Don't just trim at the sentence level. Look for entire paragraphs that don't advance your point.",
      },
      {
        title: "Kill your darlings",
        explanation:
          "Every writer has 'darlings' \u2014 sentences or passages they're particularly proud of. Often, these darlings don't actually serve the piece. They're there because you enjoyed writing them, not because the reader needs them. If a brilliant metaphor distracts from your point, cut it. If a fascinating tangent derails your argument, cut it. Save it for another piece. The discipline of cutting good writing that doesn't fit is what separates amateurs from professionals.",
      },
      {
        title: "Reverse outline: diagnose structural problems",
        explanation:
          "A reverse outline is an editing technique where you read your completed draft and write a one-sentence summary of what each paragraph actually says (not what you intended it to say). Then read your summaries in sequence. Do they form a logical progression? Are there gaps? Repetitions? Paragraphs that don't fit? This technique reveals structural problems that are invisible when you're reading the full text.",
      },
      {
        title: "Common editing checklist",
        explanation:
          "Search your draft for these common issues: (1) Sentences starting with 'There is' or 'It is' \u2014 restructure with real subjects. (2) Passive voice \u2014 convert to active unless passive is intentional. (3) Adverbs ending in '-ly' \u2014 check if a stronger verb eliminates the need. (4) Paragraphs longer than 5\u20136 sentences \u2014 check if they contain multiple ideas. (5) Repeated words within the same paragraph. (6) 'Very,' 'really,' 'quite,' 'just,' 'actually' \u2014 delete them. (7) Sentences with more than one 'and' \u2014 consider splitting. (8) Any sentence over 35 words \u2014 check if it should be two sentences.",
      },
    ],
    exercises: [
      {
        prompt:
          "Perform a radical cut on this paragraph \u2014 get it under 20 words while keeping the core meaning:",
        text: "In today's rapidly changing modern world of today, there are a great many people out there who find themselves in a situation where they are really struggling with the particular and specific task of writing in a clear and effective manner that communicates their ideas to the reader in a way that is easy to understand and comprehend.",
        hint: "This paragraph has massive redundancy. 'Modern world of today'? 'Clear and effective'? 'Understand and comprehend'? The core idea is about 10 words.",
      },
      {
        prompt:
          "This paragraph has two sentences that don't belong. Identify them and explain why they break the paragraph's focus:",
        text: "Solar energy adoption has grown 40% annually over the past decade. Panel efficiency has improved dramatically, with modern cells converting 22% of sunlight to electricity. My neighbor just installed a swimming pool. Government subsidies have made installation more affordable for homeowners, with federal tax credits covering up to 30% of costs. I've been thinking about remodeling my kitchen. Manufacturing improvements have also cut panel prices by 90% since 2010.",
        hint: "Read the first sentence (topic sentence). Does each subsequent sentence support the topic of solar energy adoption?",
      },
      {
        prompt:
          "Create a reverse outline of this passage \u2014 one-sentence summary per paragraph. Then identify the structural problem:",
        text: "P1: 'Electric vehicles are becoming mainstream, with global sales tripling since 2020.'\n\nP2: 'The biggest challenge is charging infrastructure. Rural areas have almost no fast-charging stations.'\n\nP3: 'Tesla was founded in 2003 by Martin Eberhard and Marc Tarpenning, with Elon Musk joining as chairman in 2004.'\n\nP4: 'Battery technology has improved, with costs falling 89% since 2010.'\n\nP5: 'Governments are offering incentives, including tax credits up to $7,500 in the US.'",
        hint: "Summarize each paragraph in 5\u20138 words. Does the sequence form a logical progression? Does paragraph 3 fit?",
      },
      {
        prompt:
          "Revise this draft email through all four editing passes. Show your final version:",
        text: "hey, so like the project is gonna be late because stuff happened and we couldn't get the thing done in time. the vendor didn't deliver the components when they said they would and also there was a bug we found that took really long to fix. maybe we can talk about it later or whatever. also we probably need more budget for the extra work. let me know your thoughts.",
        hint: "Pass 1 (Structure): Lead with key message. Pass 2 (Content): Add specifics. Pass 3 (Clarity): Remove filler. Pass 4 (Polish): Professional tone, grammar.",
      },
      {
        prompt:
          "Apply the common editing checklist to this passage \u2014 fix every issue you find:",
        text: "There are many very important reasons why it is really essential to actually exercise on a regular basis. It was found by researchers that physical activity can definitely help with weight management. Running was done by the participants for 30 minutes daily. This really, quite significantly improved their overall health outcomes and basically made them a lot healthier in a very general sense.",
        hint: "Check for: 'there are,' 'it is/was,' passive voice, adverbs (-ly), 'very/really/quite/actually/basically/definitely,' vague language.",
      },
    ],
  },
  {
    id: "audience",
    title: "Audience & Purpose",
    icon: "\u{1F3AF}",
    description:
      "Write for someone specific \u2014 because writing for everyone means writing for no one.",
    intro:
      "The most important question you can ask before writing is: Who am I writing for, and what do I want them to do after reading this? Every other decision \u2014 word choice, tone, structure, length, evidence \u2014 flows from the answer.",
    theory: [
      {
        title: "Define your audience before you write a single word",
        explanation:
          "Before writing, answer these questions: Who will read this? What do they already know about the topic? What do they need to know? What are their concerns, objections, or questions? What action do I want them to take? A software architecture document read by engineers needs different language, depth, and structure than a product summary read by executives. Writing that fails to consider the audience isn't bad writing \u2014 it's writing for the wrong reader.",
      },
      {
        title: "The curse of knowledge",
        explanation:
          "Once you know something, it's almost impossible to remember what it was like not to know it. This is the curse of knowledge, and it's the #1 cause of unclear writing. An expert writing about their field unconsciously uses jargon, skips 'obvious' steps, and assumes shared context that the reader doesn't have. The fix: imagine a specific person reading your work \u2014 someone who is smart and motivated but not an expert in your specific area. Write for that person.",
      },
      {
        title: "Match depth to the reader's needs",
        explanation:
          "Different audiences need different levels of detail. Think of it as three layers: (1) Executive summary \u2014 the what and why in 2\u20133 sentences. For decision-makers who need the bottom line. (2) Standard explanation \u2014 the what, why, and how in a few paragraphs. For informed but non-expert readers. (3) Deep dive \u2014 the full details, methodology, and caveats. For specialists. Many documents should include all three layers, allowing readers to engage at their preferred depth.",
      },
      {
        title: "Anticipate questions and objections",
        explanation:
          "Good writers answer the reader's questions before they have to ask. As you write, pause and think: 'What would a reader ask at this point?' If you mention a statistic, the reader thinks 'Where is that from?' If you propose a solution, the reader thinks 'What about the cost?' Address these questions inline. Each unaddressed question erodes trust and creates friction.",
      },
      {
        title: "Purpose drives format",
        explanation:
          "Once you know your purpose, the format often suggests itself. Informing \u2192 structure for easy scanning (headings, bullet points, summaries). Persuading \u2192 structure for building a case (thesis \u2192 evidence \u2192 counterargument \u2192 conclusion). Instructing \u2192 structure for sequential action (numbered steps, visual aids). Entertaining \u2192 structure for narrative momentum (hook \u2192 conflict \u2192 resolution). Mixing purposes without signaling the shift confuses readers.",
      },
      {
        title: "Context setting: give readers what they need to understand you",
        explanation:
          "Never assume context. Begin by briefly establishing the shared ground \u2014 what the reader already knows \u2014 then quickly move to new information. In an email: 'Following up on our meeting about the Q3 budget (Tuesday)...' gives enough context to orient the reader. In a report: a one-paragraph background section prevents confusion. The goal is to give just enough context \u2014 too little creates confusion, too much wastes the reader's time.",
      },
    ],
    exercises: [
      {
        prompt:
          "Rewrite this technical explanation for three different audiences: (1) a fellow engineer, (2) a product manager, (3) a non-technical executive:",
        text: "The API endpoint /v2/users accepts GET requests with optional query parameters for pagination (limit, offset) and filtering (status, created_after). It returns a JSON array of user objects with nested address objects. Rate-limited to 100 requests per minute per API key. Authentication via Bearer token in the Authorization header.",
        hint: "Engineer: keep technical details, add implementation notes. PM: focus on what it does and limitations. Executive: explain in business terms what capability this provides.",
      },
      {
        prompt:
          "This email lacks context. Rewrite it so a recipient who's been on vacation for a week can follow it:",
        text: "Hi team \u2014 just wanted to flag that the thing we discussed is now blocked because of the issue Sarah found. Can we push the timeline? Also, did anyone hear back from the vendor about the other thing? We need to decide by Friday. \u2014 Alex",
        hint: "What thing? What issue? What did Sarah find? Which vendor? What other thing? What decision? Be specific.",
      },
      {
        prompt:
          "Identify the curse-of-knowledge problems in this passage and rewrite it for a general audience:",
        text: "Just set up a reverse proxy with nginx and point it to your upstream on port 3000. Make sure to configure the WebSocket upgrade headers or hot reload won't work. Don't forget to add the CORS middleware before your route handlers, and if you're using JWTs, validate the signature against your JWKS endpoint. Easy peasy.",
        hint: "The writer assumes the reader knows what a reverse proxy, upstream, WebSocket, CORS, JWT, and JWKS are. Either explain these terms or describe the goal without jargon.",
      },
      {
        prompt:
          "Write three versions of this announcement at different depth levels \u2014 executive summary (2 sentences), standard explanation (1 paragraph), and detailed briefing (2\u20133 paragraphs):",
        text: "Facts: The company's main product had a security vulnerability that allowed unauthorized access to user profiles. It was discovered on Monday, patched on Wednesday. 12,000 accounts were potentially affected. No evidence of actual data theft was found. An external security audit has been commissioned.",
        hint: "Executive: key facts + action taken. Standard: what happened, impact, response, next steps. Detailed: technical details, timeline, scope, immediate response, long-term measures.",
      },
    ],
  },
];

export default sections;
