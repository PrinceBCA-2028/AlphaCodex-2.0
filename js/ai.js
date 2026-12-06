/* ============================================================
   AlphaCodex 2.0 — AI Assistant Mock Engine (ai.js)
   ============================================================ */
'use strict';

const AI_PERSONA = "AlphaAI";

const AI_RESPONSES = {
  "two sum": `**Two Sum** is a classic hash map problem. The key insight:\n\n**Approach:** Instead of nested loops (O(n²)), use a hash map to store each number's index as you iterate. For each number, check if its complement (target - current) already exists in the map.\n\n\`\`\`javascript\nfunction twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n}\n\`\`\`\n\n**Time:** O(n) | **Space:** O(n)`,

  "binary search": `**Binary Search** works by repeatedly halving the search space on a **sorted** array.\n\n**Key idea:** Compare the middle element to the target:\n- If equal → found!\n- If target > mid → search right half\n- If target < mid → search left half\n\n\`\`\`python\ndef binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\`\`\`\n\n**Time:** O(log n) | **Space:** O(1)`,

  "recursion": `**Recursion** is when a function calls itself to solve a smaller version of the same problem.\n\nEvery recursive function needs:\n1. **Base case** — when to stop\n2. **Recursive case** — call with smaller input\n\n\`\`\`javascript\n// Classic example: Factorial\nfunction factorial(n) {\n  if (n <= 1) return 1;        // base case\n  return n * factorial(n - 1); // recursive case\n}\n// factorial(5) = 5 * 4 * 3 * 2 * 1 = 120\n\`\`\`\n\n**Call stack visualization for factorial(3):**\n- factorial(3) → 3 * factorial(2)\n- factorial(2) → 2 * factorial(1)\n- factorial(1) → 1 (base case!)\n- Unwinds: 1 → 2 → 6`,

  "big o": `**Big O Notation** describes how algorithm performance scales with input size n.\n\n| Notation | Name | Example |\n|----------|------|---------|\n| O(1) | Constant | Array access, hash lookup |\n| O(log n) | Logarithmic | Binary search |\n| O(n) | Linear | Loop through array |\n| O(n log n) | Linearithmic | Merge sort, heap sort |\n| O(n²) | Quadratic | Nested loops |\n| O(2ⁿ) | Exponential | Recursive Fibonacci |\n| O(n!) | Factorial | Permutations |\n\n**Rule of thumb:** For 10⁶ operations/second:\n- O(n) can handle n = 10⁶\n- O(n²) can only handle n = 1,000\n- O(n log n) can handle n ≈ 100,000`,

  "dynamic programming": `**Dynamic Programming (DP)** solves complex problems by breaking them into overlapping subproblems and storing results to avoid recomputation.\n\n**Two approaches:**\n\n**1. Memoization (Top-Down):** Recursive + cache\n\`\`\`javascript\nfunction fib(n, memo = {}) {\n  if (n in memo) return memo[n];\n  if (n <= 1) return n;\n  memo[n] = fib(n-1, memo) + fib(n-2, memo);\n  return memo[n];\n}\n\`\`\`\n\n**2. Tabulation (Bottom-Up):** Iterative table\n\`\`\`javascript\nfunction fib(n) {\n  const dp = [0, 1];\n  for (let i = 2; i <= n; i++) {\n    dp[i] = dp[i-1] + dp[i-2];\n  }\n  return dp[n];\n}\n\`\`\`\n\n**Classic DP problems:** Coin Change, Longest Common Subsequence, 0/1 Knapsack, Edit Distance`,

  "array": `**Arrays** are contiguous blocks of memory storing elements of the same type.\n\n**Common operations & complexity:**\n| Operation | Array | Dynamic Array |\n|-----------|-------|---------------|\n| Access | O(1) | O(1) |\n| Search | O(n) | O(n) |\n| Insert end | O(1) | O(1) amortized |\n| Insert mid | O(n) | O(n) |\n| Delete | O(n) | O(n) |\n\n**Key JavaScript Array methods:**\n\`\`\`javascript\narr.push(x)       // O(1) add to end\narr.pop()         // O(1) remove from end\narr.shift()       // O(n) remove from front\narr.unshift(x)    // O(n) add to front\narr.splice(i,n)   // O(n) insert/delete\narr.slice(i,j)    // O(n) copy portion\narr.indexOf(x)    // O(n) linear search\n\`\`\``,

  "linked list": `**Linked Lists** are linear data structures where each element (node) contains data and a pointer to the next node.\n\n\`\`\`javascript\nclass ListNode {\n  constructor(val) {\n    this.val = val;\n    this.next = null;\n  }\n}\n\`\`\`\n\n**Types:**\n- **Singly Linked:** each node points to next\n- **Doubly Linked:** nodes point both ways\n- **Circular:** last node points to first\n\n**vs Arrays:**\n| | Array | Linked List |\n|-|-------|-------------|\n| Access | O(1) | O(n) |\n| Insert front | O(n) | O(1) |\n| Insert end | O(1) | O(n) |\n| Memory | Contiguous | Scattered |`,

  "tree": `**Binary Trees** are hierarchical structures where each node has at most 2 children.\n\n**Common traversals:**\n\`\`\`javascript\n// Inorder (Left → Root → Right) → sorted for BST\nfunction inorder(root) {\n  if (!root) return [];\n  return [...inorder(root.left), root.val, ...inorder(root.right)];\n}\n\n// BFS (Level order)\nfunction bfs(root) {\n  const queue = [root], result = [];\n  while (queue.length) {\n    const node = queue.shift();\n    result.push(node.val);\n    if (node.left) queue.push(node.left);\n    if (node.right) queue.push(node.right);\n  }\n  return result;\n}\n\`\`\`\n\n**Types:** Binary Search Tree (BST), AVL, Red-Black, Heap, Trie`,

  "graph": `**Graphs** consist of nodes (vertices) connected by edges. Used for networks, paths, dependencies.\n\n**Representations:**\n\`\`\`javascript\n// Adjacency List (most common)\nconst graph = {\n  0: [1, 2],\n  1: [0, 3],\n  2: [0, 4],\n  3: [1],\n  4: [2]\n};\n\`\`\`\n\n**Traversals:**\n- **DFS** (Depth-First): Go deep before wide. Use stack/recursion.\n- **BFS** (Breadth-First): Level by level. Use queue. Best for shortest path.\n\n**Common algorithms:**\n- **Dijkstra's** — shortest path (weighted)\n- **Topological Sort** — dependency ordering\n- **Union-Find** — connected components\n- **Floyd-Warshall** — all-pairs shortest path`,

  "sorting": `**Sorting Algorithms Comparison:**\n\n| Algorithm | Best | Average | Worst | Space | Stable |\n|-----------|------|---------|-------|-------|--------|\n| Bubble | O(n) | O(n²) | O(n²) | O(1) | ✅ |\n| Selection | O(n²) | O(n²) | O(n²) | O(1) | ❌ |\n| Insertion | O(n) | O(n²) | O(n²) | O(1) | ✅ |\n| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |\n| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |\n| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ |\n\n\`\`\`javascript\n// Quick Sort\nfunction quickSort(arr) {\n  if (arr.length <= 1) return arr;\n  const pivot = arr[arr.length - 1];\n  const left = arr.slice(0,-1).filter(x => x <= pivot);\n  const right = arr.slice(0,-1).filter(x => x > pivot);\n  return [...quickSort(left), pivot, ...quickSort(right)];\n}\n\`\`\``,

  "hash": `**Hash Tables** (Hash Maps) provide O(1) average-case lookup, insert, and delete.\n\n**How it works:**\n1. Apply hash function to key → index\n2. Store value at that index\n3. Handle collisions (chaining or open addressing)\n\n\`\`\`javascript\n// JavaScript Map (built-in hash map)\nconst map = new Map();\nmap.set('key', 'value');   // O(1)\nmap.get('key');             // O(1)\nmap.has('key');             // O(1)\nmap.delete('key');          // O(1)\nmap.size;                   // number of entries\n\`\`\`\n\n**Use cases:** Two Sum, Anagram detection, Frequency counting, Memoization`,

  "stack": `**Stack** — Last In, First Out (LIFO) data structure.\n\n\`\`\`javascript\nclass Stack {\n  constructor() { this.items = []; }\n  push(x) { this.items.push(x); }    // O(1)\n  pop() { return this.items.pop(); }  // O(1)\n  peek() { return this.items[this.items.length-1]; } // O(1)\n  isEmpty() { return this.items.length === 0; }\n}\n\`\`\`\n\n**Classic stack problems:**\n- Valid Parentheses\n- Evaluate expressions\n- Monotonic stack (Next Greater Element)\n- Backtracking\n- DFS (iterative)\n- Browser history`,

  "queue": `**Queue** — First In, First Out (FIFO) data structure.\n\n\`\`\`javascript\nclass Queue {\n  constructor() { this.items = []; this.front = 0; }\n  enqueue(x) { this.items.push(x); }  // O(1)\n  dequeue() {\n    if (this.isEmpty()) return null;\n    return this.items[this.front++];   // O(1) with index trick\n  }\n  peek() { return this.items[this.front]; }\n  isEmpty() { return this.front >= this.items.length; }\n}\n\`\`\`\n\n**Use cases:** BFS traversal, Task scheduling, Sliding window maximum (Deque)`,

  "two pointers": `**Two Pointers** technique uses two indices to traverse an array, usually from opposite ends or at different speeds.\n\n**Types:**\n1. **Opposite ends** — works on sorted arrays (Two Sum, Container with Most Water)\n2. **Slow & Fast** — Floyd's cycle detection, Remove duplicates\n3. **Window** — Sliding window for subarray problems\n\n\`\`\`javascript\n// Remove duplicates from sorted array\nfunction removeDuplicates(nums) {\n  let write = 1;\n  for (let read = 1; read < nums.length; read++) {\n    if (nums[read] !== nums[read - 1]) {\n      nums[write++] = nums[read];\n    }\n  }\n  return write;\n}\n\`\`\``,

  "sliding window": `**Sliding Window** maintains a window of elements that satisfies some condition, expanding or shrinking as needed.\n\n**Template:**\n\`\`\`javascript\nfunction slidingWindow(arr) {\n  let left = 0, result = 0;\n  let windowState = {}; // track window contents\n\n  for (let right = 0; right < arr.length; right++) {\n    // 1. Add arr[right] to window\n    // ...\n\n    // 2. Shrink window while invalid\n    while (/* window invalid */) {\n      // Remove arr[left] from window\n      left++;\n    }\n\n    // 3. Update result\n    result = Math.max(result, right - left + 1);\n  }\n  return result;\n}\n\`\`\`\n\n**Classic problems:** Longest Substring Without Repeating, Minimum Window Substring, Maximum Sum Subarray of size K`,

  "heap": `**Heap** (Priority Queue) is a complete binary tree where every parent is greater (max-heap) or smaller (min-heap) than its children.\n\n**Operations:** Insert O(log n), Extract-min/max O(log n), Peek O(1)\n\n\`\`\`javascript\n// JavaScript MinHeap\nclass MinHeap {\n  constructor() { this.heap = []; }\n  push(val) {\n    this.heap.push(val);\n    this._bubbleUp(this.heap.length - 1);\n  }\n  pop() {\n    const min = this.heap[0];\n    const last = this.heap.pop();\n    if (this.heap.length) {\n      this.heap[0] = last;\n      this._sinkDown(0);\n    }\n    return min;\n  }\n  peek() { return this.heap[0]; }\n  // ... _bubbleUp and _sinkDown implementations\n}\n\`\`\`\n\n**Use cases:** Dijkstra's, K closest points, Merge K sorted lists, Task scheduler`,

  "closure": `**Closures** are functions that capture variables from their enclosing scope, even after the outer function has finished executing.\n\n\`\`\`javascript\nfunction makeCounter(start = 0) {\n  let count = start; // captured variable\n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    getCount: () => count\n  };\n}\n\nconst counter1 = makeCounter();\nconst counter2 = makeCounter(10);\ncounter1.increment(); // 1\ncounter1.increment(); // 2\ncounter2.increment(); // 11 (independent!)\n\`\`\`\n\n**Classic pitfall — loop closures:**\n\`\`\`javascript\n// Bug: all print 3\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}\n\n// Fix: use let (block scope) or IIFE\nfor (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100); // 0, 1, 2\n}\n\`\`\``,

  "promise": `**Promises** represent an eventual value (or failure) from an async operation.\n\n**States:** Pending → Fulfilled / Rejected\n\n\`\`\`javascript\n// Creating a Promise\nconst delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));\n\n// Promise chain\nfetch('/api/user')\n  .then(res => res.json())\n  .then(user => fetchPosts(user.id))\n  .then(posts => console.log(posts))\n  .catch(err => console.error(err))\n  .finally(() => setLoading(false));\n\n// Parallel execution\nconst [user, posts] = await Promise.all([\n  fetch('/api/user').then(r => r.json()),\n  fetch('/api/posts').then(r => r.json())\n]);\n\n// Race condition\nconst first = await Promise.race([task1(), task2()]);\n\`\`\``,

  "async": `**Async/Await** is syntactic sugar over Promises, making async code look synchronous.\n\n\`\`\`javascript\nasync function fetchData(id) {\n  try {\n    // Sequential (each waits for previous)\n    const user = await fetch('/api/users/' + id).then(r => r.json());\n    const posts = await fetch('/api/posts?userId=' + user.id).then(r => r.json());\n\n    return { user, posts };\n  } catch (error) {\n    console.error('Error:', error);\n    throw error; // re-throw if needed\n  }\n}\n\n// Parallel with Promise.all\nasync function fetchParallel(ids) {\n  const results = await Promise.all(\n    ids.map(id => fetch('/api/users/' + id).then(r => r.json()))\n  );\n  return results;\n}\n\`\`\``,

  "debug": `**Debugging Tips for Common Issues:**\n\n**1. Off-by-one errors:**\n- Check loop bounds: \`i < arr.length\` vs \`i <= arr.length\`\n- Array indices are 0-based\n\n**2. Null/undefined:**\n\`\`\`javascript\n// Optional chaining\nconst name = user?.profile?.name ?? 'Anonymous';\n\`\`\`\n\n**3. Object mutation vs copy:**\n\`\`\`javascript\nconst copy = [...arr];         // shallow array copy\nconst deep = JSON.parse(JSON.stringify(obj)); // deep copy\n\`\`\`\n\n**4. Type coercion:**\n\`\`\`javascript\n'5' == 5   // true (avoid ==)\n'5' === 5  // false (use ===)\n\`\`\`\n\n**5. Async bugs:**\n- Always await async functions\n- Use try/catch with async/await\n- Check Promise rejection handling`,

  "fibonacci": `**Fibonacci Sequence:** 0, 1, 1, 2, 3, 5, 8, 13, 21...\nF(n) = F(n-1) + F(n-2)\n\n**4 implementations (best to worst for large n):**\n\`\`\`javascript\n// 1. Iterative O(n) time, O(1) space — BEST\nfunction fib(n) {\n  let a = 0, b = 1;\n  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n  return n === 0 ? a : b;\n}\n\n// 2. Memoization O(n) time, O(n) space\nfunction fib(n, memo = {}) {\n  if (n in memo) return memo[n];\n  if (n <= 1) return n;\n  return memo[n] = fib(n-1, memo) + fib(n-2, memo);\n}\n\n// 3. Naive recursion O(2^n) — AVOID for large n\nfunction fib(n) {\n  if (n <= 1) return n;\n  return fib(n-1) + fib(n-2);\n}\n\`\`\``,

  "palindrome": `**Palindrome** — reads the same forwards and backwards.\n\n**Checking a string:**\n\`\`\`javascript\n// Method 1: Reverse and compare O(n)\nconst isPalindrome = s => s === s.split('').reverse().join('');\n\n// Method 2: Two pointers O(n) time, O(1) space — BETTER\nfunction isPalindrome(s) {\n  let l = 0, r = s.length - 1;\n  while (l < r) {\n    if (s[l] !== s[r]) return false;\n    l++; r--;\n  }\n  return true;\n}\n\`\`\`\n\n**Longest palindromic substring — expand around center:**\n\`\`\`javascript\nfunction longestPalindrome(s) {\n  let best = '';\n  for (let i = 0; i < s.length; i++) {\n    for (const [l, r] of [[i,i],[i,i+1]]) { // odd/even\n      let left = l, right = r;\n      while (left >= 0 && right < s.length && s[left] === s[right]) {\n        if (right-left+1 > best.length) best = s.slice(left,right+1);\n        left--; right++;\n      }\n    }\n  }\n  return best;\n}\n\`\`\``,

  "default": `I'm **AlphaAI**, your coding assistant! 🤖\n\nI can help you with:\n- 📚 **DSA Concepts**: arrays, trees, graphs, DP, sorting\n- 🔧 **Algorithm Explanations**: step-by-step breakdowns\n- 🐛 **Code Debugging**: finding bugs in your code\n- 💡 **Problem Hints**: approaches without spoilers\n- 🌐 **Language Help**: JavaScript, Python, Java, C++, SQL\n\n**Try asking:**\n- "How does binary search work?"\n- "Explain dynamic programming"\n- "What is Big O notation?"\n- "How do closures work in JavaScript?"\n- "Debug my code: [paste code]"`,
};

