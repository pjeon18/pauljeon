// Case studies, one template for every flagship project. The words are the ones already written for each project
// (cut, not rewritten); Paul edits them in place. Each study is a list of blocks, shown in order inside the project page:
//   text  { h, p: [] }            a heading sentence and its paragraph(s), side by side
//   quote { q, by }               a pull quote on the project's tint
//   pair  { items: [{ src, cap }] }  two phones side by side, a caption under each
//   tabs  { items: [{ tab, src, lead, p }] }  one phone at a time, switched by tabs
//   rows  { items: [{ src, p }] } a phone beside each sentence, alternating sides
//   wide  { p: [], imgs: [] }     sentences, then wide images (a long strip scrolls sideways on a phone)
//   cards { items: [{ t, d, src?, on? }] }  short options side by side; on marks the one chosen
//   table { cols, rows }          two columns, e.g. what testing found and what changed
// Any block but text can take h, a heading sentence above it. A picture's kind is phone (a screen in a frame, the default),
// bare (a picture that already has its device), shot (a desktop screenshot) or clip (a made animation that fills its stage); a study sets its default with frame.
// Rows and tabs take h + p for a heading and smaller text; rows take src2 (with l1, l2) for a before and after.
window.CASES = {
  'homework-helper': {
    island: true,
    facts: [['Timeline', 'October to December 2026'], ['My role', 'Design and the coded prototype, in a team of three'], ['Course', 'CS79 at Harvard'], ['Built', 'Four concept flows in Figma, a coded prototype, two rounds of testing with kids']],
    blocks: [
      { type: 'text', h: 'Students already use AI for homework. The question is how.', p: ['We interviewed seven people: two high-school seniors, three teachers and two principals in Alabama, Massachusetts and Oregon. Everyone we spoke to uses AI, and the concern was the same across the board. Students use it to get an answer instead of understanding how to reach it.', 'One senior told us he takes a picture of the homework and asks for the answers, because his goal was submitting the assignment. A K-8 principal told us that students who rely on AI lose the knowledge as soon as the device is taken away.'] },
      { type: 'quote', q: '“Fix the ability to generate an instant answer. If a kid is working through a math problem, the AI should walk them through the process rather than spitting the answer out.”', by: 'A K-8 teacher, 20 years in education' },
      { type: 'text', h: 'Our moral stance: AI should supplement a student’s reasoning, not replace it.', p: ['We modelled Robo on the CS50 Duck, which explains and asks questions but does not write the code for you. We think this matters most for elementary and middle school students, who are still building their habits for reading, problem-solving and thinking.', 'We also recognised a risk in our own approach. An app that makes AI easy to use could get kids using it earlier and more often. To avoid that, we designed the app so that the only thing it rewards is a well-formed question.'] },
      { type: 'cards', h: 'We prototyped four ideas in Figma.', items: [
        { t: 'Build a question', d: 'Drag blocks into a question. One of them has to be a rule, like “Don’t tell the answer.”', on: true },
        { t: 'Show your try', d: 'A lock on the Ask button. It opens after you write one thing you tried.', on: true },
        { t: 'Coins', d: 'Hints are free. The answer costs five coins from a weekly jar.', on: true },
        { t: 'Teach Robo', d: 'Robo shows his work with one slip in it. You find the slip and tell him the fix.', on: true } ] },
      { type: 'text', h: 'In testing, the four ideas worked better as one app.', p: ['Each one teaches a different part of the same habit: try first, ask a good question, understand what a shortcut costs, and check what the AI tells you. Robo is the character in all four, so I rebuilt the combined flow as a single coded prototype, where one day runs through all four in order.'] },
      { type: 'tabs', items: [
        { tab: 'Guess first', src: 'm/cs/homework-helper/after-build-guess.webp', p: 'Every activity opens with a guess. Any guess counts, and nothing below it unlocks until you make one.' },
        { tab: 'Build the question', src: 'm/cs/homework-helper/after-build-blocks.webp', p: 'The blocks drag with your finger. Ask stays locked until a rule block is in, so Robo can’t spoil it.' },
        { tab: 'The hint', src: 'm/cs/homework-helper/after-build-hint.webp', p: 'The hint types out, then the work appears one line at a time. It stops before the answer.' },
        { tab: 'Your turn', src: 'm/cs/homework-helper/after-answer-right.webp', p: 'You answer it yourself. A wrong pick gets a second hint. A right one gets Robo.' },
        { tab: 'Coins', src: 'm/cs/homework-helper/after-coins-picked.webp', p: 'A hint is free. The answer costs five. Buying it is allowed, and it is counted.' },
        { tab: 'Teach Robo', src: 'm/cs/homework-helper/after-robo-caught.webp', p: 'Robo tried the same problems and slipped once in each. You tap the wrong step and pick the fix.' },
        { tab: 'Done', src: 'm/cs/homework-helper/after-done.webp', p: 'Each activity ends on what you did, in plain words, and goes straight into the next one.' } ] },
      { type: 'text', h: 'We tested it with kids twice.', p: ['Students in the target grades used it on a phone with a parent watching. We asked them to complete the whole day and noted where they stopped, what they said, and what they did not notice.', 'Seven issues came up. Each one is below, with the screen they saw and the screen they see now.'] },
      { type: 'rows', items: [
        { src: 'm/cs/homework-helper/before-5.webp', kind: 'bare', src2: 'm/cs/homework-helper/after-build.webp', l1: 'Tested', l2: 'Changed', h: 'Nobody scrolled.', p: 'The blocks sat below the fold and the first screen looked finished, so kids tapped the grey button and waited. Now the first row of blocks shows above the footer, a chevron bobs while there is more below, and picking a guess glides the screen down to the blocks.' },
        { src: 'm/cs/homework-helper/before-9.webp', kind: 'bare', src2: 'm/cs/homework-helper/after-ticks.webp', l1: 'Tested', l2: 'Changed', h: 'Kids couldn’t see what was finished.', p: 'The done ticks spilled out of their badges, the bottom tabs were three grey words, and several buttons were hard to see. The ticks now sit in solid green badges, the tabs are a segmented control with a white pill, and every secondary colour is a shade darker.' },
        { src: 'm/cs/homework-helper/before-3.webp', kind: 'bare', src2: 'm/cs/homework-helper/after-tomorrow.webp', l1: 'Tested', l2: 'Changed', h: '“Is that it?”', p: 'After the four tools there was nothing, so kids asked whether they were done for good. Home now lists tomorrow and the day after as locked rows. Tapping one shakes it and says come back tomorrow.' },
        { src: 'm/cs/homework-helper/before-1.webp', kind: 'bare', src2: 'm/cs/homework-helper/after-robo-line.webp', l1: 'Tested', l2: 'Changed', h: 'Robo sounded like a grown-up.', p: '“Hints are free. The answer costs. Your call.” One kid asked what “your call” meant. We rewrote every line the way a kids’ app talks: short, pointing at the next step, and with exclamation marks.' },
        { src: 'm/cs/homework-helper/before-8.webp', kind: 'bare', src2: 'm/cs/homework-helper/after-done-title.webp', l1: 'Tested', l2: 'Changed', h: 'Finishing did not feel like a reward.', p: 'The end screen said “Done.” with a full stop, and a full jar refused the coins for catching a slip. Kids read it as being told off. Each activity now ends with its own line, Robo hops, confetti pops from him, and a catch always pays two coins.' },
        { src: 'm/cs/homework-helper/before-11.webp', kind: 'bare', src2: 'm/cs/homework-helper/after-robo-moves.webp', l1: 'Tested', l2: 'Changed', h: 'The robot felt creepy when it did not move.', p: 'One kid said Robo was staring at her. He now breathes, blinks every few seconds, his antenna sways, and he hops when you get one right.' },
        { src: 'm/cs/homework-helper/after-build-hint.webp', h: 'The hint was a paragraph.', p: 'Parents and kids both asked for the steps. Every hint now comes with the fraction work: three lines that appear one at a time, the part that matters lit up, and a note like “Never add the bottoms!” It stops before the answer.' },
        { src: 'm/cs/homework-helper/robo-cheer.webp', kind: 'bare', h: 'Robo in 3D.', p: 'For the film I built Robo in Blender from the same drawing: the breathing, the blink, and the hop he does when you get one right.' } ] },
      { type: 'pair', h: 'Grown-ups see habits, never the questions.', items: [
        { src: 'm/cs/homework-helper/after-parent.webp', cap: 'A parent sets the weekly coins and reads one sentence about the week. When the jar can’t cover an answer, the kid can ask for five more, and it lands here.' },
        { src: 'm/cs/homework-helper/after-teacher-assign.webp', cap: 'A teacher sees the class, never ranked, and can mark a problem hints only. That locks “Just the answer” on the student’s screen.' } ] },
      { type: 'text', h: 'Reflection on our moral stance.', p: ['We set out to make AI use safer for kids, and the result is an app that is deliberately slower than ChatGPT. Every shortcut is still allowed, but every shortcut is visible, to the student and to a grown-up.', 'What a prototype cannot tell us is whether a friendly robot makes kids use AI more often. The parent and teacher views are our answer to that for now: the habits are visible to the adults, and the option to turn off bought answers belongs to the teacher.'] },
    ],
    credit: 'CS79 at Harvard, a team of three with Kim Cortes-Martinez and Jacari Dillard. Interview quotes are from our needfinding and are unattributed by name.',
  },
  'iso-redesign': {
    lead: 'Most dating apps work like an inbox. You keep a dozen chats open, and most of them stop halfway. ISO gives you one person at a time, live, and you only keep talking if you both say yes.',
    overview: ['The first ISO set the rule: one live conversation at a time.', 'The redesign keeps that rule and changes everything around it. White and ink, with color only where someone is live. It adds holding a moment from a chat, Memories in place of saved chats, and set hours when ISO is open.'],
    role: 'I led it end to end over eight days, from the screens in Figma to the coded prototype.',
    did: ['64 screens in Figma', 'Shared colors, type and components', 'A coded prototype that plays its own tour', 'A feature film'],
    tools: ['Figma', 'Figma MCP', 'Claude'],
    facts: [['Timeline', 'Eight days, October 2026'], ['My role', 'Led it end to end'], ['Tools', 'Figma, Figma MCP, Claude'], ['Built', '64 screens and a coded prototype']],
    blocks: [
      { label: 'Context', type: 'text', h: 'Those apps are losing people.', p: ['Bumble went public at $14B. In October 2026 it went private for $1.3B.', 'In one year, Bumble’s paying users fell from 3.8M to 3.2M. At Match Group, paying users fell 6%, and Tinder’s monthly users fell 7%.'] },
      { type: 'quote', q: '“We failed to recognize and respond to changes in the younger demographic, especially Gen Z and what they want.”', by: 'Spencer Rascoff, CEO of Match Group' },
      { type: 'text', h: 'Hinge is the exception.', p: ['It was built around intent instead of volume, and its revenue grew 22% last quarter. Hinge’s founder decided the format itself was the problem. He left to build Overtone, an app with no swiping.', 'ISO starts from the same conclusion. Until this conversation ends, there is nobody else to talk to, so the next step is to meet.'] },
      { label: 'Design', type: 'pair', items: [
        { src: 'm/cs/iso-redesign/v1-home.webp', cap: 'The first version of ISO was orange on every screen.' },
        { src: 'm/cs/iso-redesign/r-home.webp', cap: 'The redesign is white and black. Color only appears as light, like the glowing dot beside the number of people online.' } ] },
      { label: 'The app', type: 'tabs', items: [
        { tab: 'Find someone', src: 'm/cs/iso-redesign/r-searching.webp', p: 'Find someone looks for a person who is online at the same moment. Rings of light spread from your photo while it looks.' },
        { tab: 'Meet', src: 'm/cs/iso-redesign/r-match.webp', p: 'You meet one person, with one question you will both answer.' },
        { tab: 'Talk', src: 'm/cs/iso-redesign/r-room.webp', p: 'You talk live. The ring above the message box shows whose turn it is, and it never ends the chat for you.' } ] },
      { type: 'rows', items: [
        { src: 'm/cs/iso-redesign/c-decide.mp4', poster: 'm/cs/iso-redesign/c-decide.webp', kind: 'ui', h: 'When either of you taps Ready to decide, you both answer Keep talking? in private.', p: 'Both answers show at the same moment. Green appears only here, when you both say yes.' },
        { src: 'm/cs/iso-redesign/r-oneat.webp', p: 'While you are talking with Maya, the queue stays closed. It opens again when the conversation ends.' },
        { src: 'm/cs/iso-redesign/c-hold.mp4', poster: 'm/cs/iso-redesign/c-hold.webp', kind: 'ui', p: 'ISO does not save your chats. To keep part of one, long-press a message and tap where the good part ends.' },
        { src: 'm/cs/iso-redesign/c-feel.mp4', poster: 'm/cs/iso-redesign/c-feel.webp', kind: 'ui', p: 'Then pick the words for how it felt, and add a line for later if you want.' },
        { src: 'm/cs/iso-redesign/r-moment.webp', p: 'The moment keeps their words and shows only their initial. If either of you blocks the other, it is deleted.' },
        { src: 'm/cs/iso-redesign/r-memories.webp', p: 'Memories is private to you. It shows this week’s conversations and the moments you kept.' },
        { src: 'm/cs/iso-redesign/r-opening.webp', p: 'ISO opens at set hours, the same for everyone, so the people looking are online together.' } ] },
      { label: 'Process', type: 'wide', p: ['I redesigned ISO over eight days in October 2026, with Claude assisting my workflow so I could prototype and iterate faster.', 'I built all 64 screens in Figma using Figma MCP, on shared colors, type and components.'],
        imgs: [{ src: 'm/cs/iso-redesign/figma-row.webp', alt: 'The core flow in Figma', strip: true }] },
    ],
    credit: 'Maya’s portrait is from <a href="https://unsplash.com/photos/smiling-woman-at-wooden-table-Ll9YOG20UFI" target="_blank" rel="noopener">Unsplash</a>.',
  },
  'event-countdowns': {
    lead: 'You see a post about a pop-up or a sale, mean to go, and find out it ended after it did. Event Countdowns gives those posts an end date, with a countdown on the photo, one reminder the night before, and a pin on the Map until it’s over.',
    overview: ['Instagram can remind you when something starts, but a post about a pop-up, a sale or a sign-up has no end date.', 'This concept gives event posts one. A countdown sticker sits on the photo, Interested sends one reminder the night before, friends can see who is going, and the Map keeps the pin until it ends.'],
    role: 'Research, design and a working prototype, solo.',
    did: ['Desk research on Instagram’s reminders', 'The sticker, Interested, Map and Saved flows', 'A working prototype on real Instagram screens', 'A self-playing tour and a demo film'],
    tools: ['React', 'TypeScript', 'Framer Motion'],
    facts: [['Timeline', 'October 2026'], ['Kind', 'Instagram concept, unaffiliated'], ['Built on', 'My own screen recordings of Instagram'], ['Built', 'A working prototype, a self-playing tour and a demo film']],
    blocks: [
      { label: 'Context', type: 'text', h: 'Instagram’s reminders all fire before a start time.', p: ['Reminders on feed posts alert you 24 hours before, 15 minutes before, and at the start. The Stories countdown sticker does count to an end, but the Story carrying it is gone after 24 hours.', 'A pop-up running until Saturday has no start time to remind you about, so I designed for the end.'] },
      { label: 'The app', type: 'tabs', items: [
        { tab: 'The post', src: 'm/cs/event-countdowns/feed.webp', h: 'A pop-up, posted with an end date.', p: 'The date sits where the location tag usually goes: “Ends Sat · Exchange Place.”' },
        { tab: 'Interested', src: 'm/cs/event-countdowns/interested.mp4', poster: 'm/cs/event-countdowns/interested-sheet.webp', h: 'Interested is a separate, opt-in tap.', p: 'Saves stay private. Interested sets one reminder for the evening before it ends.' },
        { tab: 'Map', src: 'm/cs/event-countdowns/map-focus.webp', h: 'On the map until it ends.', p: 'Tagged posts usually leave the map after 24 hours. Posts with an end date stay until they end.' },
        { tab: 'Messages', src: 'm/cs/event-countdowns/thread-poll.webp', h: 'The plan lives in Messages.', p: 'The shared post keeps its end date. Friends answer the poll in the thread.' },
        { tab: 'Reminder', src: 'm/cs/event-countdowns/reminder.webp', h: 'Friday evening.', p: 'The reminder arrives the night before. One notification, not a countdown.' },
        { tab: 'After it ends', src: 'm/cs/event-countdowns/feed-ended.webp', h: 'After it ends, it gets out of the way.', p: 'The label says it ended, the post leaves the map, and you can hide it.' } ] },
      { label: 'Design', type: 'cards', h: 'The event part of a post is a countdown sticker.', p: ['The Stories countdown sticker is already end-anchored with Remind me, so people may know it as something that isn’t an ad.'], items: [
        { t: 'Countdown sticker', d: 'Based on Instagram’s Stories countdown sticker. Chosen.', on: true },
        { t: 'Friends pill', d: 'Where “Liked by” sits.' },
        { t: 'Row under the image', d: 'It looked sterile and sat in an ad’s slot, so it could read as an ad.' } ] },
      { label: 'Details', type: 'rows', items: [
        { src: 'm/cs/event-countdowns/upcoming.webp', h: 'Saved keeps track too.', p: 'Upcoming sorts what’s ending soonest. Ended posts move to Past and don’t come back.' },
        { src: 'm/cs/event-countdowns/compose-suggest.webp', h: 'For the person posting.', p: 'The composer suggests a date it found in the caption. Nothing shows on the post until they confirm.' },
        { src: 'm/cs/event-countdowns/published.webp', h: 'Shared, with the date confirmed.', p: 'The label appears only because a person confirmed it.' },
        { src: 'm/cs/event-countdowns/extended.webp', h: 'Changing the date is visible.', p: ['If a business extends, the post says so. A deadline can’t quietly move.', 'The FTC names the “Baseless Countdown Timer”, a deadline that resets, as a dark pattern. A real end date that moves in the open is not one.'] } ] },
      { label: 'Process', type: 'text', h: 'Built on the real Instagram app.', p: ['I built the prototype on my own screenshots of Instagram, with only the new parts drawn on top. A hand-drawn copy of Instagram looked cheap.', 'Other people’s photos, avatars and names are replaced with fictional accounts and stock photos.'] },
    ],
    credit: 'An unaffiliated concept. Accounts are fictional. The FTC staff report is <a href="https://www.ftc.gov/reports/bringing-dark-patterns-light" target="_blank" rel="noopener">Bringing Dark Patterns to Light</a> (2022).',
  },
  pickup: {
    island: true,
    lead: 'Being the designated driver for the group on any trip can get messy sometimes. With Pick Up, arranging pick-ups, ETAs, and the best route becomes easy, letting you drive while keeping you and everyone updated.',
    overview: ['Pick Up is a ride-sharing app for a group of friends. Anyone can say they’re driving, and anyone can ask the group for a ride.', 'The driver gets a plan with a time for each pickup. Riders watch the car on a live map with a time to be outside, and each stop posts to the group chat with how long the driver waited.', 'Up to two cars can be out at once, and an open drive lets friends ask for a seat.'],
    role: 'Product management, design and engineering, solo.',
    did: ['17 user interviews', '39 product decisions, logged with their trade-offs', 'A design system in Figma', 'A working prototype of both the driver’s and the rider’s side'],
    tools: ['Figma', 'React', 'TypeScript'],
    facts: [['Timeline', 'October to November 2026'], ['My role', 'Product management, design and engineering, solo'], ['Research', '17 interviews'], ['Built', '39 logged product decisions, a Figma design system and a working prototype']],
    blocks: [
      { label: 'The app', type: 'tabs', items: [
        { tab: 'Asking for a ride', src: 'm/pickup/ask.mp4', poster: 'm/pickup/ask.webp', p: 'Anyone in the group can say they’re driving, or ask for a ride.' },
        { tab: 'Planning the drive', src: 'm/pickup/plan.mp4', poster: 'm/pickup/plan.webp', p: 'The driver gets a time for every stop. Each rider gets a time to be outside.' },
        { tab: 'Driving', src: 'm/pickup/driving.mp4', poster: 'm/pickup/driving.webp', p: 'Both of them watch the car on the map.' },
        { tab: 'Waiting for a ride', src: 'm/pickup/ride.mp4', poster: 'm/pickup/ride.webp', p: 'In the last minute, the rider’s map zooms in to their own pin.' },
        { tab: 'Waiting for a rider', src: 'm/pickup/door.mp4', poster: 'm/pickup/door.webp', p: 'A wait longer than the driver’s limit turns red.' },
        { tab: 'Onboarding', src: 'm/pickup/onboarding.mp4', poster: 'm/pickup/onboarding.webp', p: 'Sign-up only asks for what changes a run: your pickup spot, your wait time, location and notifications.' } ] },
      { label: 'Features', type: 'rows', items: [
        { src: 'm/pickup/figma/p2-open.webp', h: 'Up to two cars can be out at once.', p: 'On an open drive, friends ask for a seat and the driver approves each one.' },
        { src: 'm/cs/pickup/chat.mp4', kind: 'clip', h: 'Every stop posts to the group chat, with how long the driver waited.', p: 'The app’s updates are flat cards, so they never look like a friend’s message. A wait longer than the driver’s limit turns red.' },
        { src: 'm/pickup/figma/o5-wait.webp', h: 'You set your own wait time when you sign up.', p: 'It becomes the limit at every door on drives you lead.' },
        { src: 'm/pickup/figma/s1-stats.webp', h: 'Stats ranks who drives the most, and who is late the most.', p: 'I made the leaderboard public on purpose, because who drove and who held everyone up is the point of it. If a real group finds it starts fights, each person gets a switch to hide their own row.' } ] },
      { label: 'Design', type: 'pair', h: 'Blue fills the screen only while a car is on its way.', items: [
        { src: 'm/pickup/figma/o0-welcome.webp', cap: 'The welcome, a live run and the arrival are the only blue screens.' },
        { src: 'm/pickup/figma/r5-arrived.webp', cap: 'Everything else stays white, so you can tell at a glance when something is happening.' } ] },
      { type: 'wide', p: ['Every screen was designed in Figma first.', 'Sixteen screens cover both seats, from first launch to the arrival.'], imgs: [{ src: 'm/pickup/figma/board.webp', alt: 'Pick Up’s screens in Figma' }] },
    ],
  },
  'queue-blocks': {
    island: true,
    lead: 'My listening changes through the day, from the commute to work to the gym. On Spotify, every switch means clearing the queue and losing the songs I hadn’t heard yet. Queue Blocks turns the queue into blocks, so whatever you swap out waits on a shelf right where you stopped.',
    overview: ['Spotify’s queue is one list. Switching from your commute to work means clearing it, and the songs you hadn’t heard are deleted.', 'Queue Blocks turns the queue into blocks. A block shrinks as it plays, and one you swap out waits on a shelf, right where you stopped.'],
    role: 'Research, design and a coded prototype, solo.',
    did: ['Four early concepts', 'User testing, and the changes it led to', 'A coded prototype with watch, try and compare modes', 'A demo film'],
    tools: ['HTML', 'CSS', 'JavaScript'],
    facts: [['Timeline', 'October 2026'], ['My role', 'Solo concept project'], ['Kind', 'Spotify queue concept, unaffiliated'], ['Built', 'A prototype with watch, try and compare modes, and a demo film']],
    blocks: [
      { label: 'Context', type: 'pair', h: 'Spotify’s queue is one list.', items: [
        { src: 'm/cs/queue-blocks/today.webp', cap: 'Left is today’s queue.' },
        { src: 'm/cs/queue-blocks/blocks.webp', cap: 'Right is the same day with blocks.' } ] },
      { label: 'Who it’s for', type: 'cards', items: [
        { t: 'People whose listening changes through the day', d: 'Commute, then work, then the gym. They edit the queue every week and keep throwaway playlists to cope. They want to go back to music they were in the middle of without rebuilding it.' },
        { t: 'People who just tap Add to queue', d: 'They never manage the queue. A song they add should play soon, with no new steps. For them, Just add to queue stays one tap.' } ] },
      { label: 'Solution', type: 'wide', h: 'The queue is made of blocks.', p: ['A block shrinks as its songs finish. Swap one out and it waits on the shelf, right where you stopped.'], imgs: [{ src: 'm/cs/queue-blocks/structure.webp', alt: 'Deep Work playing in the queue, Commute waiting on the shelf with ten songs left' }] },
      { type: 'tabs', h: 'One day with blocks.', items: [
        { tab: '7:45', src: 'm/cs/queue-blocks/queue.webp', p: 'The commute is one block of twelve songs.' },
        { tab: '9:00', src: 'm/cs/queue-blocks/swap.mp4', poster: 'm/cs/queue-blocks/swap-poster.webp', p: 'Deep Work swaps in. Commute goes to the shelf with ten left.' },
        { tab: '17:30', src: 'm/cs/queue-blocks/gap.webp', p: 'Gym lines up for later. A gap opens where a block will land.' },
        { tab: '18:45', src: 'm/cs/queue-blocks/played.webp', p: 'Commute picks up where it stopped. Played shows what you already heard.' } ] },
      { label: 'Explorations', type: 'cards', h: 'Four concepts, one model.', items: [
        { src: 'm/cs/queue-blocks/concept-A.webp', kind: 'bare', t: 'Queue and Shelf', d: 'Lives in the queue screen people already use. Chosen.', on: true },
        { src: 'm/cs/queue-blocks/concept-B.webp', kind: 'bare', t: 'Groups', d: 'Clear, but the swap hides behind buttons.' },
        { src: 'm/cs/queue-blocks/concept-C.webp', kind: 'bare', t: 'Deck', d: 'Easy to glance at, but it fights the artwork on Now Playing.' },
        { src: 'm/cs/queue-blocks/concept-D.webp', kind: 'bare', t: 'Workbench', d: 'The most expressive, and the furthest from where people queue.' } ] },
      { label: 'Decisions', type: 'rows', h: 'Decisions and what they cost.', items: [
        { src: 'm/cs/queue-blocks/gap.mp4', poster: 'm/cs/queue-blocks/gap-poster.webp', h: 'Show where a drop will land.', p: ['The blocks around the pointer slide apart and leave a dashed gap.', 'Cost: more motion on screen, so the spring is quick and settles in a quarter second.'] },
        { src: 'm/cs/queue-blocks/song-menu.webp', h: 'Every drag has a tap.', p: ['Tap a song for Move to, Play next and Remove. Every block action is in its menu.', 'Cost: two ways to do one thing. Drag is hard to discover and isn’t accessible on its own.'] },
        { src: 'm/cs/queue-blocks/block-menu.webp', h: 'Menus as bento, not lists.', p: ['Spotify’s long menus give the main action the same weight as the rarest one. Related actions now sit together and the likely one is the big tile.', 'Cost: less room for labels on rare actions.'] },
        { src: 'm/cs/queue-blocks/pick-block.webp', h: 'Just add to queue stays one tap.', p: ['Adding a song asks for a block, but the first tile skips the choice and adds it to the end of the queue.', 'Cost: a loose “Added songs” group that isn’t a real block.'] },
        { src: 'm/cs/queue-blocks/album.webp', h: 'Albums become blocks in one tap.', p: ['Building blocks song by song was the biggest barrier. People already have albums and playlists.', 'Cost: these blocks skip Keep a copy, since the original still exists.'] },
        { src: 'm/cs/queue-blocks/last-24h.webp', h: 'The queue remembers.', p: ['Back returns the last song to its block. Everything you queued in the last 24 hours stays one tap away, played or not.', 'Cost: Played folds to one row and the 24 hour list sits at the end of the shelf, so neither takes space from what’s next.'] } ] },
      { label: 'Research', type: 'table', h: 'Feedback from user testing.', cols: ['What came up', 'What changed'], rows: [
        ['“Rail” meant nothing to people', 'Renamed to Queue, with Now playing and Next in queue'],
        ['Drops felt blind', 'A gap opens where the block will land'],
        ['Blocks didn’t read as lists of songs', 'Every block folds and unfolds from its header'],
        ['No way to combine blocks at an exact point', 'Drop between two songs to merge'],
        ['No way back, and the queue forgot', 'Back, Played, and a 24 hour list of everything queued'],
        ['Adding songs was a dump of lists', 'Search, then recommended, then frequently queued'],
        ['Action lists were hard to use', 'Bento menus with related actions together'],
        ['No sense of how far into the song you were', 'A thin green meter on the playing row'],
        ['On a phone, the shelf and queue wouldn’t scroll', 'Blocks drag on a short hold, swipes scroll'] ] },
      { label: 'Next', type: 'cards', h: 'What ships first.', items: [
        { t: 'Must', d: 'Blocks, the shelf, swap, shrinking as songs play, the block picker with Just add to queue, albums as blocks' },
        { t: 'Should', d: 'The insert gap, folding, Back and Played, the 24 hour list, Move to' },
        { t: 'Could', d: 'Split, merge, duplicate, rename, Keep a copy, shelf cleanup' },
        { t: 'Not yet', d: 'Shuffle inside a block, shared Jam queues, syncing the shelf across devices' } ] },
      { type: 'text', h: 'How it would be measured.', p: ['The main number is sessions where someone resumes a block from the shelf.', 'Queue clears and playlists deleted within a week should both fall.', 'Adding a song must not get slower for people who never touch blocks.'] },
    ],
    credit: 'An unaffiliated concept. Album art belongs to its owners.',
  },
  pathways: {
    island: true,
    lead: 'Families visit Harvard Yard with kids who don’t care much about old buildings. Harvard Pathways turns the kid into a Harvard student with a five-question quiz, and then the whole family walks that student’s day on campus.',
    overview: ['We interviewed visitors in Harvard Yard, prototyped four ideas, and tested the one we kept with families.', 'The final version has the quiz, a route for the day, a stamp at every stop, and a student ID at the end.'],
    role: 'One of a team of three, with Carolyn Dorantes and Kim Cortes-Martinez. I built the hi-fi flows in Figma.',
    did: ['Interviews with 10 groups of visitors', 'Four prototyped ideas', 'Wireframes through hi-fi in Figma', 'Four usability tests'],
    tools: ['Figma', 'Figma MCP', 'Claude'],
    facts: [['Course', 'CS79 at Harvard'], ['Timeline', 'Fall 2026'], ['Team', 'Three, with Carolyn Dorantes and Kim Cortes-Martinez'], ['Tools', 'Figma, Figma MCP, Claude']],
    blocks: [
      { label: 'Research', type: 'text', h: 'We interviewed 10 groups of visitors in Harvard Yard.', p: ['Three were families visiting with their kids.', 'The parents wanted to pass on the feel of the place. Most had been once, years ago, or never.', 'And telling a kid they could go here someday meant very little.'] },
      { type: 'quote', q: 'How can we empower parents of young children who have no connection to Harvard to become personalized tour guides for their children on campus?' },
      { label: 'Explorations', type: 'cards', h: 'We prototyped four ideas.', items: [
        { t: 'Trip recommender', d: 'Families post tips for each other and keep a photo album of the trip.' },
        { t: 'Scavenger hunt', d: 'Solve a riddle or photograph an object to unlock its story.' },
        { t: 'I Spy', d: 'Clues written the way a kid sees things, like a man on a chair.' },
        { t: 'Harvard Pathways', d: 'A quiz makes you a Harvard student. Then you walk their day.', on: true } ] },
      { type: 'text', h: 'Then we combined them into one app, with stamps and points, and tested it with families.', p: ['It tried to do everything. We kept Harvard Pathways, because it gave older kids a reason to care about each building.'] },
      { label: 'Concept', type: 'text', h: 'A five-question quiz picks one of four Harvard students for the kid to become.', p: ['We bet that families would follow a route more willingly if it came from the kid’s own answers.', 'And that a kid who is the student stays longer at a building where they have class.'] },
      { label: 'Design', type: 'wide', p: ['We wireframed the whole flow in Figma first, from the quiz to the end of the day.'], imgs: [{ src: 'm/cs/pathways/wire-strip.webp', alt: 'The Harvard Pathways wireframe flow in Figma', strip: true }] },
      { type: 'pair', h: 'Then the same screen, through four passes.', items: [
        { src: 'm/cs/pathways/s-model.webp', cap: 'Sketch' },
        { src: 'm/cs/pathways/w-you.webp', cap: 'Wireframe' },
        { src: 'm/cs/pathways/m-you.webp', cap: 'Medium-fi' },
        { src: 'm/cs/pathways/a-you-cs.webp', cap: 'Hi-fi, tested' } ] },
      { type: 'text', h: 'We tested medium-fi with three families.', p: ['A teen understood it right away. A younger kid struggled with the words and ignored the map.', 'So we narrowed it to kids from 10 to 17.', 'For hi-fi, I built one student’s flow by hand in Figma. Claude, through the Figma MCP, built the other three on the same variables.'] },
      { label: 'Testing', type: 'rows', h: 'Then four usability tests, each with a visitor role to play.', items: [
        { src: 'm/cs/pathways/a-you-cs.webp', src2: 'm/cs/pathways/result.webp', l1: 'Tested', l2: 'Changed', p: 'A middle schooler who expected math was shocked to get a Computer Science student. Now every profile says why you got it, and shows where your classes meet.' },
        { src: 'm/cs/pathways/a-day-art.webp', src2: 'm/cs/pathways/f-day-art.webp', l1: 'Tested', l2: 'Changed', p: 'A returning visitor had already seen the John Harvard statue and could not skip it. Now every stop can be skipped and added back.' },
        { src: 'm/cs/pathways/a-emerson.webp', src2: 'm/cs/pathways/f-emerson.webp', l1: 'Tested', l2: 'Changed', p: 'The fact at Emerson Hall gave away the answer to its own task. Now the answer waits behind a button.' } ] },
      { label: 'The app', type: 'tabs', items: [
        { tab: 'Quiz', src: 'm/cs/pathways/q1.webp', p: 'Five questions, one per screen. Go back and change an answer without starting over.' },
        { tab: 'Your student', src: 'm/cs/pathways/f-phil-you.webp', p: 'The first answer picks the student. Reading and debating makes you a first-year in Hollis Hall.' },
        { tab: 'Your major', src: 'm/cs/pathways/f-astro-major.webp', p: 'Every major shows how common it is, from Harvard’s 2024 graduation numbers.' },
        { tab: 'Your day', src: 'm/cs/pathways/day.webp', p: 'Your Day shows the route, the time left, and which stops are must-see.' },
        { tab: 'Each stop', src: 'm/cs/pathways/stop.webp', p: 'Each stop says what you do there, gives you something to try, and one fact.' } ] },
      { type: 'rows', items: [
        { src: 'm/cs/pathways/stamps.mp4', kind: 'clip', h: 'For the final demo, every check-in stamps a card.', p: 'Six stops, six stamps.' },
        { src: 'm/cs/pathways/idcard.webp', kind: 'bare', p: 'Then the day ends on a student ID with your year, major, House and stamps.' } ] },
      { label: 'Reflection', type: 'text', h: 'What we learned.', p: ['A result only feels chosen when the kid can see why they got it.', 'Real photos matter in a product about finding real places. Every building photo here is a real, credited one.', 'Career outcomes by major and a leaderboard can wait. The career data needs a real source first.'] },
    ],
    credit: 'With Carolyn Dorantes and Kim Cortes-Martinez. Building photos from Wikimedia Commons. <a href="https://www.figma.com/proto/I4cEOdyCjuai9axtngVx8G/Harvard-Pathways?node-id=213-112&starting-point-node-id=213-112" target="_blank" rel="noopener">Open the Figma prototype</a>.',
  },
  studdy: {
    frame: 'shot',
    lead: 'I study better when other people are around. Studdy is a café you study in with other people, where everyone shares the same focus clock and every minute you focus earns something for your room.',
    overview: ['Studdy is live and installable. It has real accounts, live presence so you can see who’s studying, and an economy the server checks so nobody can fake their hours.', 'Two friends studied in it every day while I built it, and a lot of what’s below came from them.'],
    role: 'Product, design and engineering, solo.',
    did: ['Research into how people study together', 'Art direction and lighting', 'The bean economy', 'Field testing with daily players'],
    tools: ['three.js', 'TypeScript', 'Supabase'],
    facts: [['My role', 'Product, design and engineering, solo'], ['Stack', 'three.js, TypeScript, Supabase, PWA'], ['Status', 'Shipped, live and field-tested'], ['Built', 'Real accounts, live presence and a server-checked economy']],
    blocks: [
      { label: 'The app', type: 'rows', items: [{ src: 'm/cs/studdy/loop.webp', h: 'You pick a seat and a focus timer starts.', p: ['Every café runs on the same clock, 25 minutes of work and then a 5 minute break, and chat only opens during the breaks.', 'Each minute you focus earns a bean. You can spend beans on furniture, hats or a café cat, but never on anything that puts you ahead of someone else.'] }] },
      { type: 'text', label: 'Context', h: 'I’m not the only one.', p: ['Study with me videos, where someone films themselves studying for hours, started in South Korea and spread everywhere. There’s even a name for why they work: body doubling, working next to someone who doesn’t need anything from you.', 'The catch is that you can see them, but they can’t see you.'] },
      { type: 'cards', h: 'These are the places people already go to study together.', items: [
        { src: 'm/cs/studdy/ref-lofigirl.webp', t: 'Lofi Girl', d: '15.8M subscribers watching an animated girl who never stops studying.' },
        { src: 'm/cs/studdy/ref-studywithme.webp', t: 'Study with me', d: 'Hours of a stranger studying at their desk without saying a word.' },
        { src: 'm/cs/studdy/ref-studytogether.webp', t: 'Study Together', d: 'Discord’s biggest study server. You can see each other, but only as a list of names.' },
        { src: 'm/cs/studdy/ref-forest.webp', t: 'Forest', d: '60M users. It keeps you off your phone, but you’re completely on your own.' },
        { src: 'm/cs/studdy/ref-focusmate.webp', t: 'Focusmate', d: '9M sessions of working with a stranger on camera, which feels a lot like a meeting.' } ] },
      { label: 'The idea', type: 'text', h: 'I wanted a room where you can just be there with other people.', p: ['Everyone in a café can see each other, and sitting down is the only thing you have to do.', 'The idea came from Cyworld. In 2000s Korea, about nine in ten people in their twenties kept a tiny decorated room online. I mixed that with how a library feels at 2am, and the idea hasn’t changed since my first sketch.'] },
      { label: 'Process', type: 'rows', items: [{ src: 'm/cs/studdy/v0.webp', h: 'My first build was an empty gray room.', p: ['It showed me that a fixed camera angle could still feel alive, and that a browser could draw a full room smoothly.', 'But nobody wanted to sit in it until I changed the walls, the lighting and the font.'] }] },
      { type: 'pair', h: 'The character is small and mostly head.', items: [
        { src: 'm/cs/studdy/char-beret.webp', kind: 'bare' }, { src: 'm/cs/studdy/char-plain.webp', kind: 'bare' }, { src: 'm/cs/studdy/char-catears.webp', kind: 'bare' } ] },
      { type: 'text', h: 'There’s no walk cycle and no emotes.', p: ['From how far out the camera sits, the head is the only part you can really recognize.', 'So you show who you are through what you wear, the note on your napkin, and whether your headphones are on.'] },
      { type: 'wide', h: 'Early players said the flat look felt muddy and plasticky.', p: ['So I pulled one scene out of the game and rendered it four ways. The wood and paper textures made the colors muddy, and the three-step toon shading made the shadows look gray. Tinting the shadows purple and the highlights warm is the one I shipped.'], imgs: [{ src: 'm/cs/studdy/texlab.webp', alt: 'One scene rendered four ways: flat, textured, toon and hue-shifted' }] },
      { type: 'wide', p: ['I got the idea from pixel artists, who change a shadow’s color instead of just making it darker.'], imgs: [{ src: 'm/cs/studdy/roomlab.webp', alt: 'A full café with the shading that shipped' }] },
      { type: 'rows', items: [
        { src: 'm/cs/studdy/bad-retro.webp', h: 'I couldn’t decide between crisp and pixelated, so at first I shipped both as a setting.', p: ['A player told me to honestly just get rid of it, and I did within the hour. The setting was really just me handing my own indecision to players.'] },
        { src: 'm/cs/studdy/bad-light.webp', h: 'Players told me the corners were darker than the middle.', p: ['I swapped the single ceiling light for a grid of hanging lamps. Then it was way too bright, so every time of day got its own brightness.'] } ] },
      { label: 'Economy', type: 'text', h: 'Every price is set in minutes of studying.', p: ['Small things like plants and mugs cost a few minutes of focus. A café theme costs about an hour, and the biggest pieces, like the café cat and the fireplace, take up to a week.', 'At one point I also charged beans to resize your room. It felt like the game handed you a room and then made you pay to keep shaping it, so I took it out. Moving furniture around is free, and only new things cost beans.'] },
      { type: 'rows', items: [
        { src: 'm/cs/studdy/shop.webp', h: 'The first player to finish everything had nothing left to want.', p: 'She hit level 21 with 1,800 beans saved. So I added things worth saving up for, like a café cat that breathes, a fireplace that lights up the room, and outfits that come with you to every café.' },
        { src: 'm/cs/studdy/salon.webp', h: 'Skin, hair and glasses are always free.', p: 'Anything you buy only changes how things look. Nothing you buy makes you earn faster or rank higher.' } ] },
      { label: 'Field test', type: 'text', h: 'One player closed her laptop mid-session and woke up rich.', p: ['Instead of punishing her, I changed the clock so it only counts while the app is actually open. If you’re gone for half an hour, the game stands you up from your seat and pays you for the time you really studied.'] },
    ],
    credit: 'Product screenshots appear for identification and commentary, and all marks belong to their owners. Sources: <a href="https://en.wikipedia.org/wiki/Lofi_Girl" target="_blank" rel="noopener">Lofi Girl</a>, <a href="https://observatory.tec.mx/edu-news/gongbang-study-with-me/" target="_blank" rel="noopener">gongbang</a>, <a href="https://health.clevelandclinic.org/body-doubling-for-adhd" target="_blank" rel="noopener">body doubling</a>, <a href="https://forestapp.cc/" target="_blank" rel="noopener">Forest</a>, <a href="https://www.focusmate.com/business/" target="_blank" rel="noopener">Focusmate</a>, <a href="https://en.wikipedia.org/wiki/Cyworld" target="_blank" rel="noopener">Cyworld</a>.',
  },
  prepio: {
    island: true,
    lead: 'Prep lets you connect directly with a professional in real time for recruiting advice and feedback. For professionals, it’s a way to develop a following and a professional brand.',
    overview: ['Most people looking for a job never get to ask someone who already does it. Prep is a live video app where recruiters and employees host open sessions, and anyone can drop in, ask a question, and get an answer on the spot.', 'Hosts verify where they work with a work email. Every session is saved as a recording, chaptered by the questions they answered.', 'The question I started from: how might we give job seekers real access to people in the industry, without making them book, and often pay for, a one-on-one call?'],
    role: 'I did this one on my own, from a one-page pitch in July to the coded prototype: the research, the product decisions, the design and the code. It went through seven versions on the way.',
    did: ['Market sizing and a competitor review', '24 product decisions, logged with their reasons', 'Seven versions, from a desktop site to a phone app', 'A coded prototype with a self-playing tour'],
    tools: ['React', 'TypeScript', 'Framer Motion'],
    facts: [['Timeline', 'July to December 2026'], ['My role', 'Product, design and engineering, solo'], ['Research', 'Market sizing and a competitor review'], ['Built', 'Seven versions, 24 logged decisions and a coded prototype with a self-playing tour']],
    blocks: [
      { label: 'Context', type: 'text', h: 'Career advice is either recorded or booked.', p: ['Recorded advice is everywhere, but a video can’t answer your question. Booked advice can, but first you have to find the right person, schedule a call, and at the top end pay up to $2,000 an hour on sites like Intro.co.', 'Neither works the way office hours do in college. One person sits in a room, anyone can walk in, and everyone learns from everyone else’s questions too.'] },
      { type: 'text', h: 'Both halves already exist, just not in one place.', p: ['Professionals want to help: ADPList has more than 40,000 mentors giving free calls. And people will watch live, unscripted conversation for hours: Twitch’s Just Chatting averages over 300,000 viewers at any moment.', 'What Twitch can’t tell you is who you’re listening to. Anyone can say they work at Goldman. On Prep, every host has verified where they work.'] },
      { label: 'Research', type: 'table', h: 'Where people go for this today.', cols: ['Where they go', 'What it can’t do'], rows: [
        ['ADPList and MicroMentor', 'Free one-on-ones, but you have to know who to ask and book ahead'],
        ['Intro.co, Superpeer and Topmate', 'Paid calls, too expensive to browse'],
        ['Twitch and YouTube Live', 'Live conversation, but anyone can claim any job'],
        ['LinkedIn', 'Polished posts, and no habit of dropping in live'],
        ['Handshake and career centres', 'Job listings and webinars, not conversation'] ] },
      { label: 'The app', type: 'text', h: 'Prep is a live room with someone who does the job.', p: ['Recruiters and employees go live from their phones. Anyone looking for a job can watch for free, ask their own question, and attach a resume for feedback.', 'It has to work for both sides of the room. For people looking for jobs, Prep is a chance to connect directly with a professional in real time for recruiting advice and feedback. For professionals, it is a way to build a professional following and brand.'] },
      { label: 'Features', type: 'tabs', items: [
        { tab: 'Live now', src: 'm/cs/prep/home.mp4', poster: 'm/cs/prep/home.webp', h: 'See who’s live right now.', p: 'Home opens on the rooms that are live, each with the host’s face, title and company logo. Below that is what’s starting soon and what’s already recorded, and then the page ends instead of scrolling forever.' },
        { tab: 'Ask', src: 'm/cs/prep/ask.mp4', poster: 'm/cs/prep/ask.webp', h: 'Ask your own question.', p: 'Questions have their own list, and the room upvotes the ones it wants answered, so the host always takes the most wanted one next. You can attach your resume to yours.' },
        { tab: 'Resume feedback', src: 'm/cs/prep/review.mp4', poster: 'm/cs/prep/review.webp', h: 'Get feedback on your resume, live.', p: 'When the host reaches your question, they pull your resume up beside it and talk through it in front of the room. Everyone else hears what a recruiter actually notices.' },
        { tab: 'Recordings', src: 'm/cs/prep/s-recording.webp', h: 'Catch up on what you missed.', p: 'Every session is saved, split up by the questions the host answered, so you can jump straight to the one you care about. Resume reviews are marked.' },
        { tab: 'Hosting', src: 'm/cs/prep/doors.mp4', poster: 'm/cs/prep/doors.webp', h: 'Hosts prove where they work.', p: 'Anyone can watch, but going live takes a verified work email. You pick your company, add your title and enter the code from your inbox.' },
        { tab: 'Going live', src: 'm/cs/prep/golive.mp4', poster: 'm/cs/prep/golive.webp', h: 'Host from your phone.', p: 'Your camera fills the screen. Questions arrive ranked by votes, you tap one to answer it, and people in the room can follow you while you talk.' },
        { tab: 'Your channel', src: 'm/cs/prep/channel.mp4', poster: 'm/cs/prep/channel.webp', h: 'Build a following.', p: 'Each session ends with how many people followed you. Your channel keeps that count and every session you’ve hosted, chaptered by the questions you answered.' } ] },
      { label: 'Explorations', type: 'rows', h: 'It took seven versions to get here.', items: [
        { src: 'm/cs/prep/v3.webp', kind: 'shot', h: 'It started as a club fair on Twitch’s layout.', p: 'Fields down the side, a grid of live rooms, and paid events with a limited number of seats. On top of watching sat a whole economy: tips, points, boosts, private breakouts and a refundable $1 to hold a seat.' },
        { src: 'm/cs/prep/v5.webp', kind: 'shot', h: 'Then I rebuilt it on LinkedIn’s conventions.', p: 'In between, V4 had turned it into a dark broadcast studio where the host pulled one viewer at a time into a hot seat. It felt like a TV control room, so V5 went light: a grey page, white cards, one blue. The hot seat became a list of questions the room upvotes, and everything for sale came out.' },
        { src: 'm/cs/prep/v6.webp', kind: 'shot', h: 'V6 gave it a look of its own.', p: 'Forest green, big type, and one live room at full width on Home. It was still a desktop website with illustrated hosts, and next to the phone apps in my portfolio it looked dated. V7 is the phone app above, with real people on video.' } ] },
      { label: 'Reflection', type: 'text', h: 'What’s next.', p: ['Prep is a prototype, and nobody has hosted on it yet. Next I’d run one evening with a campus career centre: one recruiter, real students, and see whether people stay for questions that aren’t their own.'] },
    ],
    credit: 'Hosts are stock footage from Mixkit with made-up names. Company logos belong to their companies.',
  },
}
