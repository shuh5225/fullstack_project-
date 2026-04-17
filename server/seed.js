const db = require('./config/db')

console.log('Seeding database...')

// Clear existing data
db.exec(`
  DELETE FROM wiki_entries;
  DELETE FROM quiz_attempts;
  DELETE FROM roadmap_progress;
  DELETE FROM resumes;
  DELETE FROM quizzes;
  DELETE FROM roadmaps;
  DELETE FROM users;
`)

// Insert demo user
db.prepare(`
  INSERT INTO users (id, name, email, role, semester, branch)
  VALUES (1, 'Demo Student', 'demo@placement.com', 'student', 6, 'CSE')
`).run()

// Insert roadmaps
const insertRoadmap = db.prepare(`
  INSERT INTO roadmaps (title, topic, description, icon, steps, total_steps)
  VALUES (@title, @topic, @description, @icon, @steps, @total_steps)
`)

const roadmaps = [
  {
    title: 'Data Structures & Algorithms', topic: 'DSA',
    description: 'From arrays to advanced graphs. Covers sorting, trees, DP, greedy, and interview patterns.',
    icon: '🧠', total_steps: 12,
    steps: JSON.stringify([
      { order: 1, title: 'Arrays & Strings', description: 'Two-pointer, sliding window, prefix sums', resources: ['https://leetcode.com/tag/array/'] },
      { order: 2, title: 'Hashing', description: 'HashMap, HashSet, frequency counting', resources: [] },
      { order: 3, title: 'Linked Lists', description: 'Reverse, detect cycle, merge sorted', resources: [] },
      { order: 4, title: 'Stacks & Queues', description: 'Monotonic stack, BFS with queue', resources: [] },
      { order: 5, title: 'Trees', description: 'Traversals, BST, height, LCA', resources: [] },
      { order: 6, title: 'Graphs', description: 'BFS, DFS, topological sort, Dijkstra', resources: [] },
      { order: 7, title: 'Recursion & Backtracking', description: 'Subsets, permutations, N-Queens', resources: [] },
      { order: 8, title: 'Dynamic Programming', description: '0/1 Knapsack, LCS, LIS, Coin Change', resources: [] },
      { order: 9, title: 'Greedy', description: 'Activity selection, Huffman, interval scheduling', resources: [] },
      { order: 10, title: 'Sorting & Searching', description: 'Merge sort, Quick sort, Binary search variants', resources: [] },
      { order: 11, title: 'Heaps', description: 'Min/Max heap, priority queue, Top-K problems', resources: [] },
      { order: 12, title: 'Tries & Segment Trees', description: 'Prefix search, range queries', resources: [] },
    ])
  },
  {
    title: 'Database Management Systems', topic: 'DBMS',
    description: 'ER diagrams, normalization, SQL queries, transactions, and concurrency control.',
    icon: '🗄️', total_steps: 8,
    steps: JSON.stringify([
      { order: 1, title: 'ER Model', description: 'Entities, attributes, relationships, cardinality', resources: [] },
      { order: 2, title: 'Relational Model', description: 'Keys, constraints, relational algebra', resources: [] },
      { order: 3, title: 'SQL Fundamentals', description: 'SELECT, JOIN, GROUP BY, HAVING, subqueries', resources: [] },
      { order: 4, title: 'Normalization', description: '1NF to 3NF to BCNF with examples', resources: [] },
      { order: 5, title: 'Transactions', description: 'ACID properties, commit, rollback', resources: [] },
      { order: 6, title: 'Concurrency Control', description: 'Locks, 2PL, timestamp ordering', resources: [] },
      { order: 7, title: 'Indexing', description: 'B+ trees, clustered vs non-clustered', resources: [] },
      { order: 8, title: 'NoSQL Basics', description: 'MongoDB, document vs relational trade-offs', resources: [] },
    ])
  },
  {
    title: 'Operating Systems', topic: 'OS',
    description: 'Processes, threads, scheduling, memory management, deadlocks, and file systems.',
    icon: '💻', total_steps: 10,
    steps: JSON.stringify([
      { order: 1, title: 'Processes & Threads', description: 'PCB, context switching, user vs kernel threads', resources: [] },
      { order: 2, title: 'CPU Scheduling', description: 'FCFS, SJF, Round Robin, Priority, MLFQ', resources: [] },
      { order: 3, title: 'Process Synchronization', description: 'Race conditions, mutex, semaphores, monitors', resources: [] },
      { order: 4, title: 'Deadlocks', description: 'Conditions, prevention, avoidance, Bankers algorithm', resources: [] },
      { order: 5, title: 'Memory Management', description: 'Paging, segmentation, fragmentation', resources: [] },
      { order: 6, title: 'Virtual Memory', description: 'Page tables, TLB, page replacement algorithms', resources: [] },
      { order: 7, title: 'File Systems', description: 'Inode, FAT, directory structure, journaling', resources: [] },
      { order: 8, title: 'I/O Systems', description: 'DMA, interrupt handling, disk scheduling', resources: [] },
      { order: 9, title: 'Inter-Process Communication', description: 'Pipes, message queues, shared memory', resources: [] },
      { order: 10, title: 'OS Security Basics', description: 'Access control, buffer overflow, privilege escalation', resources: [] },
    ])
  },
  {
    title: 'Computer Networks', topic: 'CN',
    description: 'OSI model, TCP/IP, routing, DNS, HTTP, and security fundamentals.',
    icon: '🌐', total_steps: 9,
    steps: JSON.stringify([
      { order: 1, title: 'OSI & TCP/IP Models', description: 'Layer functions and protocols at each layer', resources: [] },
      { order: 2, title: 'Physical & Data Link', description: 'Encoding, framing, MAC, error detection', resources: [] },
      { order: 3, title: 'IP Addressing & Subnetting', description: 'IPv4, IPv6, CIDR, NAT', resources: [] },
      { order: 4, title: 'Routing Protocols', description: 'RIP, OSPF, BGP, routing tables', resources: [] },
      { order: 5, title: 'TCP & UDP', description: '3-way handshake, flow control, congestion control', resources: [] },
      { order: 6, title: 'DNS & DHCP', description: 'Name resolution, recursive vs iterative', resources: [] },
      { order: 7, title: 'HTTP & HTTPS', description: 'Request/response, status codes, TLS/SSL', resources: [] },
      { order: 8, title: 'Network Security', description: 'Firewalls, VPN, SSL/TLS, common attacks', resources: [] },
      { order: 9, title: 'Socket Programming', description: 'TCP/UDP sockets, client-server model in code', resources: [] },
    ])
  },
  {
    title: 'System Design', topic: 'System Design',
    description: 'HLD/LLD, scalability, load balancers, caching, and design patterns.',
    icon: '🏗️', total_steps: 7,
    steps: JSON.stringify([
      { order: 1, title: 'Design Fundamentals', description: 'Scalability, availability, consistency trade-offs', resources: [] },
      { order: 2, title: 'Load Balancing', description: 'Round robin, consistent hashing, health checks', resources: [] },
      { order: 3, title: 'Caching', description: 'Redis, Memcached, cache invalidation strategies', resources: [] },
      { order: 4, title: 'Databases at Scale', description: 'Sharding, replication, CAP theorem', resources: [] },
      { order: 5, title: 'Message Queues', description: 'Kafka, RabbitMQ, event-driven architecture', resources: [] },
      { order: 6, title: 'API Design', description: 'REST, GraphQL, rate limiting, pagination', resources: [] },
      { order: 7, title: 'Case Studies', description: 'Design URL shortener, chat app, Twitter feed', resources: [] },
    ])
  },
]