const TOPIC_KEYWORDS = {
  "two sum": ["two sum", "twosum"],
  "binary search": ["binary search", "binarysearch"],
  "recursion": ["recursion", "recursive", "base case"],
  "big o": ["big o", "big-o", "time complexity", "space complexity", "complexity", "notation"],
  "dynamic programming": ["dynamic programming", "dp", "memoization", "tabulation", "knapsack", "coin change"],
  "array": ["array", "arrays", "list", "vector"],
  "linked list": ["linked list", "linkedlist", "node", "pointer"],
  "tree": ["tree", "binary tree", "bst", "inorder", "preorder", "postorder", "traversal"],
  "graph": ["graph", "dfs", "bfs", "dijkstra", "topological", "cycle", "connected"],
  "sorting": ["sort", "sorting", "merge sort", "quick sort", "bubble sort", "heap sort"],
  "hash": ["hash", "hashmap", "hash map", "hashtable", "dictionary", "map"],
  "stack": ["stack", "lifo", "push", "pop"],
  "queue": ["queue", "fifo", "enqueue", "dequeue"],
  "two pointers": ["two pointer", "two pointers", "fast slow", "tortoise hare"],
  "sliding window": ["sliding window", "window", "subarray"],
  "heap": ["heap", "priority queue", "min heap", "max heap"],
  "closure": ["closure", "closures", "scope", "lexical"],
  "promise": ["promise", "then", "catch", "finally", "then chain"],
  "async": ["async", "await", "async/await", "asynchronous"],
  "debug": ["debug", "debugging", "bug", "error", "fix", "wrong"],
  "fibonacci": ["fibonacci", "fib", "sequence"],
  "palindrome": ["palindrome", "palindromic"],
};

function getAIResponse(input) {
  const lower = input.toLowerCase();

  // Find matching topic
  for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    if (keywords.some(kw => lower.includes(kw))) {
      return AI_RESPONSES[topic] || AI_RESPONSES["default"];
    }
  }

  // Generic responses
  if (lower.includes('hello') || lower.includes('hi ') || lower.trim() === 'hi') {
    return "Hello! 👋 I'm AlphaAI. How can I help you with coding today?\n\nYou can ask me about algorithms, data structures, debugging, or any programming concept!";
  }
  if (lower.includes('help')) {
    return AI_RESPONSES["default"];
  }
  if (lower.includes('python')) {
    return "**Python Tips:**\n\n- Use list comprehensions: `[x*2 for x in nums if x > 0]`\n- Generators with `yield` for memory efficiency\n- `enumerate()` for index + value: `for i, v in enumerate(arr)`\n- `zip()` to iterate multiple lists together\n- `collections.Counter` for frequency counting\n- `collections.defaultdict` to avoid KeyError\n\nWhat specific Python concept would you like to explore?";
  }
  if (lower.includes('javascript') || lower.includes(' js ')) {
    return "**JavaScript Tips:**\n\n- Use `const`/`let` instead of `var`\n- Arrow functions: `const fn = (x) => x * 2;`\n- Destructuring: `const [a, b] = arr;`\n- Spread operator: `const copy = [...arr];`\n- Optional chaining: `obj?.nested?.value`\n- Nullish coalescing: `value ?? 'default'`\n\nWhat specific JS concept would you like to explore?";
  }
  if (lower.includes('sql')) {
    return "**SQL Tips:**\n\n```sql\n-- Basic query structure\nSELECT columns\nFROM table\nWHERE condition\nGROUP BY column\nHAVING group_condition\nORDER BY column DESC\nLIMIT n;\n```\n\nKey concepts:\n- **JOIN types:** INNER, LEFT, RIGHT, FULL OUTER\n- **Window functions:** ROW_NUMBER(), RANK(), LAG(), LEAD()\n- **Subqueries:** in WHERE, FROM (derived table), SELECT (scalar)\n- **Indexes:** speed up SELECT, slow down INSERT/UPDATE";
  }
  if (lower.includes('java') && !lower.includes('javascript')) {
    return "**Java Tips:**\n\n```java\n// Use Stream API for functional operations\nList<String> names = people.stream()\n    .filter(p -> p.getAge() > 18)\n    .map(Person::getName)\n    .sorted()\n    .collect(Collectors.toList());\n```\n\n- Use `ArrayList` for dynamic arrays\n- `HashMap` for key-value pairs\n- `PriorityQueue` for heaps\n- `StringBuilder` for string concatenation in loops\n- Interfaces over concrete classes for flexibility";
  }

  return AI_RESPONSES["default"];
}