const insertMany = db.transaction((rows) => { for (const r of rows) insertRoadmap.run(r) })
insertMany(roadmaps)
console.log(`✓ Inserted ${roadmaps.length} roadmaps`)

// Insert quizzes
const insertQuiz = db.prepare(`
  INSERT INTO quizzes (title, topic, subtopic, duration_minutes, is_active, questions)
  VALUES (@title, @topic, @subtopic, @duration_minutes, 1, @questions)
`)

const quizzes = [
  {
    title: 'Arrays & Strings — Basics', topic: 'DSA', subtopic: 'Arrays', duration_minutes: 15,
    questions: JSON.stringify([
      { text: 'What is the time complexity of finding an element in an unsorted array?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctIndex: 2, explanation: 'In an unsorted array we must scan every element — O(n) linear search.', difficulty: 'easy' },
      { text: 'Which approach solves Two Sum in O(n)?', options: ['Nested loops', 'Hash map storing visited values', 'Binary search', 'Sorting + two pointers'], correctIndex: 1, explanation: 'A hash map checks for the complement in O(1), giving O(n) overall.', difficulty: 'easy' },
      { text: 'Max sum subarray of size k=3 in [2,1,5,1,3,2]?', options: ['6', '7', '9', '8'], correctIndex: 2, explanation: 'Window [5,1,3] sums to 9, the maximum among all windows of size 3.', difficulty: 'medium' },
      { text: 'What does two-pointer usually require?', options: ['Array must be sorted', 'Array must have unique elements', 'Array length must be even', 'Array must be non-negative'], correctIndex: 0, explanation: 'Two-pointer converges from both ends — only works on a sorted array.', difficulty: 'easy' },
      { text: 'String reversal in-place space complexity?', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correctIndex: 2, explanation: 'Swapping with index variables needs no extra space — O(1).', difficulty: 'easy' },
    ])
  },
  {
    title: 'SQL Fundamentals', topic: 'DBMS', subtopic: 'SQL', duration_minutes: 20,
    questions: JSON.stringify([
      { text: 'Which SQL clause filters groups after aggregation?', options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], correctIndex: 1, explanation: 'HAVING filters after GROUP BY. WHERE filters rows before aggregation.', difficulty: 'easy' },
      { text: 'What does a LEFT JOIN return?', options: ['Only matching rows', 'All rows from left, NULLs for unmatched right', 'All rows from right, NULLs for unmatched left', 'All rows from both'], correctIndex: 1, explanation: 'LEFT JOIN keeps all left rows, filling unmatched right columns with NULL.', difficulty: 'easy' },
      { text: 'Which normal form eliminates transitive dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], correctIndex: 2, explanation: '3NF: every non-key attribute depends directly on the primary key.', difficulty: 'medium' },
      { text: 'What does ACID Isolation guarantee?', options: ['Data saved after commit', 'Transaction completes fully or not', 'Concurrent transactions do not interfere', 'Database stays valid'], correctIndex: 2, explanation: 'Isolation ensures concurrent transactions execute as if serial.', difficulty: 'medium' },
      { text: 'Which index structure do most databases use?', options: ['Hash index', 'B+ Tree', 'Binary Search Tree', 'AVL Tree'], correctIndex: 1, explanation: 'B+ Trees store data in leaf nodes and support efficient range queries.', difficulty: 'medium' },
    ])
  },
  {
    title: 'OS Scheduling & Processes', topic: 'OS', subtopic: 'Scheduling', duration_minutes: 15,
    questions: JSON.stringify([
      { text: 'Which algorithm causes the convoy effect?', options: ['Round Robin', 'FCFS', 'SJF', 'Priority Scheduling'], correctIndex: 1, explanation: 'FCFS is non-preemptive — a long process blocks all shorter ones behind it.', difficulty: 'medium' },
      { text: 'Four necessary conditions for deadlock?', options: ['Mutual exclusion, Hold & wait, No preemption, Circular wait', 'Starvation, Aging, Priority inversion, Livelock', 'Paging, Swapping, Thrashing, Fragmentation', 'Race condition, Critical section, Semaphore, Monitor'], correctIndex: 0, explanation: 'All four Coffman conditions must hold for deadlock to occur.', difficulty: 'medium' },
      { text: 'Which page replacement suffers Beladys anomaly?', options: ['LRU', 'Optimal', 'FIFO', 'Clock'], correctIndex: 2, explanation: 'FIFO can perform worse with more frames — Beladys anomaly.', difficulty: 'hard' },
      { text: 'Purpose of a semaphore?', options: ['Manage CPU queues', 'Control access to shared resources', 'Handle page faults', 'Allocate memory'], correctIndex: 1, explanation: 'Semaphores are synchronization primitives to avoid race conditions.', difficulty: 'easy' },
    ])
  },
  {
    title: 'Computer Networks Basics', topic: 'CN', subtopic: 'TCP/IP', duration_minutes: 15,
    questions: JSON.stringify([
      { text: 'Steps in TCP 3-way handshake?', options: ['2', '3', '4', '5'], correctIndex: 1, explanation: 'SYN, SYN-ACK, ACK — exactly 3 steps.', difficulty: 'easy' },
      { text: 'Which OSI layer handles IP addressing?', options: ['Data Link', 'Transport', 'Network', 'Session'], correctIndex: 2, explanation: 'Network Layer (Layer 3) handles logical addressing and routing.', difficulty: 'easy' },
      { text: 'Difference between TCP and UDP?', options: ['TCP faster, UDP reliable', 'TCP reliable connection-oriented, UDP connectionless faster', 'TCP for video, UDP for web', 'No difference'], correctIndex: 1, explanation: 'TCP provides reliability via acknowledgements. UDP skips this for speed.', difficulty: 'easy' },
      { text: 'What does DNS do?', options: ['Routes packets', 'Translates domain names to IP addresses', 'Assigns IPs dynamically', 'Manages TCP connections'], correctIndex: 1, explanation: 'DNS translates human-readable domain names into IP addresses.', difficulty: 'easy' },
      { text: 'HTTP status code for Not Found?', options: ['200', '301', '403', '404'], correctIndex: 3, explanation: '404 means the resource could not be found on the server.', difficulty: 'easy' },
    ])
  },
]

const insertQuizMany = db.transaction((rows) => { for (const r of rows) insertQuiz.run(r) })
insertQuizMany(quizzes)
console.log(`✓ Inserted ${quizzes.length} quizzes`)

// Insert wiki entries
const insertWiki = db.prepare(`
  INSERT INTO wiki_entries (author_id, company, role, year, type, outcome, rounds, content, tags)
  VALUES (@author_id, @company, @role, @year, @type, @outcome, @rounds, @content, @tags)
`)

const wikiEntries = [
  { author_id: 1, company: 'TCS', role: 'Systems Engineer', year: 2024, type: 'on-campus', outcome: 'selected', rounds: 3, content: 'The TCS recruitment had 3 rounds. First was an online test with aptitude, verbal, and 2 coding problems. Second was a technical interview focusing on DBMS, OS basics, and one DSA problem. Third was HR. Key tip: prepare SQL queries and be confident in HR.', tags: JSON.stringify(['TCS', 'service-based', 'SQL', 'HR']) },
  { author_id: 1, company: 'Infosys', role: 'Systems Engineer', year: 2024, type: 'on-campus', outcome: 'selected', rounds: 2, content: 'Infosys came for InfyTQ certified students. Hackathon round to build a REST API, followed by HR. Used Node.js and Express. HR was relaxed — asked about projects. Make sure your InfyTQ certification is up to date.', tags: JSON.stringify(['Infosys', 'service-based', 'hackathon', 'Node.js']) },
  { author_id: 1, company: 'Amazon', role: 'SDE Intern', year: 2024, type: 'off-campus', outcome: 'selected', rounds: 4, content: 'Amazon OA had 2 coding problems — binary trees and dynamic programming. Then 2 technical interviews focusing on DSA and system design (URL shortener). Leadership Principles asked in both rounds. Read all 16 LPs and prepare STAR answers.', tags: JSON.stringify(['Amazon', 'SDE', 'DSA', 'system-design', 'leadership']) },
  { author_id: 1, company: 'Microsoft', role: 'SDE Intern', year: 2023, type: 'on-campus', outcome: 'selected', rounds: 4, content: 'Microsoft coding round had 3 HackerRank problems. Then 3 technical interviews covering trees, graphs, OS, OOP design, and LLD (parking lot). Interviewers were friendly and gave hints. They care about your approach more than perfect answers. Think aloud!', tags: JSON.stringify(['Microsoft', 'SDE', 'LLD', 'OOP', 'graphs']) },
  { author_id: 1, company: 'Wipro', role: 'Project Engineer', year: 2024, type: 'on-campus', outcome: 'selected', rounds: 3, content: 'Wipro NLTH: online test with aptitude and coding, a written communication test, then HR. Practice email writing and essay formatting beforehand. Results took about 3 weeks.', tags: JSON.stringify(['Wipro', 'NLTH', 'service-based', 'communication']) },
  { author_id: 1, company: 'Atlassian', role: 'SDE Intern', year: 2024, type: 'off-campus', outcome: 'rejected', rounds: 2, content: 'Cleared the OA but got rejected after the first technical interview which focused on system design. Tip: for product-based companies, system design is as important as DSA. Will be better prepared next time.', tags: JSON.stringify(['Atlassian', 'off-campus', 'system-design', 'rejected']) },
]

const insertWikiMany = db.transaction((rows) => { for (const r of rows) insertWiki.run(r) })
insertWikiMany(wikiEntries)
console.log(`✓ Inserted ${wikiEntries.length} wiki entries`)

console.log('✅ Database seeded successfully!')
db.close()