/* ── Render markdown-like formatting ── */
function renderMarkdown(text) {
  return text
    // Code blocks
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => `
      <div class="code-block" style="margin:.75rem 0;">
        <div class="code-block-header">
          <span>${lang || 'code'}</span>
          <button class="copy-btn" onclick="copyAICode(this)">
            <i class="fa-regular fa-copy"></i> Copy
          </button>
        </div>
        <pre><code>${code.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code></pre>
      </div>
    `)
    // Inline code
    .replace(/`([^`]+)`/g, '<code style="font-family:var(--font-code);font-size:.82rem;background:var(--bg-tertiary);padding:.1rem .4rem;border-radius:3px;color:var(--color-accent);">$1</code>')
    // Bold
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // Headers
    .replace(/^## (.+)$/gm, '<h3 style="font-size:1rem;margin:.75rem 0 .4rem;">$1</h3>')
    .replace(/^# (.+)$/gm, '<h2 style="font-size:1.1rem;margin:.75rem 0 .4rem;">$1</h2>')
    // Table (basic)
    .replace(/\| (.+) \|\n\|[-| ]+\|\n([\s\S]*?)(?=\n\n|\n$|$)/g, (_, header, rows) => {
      const headers = header.split(' | ').map(h => `<th>${h.trim()}</th>`).join('');
      const bodyRows = rows.trim().split('\n').map(r => {
        const cells = r.replace(/^\||\|$/g,'').split(' | ').map(c => `<td style="padding:.4rem .6rem;">${c.trim()}</td>`).join('');
        return `<tr>${cells}</tr>`;
      }).join('');
      return `<div style="overflow-x:auto;margin:.75rem 0;"><table style="width:100%;border-collapse:collapse;font-size:.82rem;"><thead style="background:var(--bg-tertiary);"><tr>${headers}</tr></thead><tbody>${bodyRows}</tbody></table></div>`;
    })
    // Lists
    .replace(/^- (.+)$/gm, '<li style="margin:.2rem 0 .2rem 1.25rem;list-style:disc;">$1</li>')
    .replace(/(<li[^>]*>.*<\/li>\n?)+/g, m => `<ul style="margin:.5rem 0;">${m}</ul>`)
    // Line breaks
    .replace(/\n\n/g, '</p><p style="margin:.5rem 0;">')
    .replace(/\n/g, '<br/>');
}

function copyAICode(btn) {
  const code = btn.closest('.code-block').querySelector('code').textContent;
  navigator.clipboard.writeText(code).then(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
    setTimeout(() => btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy', 2000);
  });
}
