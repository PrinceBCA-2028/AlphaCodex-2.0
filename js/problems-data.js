/* ============================================================
   AlphaCodex 2.0 — Problems Dataset
   ============================================================ */
'use strict';

const PROBLEMS = [
  {
    id: 1, title: "Two Sum", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Hash Table"], topic: "DSA",
    description: "Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9, so return [0, 1]." }],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "Only one valid answer exists"],
    hints: ["Use a hash map to store seen values", "Think about the complement: target - nums[i]"],
    solution: { js: "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const c = target - nums[i];\n    if (map.has(c)) return [map.get(c), i];\n    map.set(nums[i], i);\n  }\n}", python: "def twoSum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target-n], i]\n        seen[n] = i", java: "public int[] twoSum(int[] nums, int target) {\n    Map<Integer,Integer> m = new HashMap<>();\n    for(int i=0;i<nums.length;i++){\n        int c=target-nums[i];\n        if(m.containsKey(c)) return new int[]{m.get(c),i};\n        m.put(nums[i],i);\n    }\n    return new int[]{};\n}", cpp: "vector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int,int> m;\n    for(int i=0;i<(int)nums.size();i++){\n        int c=target-nums[i];\n        if(m.count(c)) return {m[c],i};\n        m[nums[i]]=i;\n    }\n    return {};\n}" },
    acceptance: 72, submissions: 15420
  },
  {
    id: 2, title: "Valid Parentheses", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Stack","String"], topic: "DSA",
    description: "Given a string <code>s</code> containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must be closed by the same type of brackets in the correct order.",
    examples: [{ input: 's = "()"', output: "true", explanation: "Simple matching pair." }, { input: 's = "()[]{}"', output: "true", explanation: "All pairs match." }, { input: 's = "(]"', output: "false", explanation: "Mismatched brackets." }],
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses only '()[]{}'"],
    hints: ["Use a stack", "Push opening brackets; pop and verify on closing brackets"],
    solution: { js: "function isValid(s) {\n  const stack = [];\n  const map = {')':'(', '}':'{', ']':'['};\n  for (const ch of s) {\n    if ('([{'.includes(ch)) stack.push(ch);\n    else if (stack.pop() !== map[ch]) return false;\n  }\n  return stack.length === 0;\n}", python: "def isValid(s):\n    stack = []\n    m = {')':'(', '}':'{', ']':'['}\n    for c in s:\n        if c in '([{': stack.append(c)\n        elif not stack or stack.pop() != m[c]: return False\n    return not stack", java: "public boolean isValid(String s) {\n    Deque<Character> stack = new ArrayDeque<>();\n    for (char c : s.toCharArray()) {\n        if (c=='('||c=='['||c=='{') stack.push(c);\n        else {\n            if (stack.isEmpty()) return false;\n            char t=stack.pop();\n            if((c==')'&&t!='(')||(c==']'&&t!='[')||(c=='}'&&t!='{')) return false;\n        }\n    }\n    return stack.isEmpty();\n}", cpp: "bool isValid(string s) {\n    stack<char> st;\n    for(char c:s){\n        if(c=='('||c=='['||c=='{') st.push(c);\n        else{\n            if(st.empty()) return false;\n            char t=st.top(); st.pop();\n            if((c==')'&&t!='(')||(c==']'&&t!='[')||(c=='}'&&t!='{')) return false;\n        }\n    }\n    return st.empty();\n}" },
    acceptance: 68, submissions: 12300
  },
  {
    id: 3, title: "Maximum Subarray", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Dynamic Programming"], topic: "DSA",
    description: "Given an integer array <code>nums</code>, find the subarray with the largest sum, and return its sum. (Kadane's Algorithm)",
    examples: [{ input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "[4,-1,2,1] has the largest sum 6." }],
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: ["Use Kadane's algorithm", "Track currentSum and maxSum simultaneously"],
    solution: { js: "function maxSubArray(nums) {\n  let max = nums[0], cur = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    cur = Math.max(nums[i], cur + nums[i]);\n    max = Math.max(max, cur);\n  }\n  return max;\n}", python: "def maxSubArray(nums):\n    max_s = cur = nums[0]\n    for n in nums[1:]:\n        cur = max(n, cur + n)\n        max_s = max(max_s, cur)\n    return max_s", java: "public int maxSubArray(int[] nums) {\n    int max=nums[0], cur=nums[0];\n    for(int i=1;i<nums.length;i++){\n        cur=Math.max(nums[i],cur+nums[i]);\n        max=Math.max(max,cur);\n    }\n    return max;\n}", cpp: "int maxSubArray(vector<int>& nums) {\n    int maxS=nums[0],cur=nums[0];\n    for(int i=1;i<nums.size();i++){\n        cur=max(nums[i],cur+nums[i]);\n        maxS=max(maxS,cur);\n    }\n    return maxS;\n}" },
    acceptance: 54, submissions: 18900
  },
  {
    id: 4, title: "Binary Search", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Binary Search"], topic: "DSA",
    description: "Given an array of integers <code>nums</code> sorted in ascending order, and an integer <code>target</code>, write a function to search <code>target</code> in <code>nums</code>. If target exists, return its index. Otherwise, return -1. You must write an algorithm with O(log n) runtime complexity.",
    examples: [{ input: "nums = [-1,0,3,5,9,12], target = 9", output: "4", explanation: "9 exists at index 4." }],
    constraints: ["1 <= nums.length <= 10^4", "All integers are unique", "nums is sorted ascending"],
    hints: ["Use left and right pointers", "mid = left + (right-left)/2 avoids overflow"],
    solution: { js: "function search(nums, target) {\n  let l=0, r=nums.length-1;\n  while(l<=r){\n    const mid=Math.floor((l+r)/2);\n    if(nums[mid]===target) return mid;\n    else if(nums[mid]<target) l=mid+1;\n    else r=mid-1;\n  }\n  return -1;\n}", python: "def search(nums, target):\n    l, r = 0, len(nums)-1\n    while l <= r:\n        mid = (l+r)//2\n        if nums[mid]==target: return mid\n        elif nums[mid]<target: l=mid+1\n        else: r=mid-1\n    return -1", java: "public int search(int[] nums, int target){\n    int l=0,r=nums.length-1;\n    while(l<=r){\n        int mid=l+(r-l)/2;\n        if(nums[mid]==target) return mid;\n        else if(nums[mid]<target) l=mid+1;\n        else r=mid-1;\n    }\n    return -1;\n}", cpp: "int search(vector<int>& nums,int target){\n    int l=0,r=nums.size()-1;\n    while(l<=r){\n        int mid=l+(r-l)/2;\n        if(nums[mid]==target) return mid;\n        else if(nums[mid]<target) l=mid+1;\n        else r=mid-1;\n    }\n    return -1;\n}" },
    acceptance: 81, submissions: 22400
  },
  {
    id: 5, title: "Reverse Linked List", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Linked List","Recursion"], topic: "DSA",
    description: "Given the <code>head</code> of a singly linked list, reverse the list, and return the reversed list.",
    examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]", explanation: "List is reversed in-place." }],
    constraints: ["The number of nodes is in [0, 5000]", "-5000 <= Node.val <= 5000"],
    hints: ["Use three pointers: prev, curr, next", "Iterative approach is O(n) time, O(1) space"],
    solution: { js: "function reverseList(head) {\n  let prev=null, curr=head;\n  while(curr){\n    const next=curr.next;\n    curr.next=prev;\n    prev=curr; curr=next;\n  }\n  return prev;\n}", python: "def reverseList(head):\n    prev, curr = None, head\n    while curr:\n        curr.next, prev, curr = prev, curr, curr.next\n    return prev", java: "public ListNode reverseList(ListNode head){\n    ListNode prev=null, curr=head;\n    while(curr!=null){\n        ListNode next=curr.next;\n        curr.next=prev; prev=curr; curr=next;\n    }\n    return prev;\n}", cpp: "ListNode* reverseList(ListNode* head){\n    ListNode* prev=nullptr, *curr=head;\n    while(curr){\n        ListNode* next=curr->next;\n        curr->next=prev; prev=curr; curr=next;\n    }\n    return prev;\n}" },
    acceptance: 76, submissions: 19800
  },
  {
    id: 6, title: "Climbing Stairs", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Math","Dynamic Programming","Memoization"], topic: "DSA",
    description: "You are climbing a staircase. It takes <code>n</code> steps to reach the top. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    examples: [{ input: "n = 3", output: "3", explanation: "Three ways: (1+1+1), (1+2), (2+1)." }],
    constraints: ["1 <= n <= 45"],
    hints: ["This is basically Fibonacci", "dp[i] = dp[i-1] + dp[i-2]"],
    solution: { js: "function climbStairs(n) {\n  let a=1, b=2;\n  if(n<=2) return n;\n  for(let i=3;i<=n;i++) [a,b]=[b,a+b];\n  return b;\n}", python: "def climbStairs(n):\n    a, b = 1, 1\n    for _ in range(n-1):\n        a, b = b, a+b\n    return b", java: "public int climbStairs(int n){\n    if(n<=2) return n;\n    int a=1,b=2;\n    for(int i=3;i<=n;i++){int c=a+b;a=b;b=c;}\n    return b;\n}", cpp: "int climbStairs(int n){\n    if(n<=2) return n;\n    int a=1,b=2;\n    for(int i=3;i<=n;i++){int c=a+b;a=b;b=c;}\n    return b;\n}" },
    acceptance: 83, submissions: 28100
  },
  {
    id: 7, title: "Contains Duplicate", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Hash Table","Sorting"], topic: "DSA",
    description: "Given an integer array <code>nums</code>, return <code>true</code> if any value appears at least twice, and <code>false</code> if every element is distinct.",
    examples: [{ input: "nums = [1,2,3,1]", output: "true", explanation: "1 appears twice." }],
    constraints: ["1 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: ["Use a Set to track seen values in O(n) time"],
    solution: { js: "function containsDuplicate(nums){\n  return new Set(nums).size !== nums.length;\n}", python: "def containsDuplicate(nums):\n    return len(set(nums)) != len(nums)", java: "public boolean containsDuplicate(int[] nums){\n    Set<Integer> s=new HashSet<>();\n    for(int n:nums) if(!s.add(n)) return true;\n    return false;\n}", cpp: "bool containsDuplicate(vector<int>& nums){\n    return unordered_set<int>(nums.begin(),nums.end()).size()!=nums.size();\n}" },
    acceptance: 79, submissions: 31200
  },
  {
    id: 8, title: "Best Time to Buy and Sell Stock", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Dynamic Programming"], topic: "DSA",
    description: "You are given an array <code>prices</code> where <code>prices[i]</code> is the price of a given stock on the <code>i</code>th day. Maximize your profit by choosing a single day to buy and a future day to sell. Return the maximum profit; return 0 if no profit is possible.",
    examples: [{ input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy at price 1, sell at price 6, profit = 5." }],
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    hints: ["Track minimum price seen so far", "Compute profit = current price - min price"],
    solution: { js: "function maxProfit(prices){\n  let min=Infinity, max=0;\n  for(const p of prices){\n    min=Math.min(min,p);\n    max=Math.max(max,p-min);\n  }\n  return max;\n}", python: "def maxProfit(prices):\n    min_p, max_p = float('inf'), 0\n    for p in prices:\n        min_p=min(min_p,p)\n        max_p=max(max_p, p-min_p)\n    return max_p", java: "public int maxProfit(int[] prices){\n    int min=Integer.MAX_VALUE, max=0;\n    for(int p:prices){min=Math.min(min,p);max=Math.max(max,p-min);}\n    return max;\n}", cpp: "int maxProfit(vector<int>& prices){\n    int mn=INT_MAX,mx=0;\n    for(int p:prices){mn=min(mn,p);mx=max(mx,p-mn);}\n    return mx;\n}" },
    acceptance: 70, submissions: 25600
  },
  {
    id: 9, title: "Valid Palindrome", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Two Pointers","String"], topic: "DSA",
    description: "A phrase is a palindrome if, after converting all uppercase to lowercase and removing all non-alphanumeric characters, it reads the same forward and backward. Given a string <code>s</code>, return true if it is a palindrome.",
    examples: [{ input: 's = "A man, a plan, a canal: Panama"', output: "true", explanation: '"amanaplanacanalpanama" is a palindrome.' }],
    constraints: ["1 <= s.length <= 2*10^5"],
    hints: ["Use two pointers", "Skip non-alphanumeric characters"],
    solution: { js: "function isPalindrome(s){\n  const c=s.toLowerCase().replace(/[^a-z0-9]/g,'');\n  return c===c.split('').reverse().join('');\n}", python: "def isPalindrome(s):\n    s=''.join(c.lower() for c in s if c.isalnum())\n    return s==s[::-1]", java: "public boolean isPalindrome(String s){\n    int l=0,r=s.length()-1;\n    while(l<r){\n        while(l<r&&!Character.isLetterOrDigit(s.charAt(l)))l++;\n        while(l<r&&!Character.isLetterOrDigit(s.charAt(r)))r--;\n        if(Character.toLowerCase(s.charAt(l))!=Character.toLowerCase(s.charAt(r)))return false;\n        l++;r--;\n    }\n    return true;\n}", cpp: "bool isPalindrome(string s){\n    int l=0,r=s.size()-1;\n    while(l<r){\n        while(l<r&&!isalnum(s[l]))l++;\n        while(l<r&&!isalnum(s[r]))r--;\n        if(tolower(s[l])!=tolower(s[r]))return false;\n        l++;r--;\n    }\n    return true;\n}" },
    acceptance: 65, submissions: 20100
  },
  {
    id: 10, title: "Longest Substring Without Repeating Characters", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Hash Table","String","Sliding Window"], topic: "DSA",
    description: "Given a string <code>s</code>, find the length of the longest substring without repeating characters.",
    examples: [{ input: 's = "abcabcbb"', output: "3", explanation: '"abc" has length 3.' }],
    constraints: ["0 <= s.length <= 5*10^4"],
    hints: ["Use sliding window with a Set", "Expand right, shrink left on duplicate"],
    solution: { js: "function lengthOfLongestSubstring(s){\n  const set=new Set();\n  let l=0,max=0;\n  for(let r=0;r<s.length;r++){\n    while(set.has(s[r])) set.delete(s[l++]);\n    set.add(s[r]);\n    max=Math.max(max,r-l+1);\n  }\n  return max;\n}", python: "def lengthOfLongestSubstring(s):\n    seen={};l=mx=0\n    for r,c in enumerate(s):\n        if c in seen and seen[c]>=l: l=seen[c]+1\n        seen[c]=r\n        mx=max(mx,r-l+1)\n    return mx", java: "public int lengthOfLongestSubstring(String s){\n    Map<Character,Integer> m=new HashMap<>();\n    int max=0;\n    for(int l=0,r=0;r<s.length();r++){\n        if(m.containsKey(s.charAt(r))) l=Math.max(l,m.get(s.charAt(r))+1);\n        m.put(s.charAt(r),r);\n        max=Math.max(max,r-l+1);\n    }\n    return max;\n}", cpp: "int lengthOfLongestSubstring(string s){\n    unordered_map<char,int> m;\n    int l=0,mx=0;\n    for(int r=0;r<s.size();r++){\n        if(m.count(s[r])) l=max(l,m[s[r]]+1);\n        m[s[r]]=r;\n        mx=max(mx,r-l+1);\n    }\n    return mx;\n}" },
    acceptance: 59, submissions: 29800
  },
  {
    id: 11, title: "3Sum", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Two Pointers","Sorting"], topic: "DSA",
    description: "Given an integer array <code>nums</code>, return all the triplets <code>[nums[i], nums[j], nums[k]]</code> such that i, j, k are distinct and <code>nums[i] + nums[j] + nums[k] == 0</code>. The solution set must not contain duplicate triplets.",
    examples: [{ input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]", explanation: "Two unique triplets sum to zero." }],
    constraints: ["3 <= nums.length <= 3000", "-10^5 <= nums[i] <= 10^5"],
    hints: ["Sort the array first", "Fix one element, use two pointers for the rest"],
    solution: { js: "function threeSum(nums){\n  nums.sort((a,b)=>a-b);\n  const res=[];\n  for(let i=0;i<nums.length-2;i++){\n    if(i>0&&nums[i]===nums[i-1]) continue;\n    let l=i+1,r=nums.length-1;\n    while(l<r){\n      const s=nums[i]+nums[l]+nums[r];\n      if(s===0){res.push([nums[i],nums[l],nums[r]]);while(l<r&&nums[l]===nums[l+1])l++;while(l<r&&nums[r]===nums[r-1])r--;l++;r--;}\n      else if(s<0) l++;\n      else r--;\n    }\n  }\n  return res;\n}", python: "def threeSum(nums):\n    nums.sort();res=[]\n    for i in range(len(nums)-2):\n        if i>0 and nums[i]==nums[i-1]: continue\n        l,r=i+1,len(nums)-1\n        while l<r:\n            s=nums[i]+nums[l]+nums[r]\n            if s==0:\n                res.append([nums[i],nums[l],nums[r]])\n                while l<r and nums[l]==nums[l+1]: l+=1\n                while l<r and nums[r]==nums[r-1]: r-=1\n                l+=1;r-=1\n            elif s<0: l+=1\n            else: r-=1\n    return res", java: "public List<List<Integer>> threeSum(int[] nums){\n    Arrays.sort(nums);\n    List<List<Integer>> res=new ArrayList<>();\n    for(int i=0;i<nums.length-2;i++){\n        if(i>0&&nums[i]==nums[i-1]) continue;\n        int l=i+1,r=nums.length-1;\n        while(l<r){int s=nums[i]+nums[l]+nums[r];if(s==0){res.add(Arrays.asList(nums[i],nums[l],nums[r]));while(l<r&&nums[l]==nums[l+1])l++;while(l<r&&nums[r]==nums[r-1])r--;l++;r--;}else if(s<0)l++;else r--;}\n    }\n    return res;\n}", cpp: "vector<vector<int>> threeSum(vector<int>& nums){\n    sort(nums.begin(),nums.end());\n    vector<vector<int>> res;\n    for(int i=0;i<(int)nums.size()-2;i++){\n        if(i>0&&nums[i]==nums[i-1]) continue;\n        int l=i+1,r=nums.size()-1;\n        while(l<r){int s=nums[i]+nums[l]+nums[r];if(s==0){res.push_back({nums[i],nums[l],nums[r]});while(l<r&&nums[l]==nums[l+1])l++;while(l<r&&nums[r]==nums[r-1])r--;l++;r--;}else if(s<0)l++;else r--;}\n    }\n    return res;\n}" },
    acceptance: 44, submissions: 22100
  },
  {
    id: 12, title: "Coin Change", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Dynamic Programming","BFS"], topic: "DSA",
    description: "You are given an integer array <code>coins</code> representing coins of different denominations and an integer <code>amount</code> representing a total amount of money. Return the fewest number of coins needed to make up that amount. If that amount cannot be made up, return -1.",
    examples: [{ input: "coins = [1,5,11], amount = 11", output: "1", explanation: "Use one coin of value 11." }],
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2^31-1", "0 <= amount <= 10^4"],
    hints: ["Use bottom-up DP", "dp[i] = min coins to make amount i"],
    solution: { js: "function coinChange(coins, amount){\n  const dp=new Array(amount+1).fill(Infinity);\n  dp[0]=0;\n  for(let i=1;i<=amount;i++)\n    for(const c of coins)\n      if(c<=i) dp[i]=Math.min(dp[i],dp[i-c]+1);\n  return dp[amount]===Infinity?-1:dp[amount];\n}", python: "def coinChange(coins, amount):\n    dp=[float('inf')]*(amount+1)\n    dp[0]=0\n    for i in range(1,amount+1):\n        for c in coins:\n            if c<=i: dp[i]=min(dp[i],dp[i-c]+1)\n    return dp[amount] if dp[amount]!=float('inf') else -1", java: "public int coinChange(int[] coins, int amount){\n    int[] dp=new int[amount+1];\n    Arrays.fill(dp,amount+1);\n    dp[0]=0;\n    for(int i=1;i<=amount;i++)\n        for(int c:coins)\n            if(c<=i) dp[i]=Math.min(dp[i],dp[i-c]+1);\n    return dp[amount]>amount?-1:dp[amount];\n}", cpp: "int coinChange(vector<int>& coins,int amount){\n    vector<int> dp(amount+1,amount+1);\n    dp[0]=0;\n    for(int i=1;i<=amount;i++)\n        for(int c:coins)\n            if(c<=i) dp[i]=min(dp[i],dp[i-c]+1);\n    return dp[amount]>amount?-1:dp[amount];\n}" },
    acceptance: 51, submissions: 17800
  },
  {
    id: 13, title: "House Robber", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Dynamic Programming"], topic: "DSA",
    description: "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. Adjacent houses have security systems, so you cannot rob two adjacent houses. Given an integer array <code>nums</code> representing the amount of money of each house, return the maximum amount you can rob without alerting police.",
    examples: [{ input: "nums = [1,2,3,1]", output: "4", explanation: "Rob house 1 (1) + house 3 (3) = 4." }],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
    hints: ["dp[i] = max(dp[i-1], dp[i-2] + nums[i])"],
    solution: { js: "function rob(nums){\n  let prev2=0,prev1=0;\n  for(const n of nums){\n    const cur=Math.max(prev1,prev2+n);\n    prev2=prev1; prev1=cur;\n  }\n  return prev1;\n}", python: "def rob(nums):\n    p2=p1=0\n    for n in nums:\n        p2,p1=p1,max(p1,p2+n)\n    return p1", java: "public int rob(int[] nums){\n    int p2=0,p1=0;\n    for(int n:nums){int c=Math.max(p1,p2+n);p2=p1;p1=c;}\n    return p1;\n}", cpp: "int rob(vector<int>& nums){\n    int p2=0,p1=0;\n    for(int n:nums){int c=max(p1,p2+n);p2=p1;p1=c;}\n    return p1;\n}" },
    acceptance: 62, submissions: 21500
  },
  {
    id: 14, title: "Number of Islands", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","BFS","DFS","Union Find"], topic: "DSA",
    description: "Given an <code>m x n</code> 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    examples: [{ input: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]', output: "2", explanation: "Two separate islands exist." }],
    constraints: ["m == grid.length", "n == grid[i].length", "1 <= m, n <= 300"],
    hints: ["DFS/BFS from each unvisited land cell", "Mark visited cells to avoid recounting"],
    solution: { js: "function numIslands(grid){\n  let count=0;\n  const dfs=(r,c)=>{\n    if(r<0||c<0||r>=grid.length||c>=grid[0].length||grid[r][c]==='0') return;\n    grid[r][c]='0';\n    dfs(r+1,c);dfs(r-1,c);dfs(r,c+1);dfs(r,c-1);\n  };\n  for(let r=0;r<grid.length;r++)\n    for(let c=0;c<grid[0].length;c++)\n      if(grid[r][c]==='1'){count++;dfs(r,c);}\n  return count;\n}", python: "def numIslands(grid):\n    def dfs(r,c):\n        if r<0 or c<0 or r>=len(grid) or c>=len(grid[0]) or grid[r][c]=='0': return\n        grid[r][c]='0'\n        dfs(r+1,c);dfs(r-1,c);dfs(r,c+1);dfs(r,c-1)\n    count=0\n    for r in range(len(grid)):\n        for c in range(len(grid[0])):\n            if grid[r][c]=='1':\n                count+=1; dfs(r,c)\n    return count", java: "public int numIslands(char[][] grid){\n    int count=0;\n    for(int r=0;r<grid.length;r++)\n        for(int c=0;c<grid[0].length;c++)\n            if(grid[r][c]=='1'){count++;dfs(grid,r,c);}\n    return count;\n}\nvoid dfs(char[][] g,int r,int c){\n    if(r<0||c<0||r>=g.length||c>=g[0].length||g[r][c]=='0') return;\n    g[r][c]='0';dfs(g,r+1,c);dfs(g,r-1,c);dfs(g,r,c+1);dfs(g,r,c-1);\n}", cpp: "void dfs(vector<vector<char>>& g,int r,int c){\n    if(r<0||c<0||r>=g.size()||c>=g[0].size()||g[r][c]=='0') return;\n    g[r][c]='0';dfs(g,r+1,c);dfs(g,r-1,c);dfs(g,r,c+1);dfs(g,r,c-1);\n}\nint numIslands(vector<vector<char>>& grid){\n    int cnt=0;\n    for(int r=0;r<grid.size();r++)\n        for(int c=0;c<grid[0].size();c++)\n            if(grid[r][c]=='1'){cnt++;dfs(grid,r,c);}\n    return cnt;\n}" },
    acceptance: 58, submissions: 24300
  },
  {
    id: 15, title: "Merge Intervals", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Sorting"], topic: "DSA",
    description: "Given an array of <code>intervals</code> where <code>intervals[i] = [start_i, end_i]</code>, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    examples: [{ input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", explanation: "[1,3] and [2,6] overlap, merge to [1,6]." }],
    constraints: ["1 <= intervals.length <= 10^4", "intervals[i].length == 2", "0 <= start_i <= end_i <= 10^4"],
    hints: ["Sort by start time", "Merge if current start <= previous end"],
    solution: { js: "function merge(intervals){\n  intervals.sort((a,b)=>a[0]-b[0]);\n  const res=[intervals[0]];\n  for(const [s,e] of intervals.slice(1)){\n    if(s<=res[res.length-1][1]) res[res.length-1][1]=Math.max(res[res.length-1][1],e);\n    else res.push([s,e]);\n  }\n  return res;\n}", python: "def merge(intervals):\n    intervals.sort();res=[intervals[0]]\n    for s,e in intervals[1:]:\n        if s<=res[-1][1]: res[-1][1]=max(res[-1][1],e)\n        else: res.append([s,e])\n    return res", java: "public int[][] merge(int[][] intervals){\n    Arrays.sort(intervals,(a,b)->a[0]-b[0]);\n    List<int[]> res=new ArrayList<>();\n    res.add(intervals[0]);\n    for(int i=1;i<intervals.length;i++){\n        int[] last=res.get(res.size()-1);\n        if(intervals[i][0]<=last[1]) last[1]=Math.max(last[1],intervals[i][1]);\n        else res.add(intervals[i]);\n    }\n    return res.toArray(new int[0][]);\n}", cpp: "vector<vector<int>> merge(vector<vector<int>>& intervals){\n    sort(intervals.begin(),intervals.end());\n    vector<vector<int>> res={intervals[0]};\n    for(auto& iv:intervals){\n        if(iv[0]<=res.back()[1]) res.back()[1]=max(res.back()[1],iv[1]);\n        else res.push_back(iv);\n    }\n    return res;\n}" },
    acceptance: 55, submissions: 19200
  },
  {
    id: 16, title: "Trapping Rain Water", difficulty: "Hard",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Two Pointers","Stack"], topic: "DSA",
    description: "Given <code>n</code> non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    examples: [{ input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6", explanation: "6 units of rainwater are trapped." }],
    constraints: ["n == height.length", "1 <= n <= 2*10^4", "0 <= height[i] <= 10^5"],
    hints: ["Two pointer approach: track left max and right max", "Water at index i = min(leftMax, rightMax) - height[i]"],
    solution: { js: "function trap(height){\n  let l=0,r=height.length-1,lMax=0,rMax=0,water=0;\n  while(l<r){\n    if(height[l]<height[r]){\n      lMax=Math.max(lMax,height[l]);\n      water+=lMax-height[l]; l++;\n    } else {\n      rMax=Math.max(rMax,height[r]);\n      water+=rMax-height[r]; r--;\n    }\n  }\n  return water;\n}", python: "def trap(height):\n    l,r=0,len(height)-1\n    lMax=rMax=water=0\n    while l<r:\n        if height[l]<height[r]:\n            lMax=max(lMax,height[l])\n            water+=lMax-height[l]; l+=1\n        else:\n            rMax=max(rMax,height[r])\n            water+=rMax-height[r]; r-=1\n    return water", java: "public int trap(int[] height){\n    int l=0,r=height.length-1,lMax=0,rMax=0,water=0;\n    while(l<r){\n        if(height[l]<height[r]){lMax=Math.max(lMax,height[l]);water+=lMax-height[l];l++;}\n        else{rMax=Math.max(rMax,height[r]);water+=rMax-height[r];r--;}\n    }\n    return water;\n}", cpp: "int trap(vector<int>& h){\n    int l=0,r=h.size()-1,lM=0,rM=0,w=0;\n    while(l<r){\n        if(h[l]<h[r]){lM=max(lM,h[l]);w+=lM-h[l];l++;}\n        else{rM=max(rM,h[r]);w+=rM-h[r];r--;}\n    }\n    return w;\n}" },
    acceptance: 42, submissions: 16700
  }
  {
    id: 17, title: "Longest Common Subsequence", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["String","Dynamic Programming"], topic: "DSA",
    description: "Given two strings <code>text1</code> and <code>text2</code>, return the length of their longest common subsequence. A subsequence is a sequence derived from a string by deleting some characters without changing the relative order.",
    examples: [{ input: 'text1 = "abcde", text2 = "ace"', output: "3", explanation: 'The LCS is "ace", which has length 3.' }],
    constraints: ["1 <= text1.length, text2.length <= 1000"],
    hints: ["Build a 2D DP table", "dp[i][j] = LCS of text1[0..i] and text2[0..j]"],
    solution: { js: "function longestCommonSubsequence(text1,text2){\n  const m=text1.length,n=text2.length;\n  const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));\n  for(let i=1;i<=m;i++)\n    for(let j=1;j<=n;j++)\n      if(text1[i-1]===text2[j-1]) dp[i][j]=dp[i-1][j-1]+1;\n      else dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1]);\n  return dp[m][n];\n}", python: "def longestCommonSubsequence(text1,text2):\n    m,n=len(text1),len(text2)\n    dp=[[0]*(n+1) for _ in range(m+1)]\n    for i in range(1,m+1):\n        for j in range(1,n+1):\n            if text1[i-1]==text2[j-1]: dp[i][j]=dp[i-1][j-1]+1\n            else: dp[i][j]=max(dp[i-1][j],dp[i][j-1])\n    return dp[m][n]", java: "public int longestCommonSubsequence(String t1,String t2){\n    int m=t1.length(),n=t2.length();\n    int[][] dp=new int[m+1][n+1];\n    for(int i=1;i<=m;i++)\n        for(int j=1;j<=n;j++)\n            if(t1.charAt(i-1)==t2.charAt(j-1)) dp[i][j]=dp[i-1][j-1]+1;\n            else dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1]);\n    return dp[m][n];\n}", cpp: "int longestCommonSubsequence(string t1,string t2){\n    int m=t1.size(),n=t2.size();\n    vector<vector<int>> dp(m+1,vector<int>(n+1,0));\n    for(int i=1;i<=m;i++)\n        for(int j=1;j<=n;j++)\n            if(t1[i-1]==t2[j-1]) dp[i][j]=dp[i-1][j-1]+1;\n            else dp[i][j]=max(dp[i-1][j],dp[i][j-1]);\n    return dp[m][n];\n}" },
    acceptance: 55, submissions: 14200
  },
  {
    id: 18, title: "Word Break", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Hash Table","String","Dynamic Programming","Trie"], topic: "DSA",
    description: "Given a string <code>s</code> and a dictionary of strings <code>wordDict</code>, return true if <code>s</code> can be segmented into a space-separated sequence of one or more dictionary words.",
    examples: [{ input: 's = "leetcode", wordDict = ["leet","code"]', output: "true", explanation: '"leetcode" can be segmented as "leet code".' }],
    constraints: ["1 <= s.length <= 300", "1 <= wordDict.length <= 1000"],
    hints: ["DP: dp[i] = can s[0..i-1] be segmented?", "Check all possible last word endings"],
    solution: { js: "function wordBreak(s,wordDict){\n  const set=new Set(wordDict);\n  const dp=new Array(s.length+1).fill(false);\n  dp[0]=true;\n  for(let i=1;i<=s.length;i++)\n    for(let j=0;j<i;j++)\n      if(dp[j]&&set.has(s.slice(j,i))){dp[i]=true;break;}\n  return dp[s.length];\n}", python: "def wordBreak(s,wordDict):\n    ws=set(wordDict)\n    dp=[False]*(len(s)+1)\n    dp[0]=True\n    for i in range(1,len(s)+1):\n        for j in range(i):\n            if dp[j] and s[j:i] in ws:\n                dp[i]=True; break\n    return dp[-1]", java: "public boolean wordBreak(String s,List<String> wordDict){\n    Set<String> set=new HashSet<>(wordDict);\n    boolean[] dp=new boolean[s.length()+1];\n    dp[0]=true;\n    for(int i=1;i<=s.length();i++)\n        for(int j=0;j<i;j++)\n            if(dp[j]&&set.contains(s.substring(j,i))){dp[i]=true;break;}\n    return dp[s.length()];\n}", cpp: "bool wordBreak(string s,vector<string>& wordDict){\n    unordered_set<string> ws(wordDict.begin(),wordDict.end());\n    int n=s.size();\n    vector<bool> dp(n+1,false);\n    dp[0]=true;\n    for(int i=1;i<=n;i++)\n        for(int j=0;j<i;j++)\n            if(dp[j]&&ws.count(s.substr(j,i-j))){dp[i]=true;break;}\n    return dp[n];\n}" },
    acceptance: 49, submissions: 16500
  },
  {
    id: 19, title: "Search in Rotated Sorted Array", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Binary Search"], topic: "DSA",
    description: "There is an integer array <code>nums</code> sorted in ascending order (with distinct values). It is possibly rotated at some pivot. Given the array <code>nums</code> after the possible rotation and an integer <code>target</code>, return the index of target if it is in nums, or -1 if it is not in nums.",
    examples: [{ input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4", explanation: "Target 0 is at index 4." }],
    constraints: ["1 <= nums.length <= 5000", "All values are unique"],
    hints: ["Modified binary search", "Determine which half is sorted, then check if target is in that half"],
    solution: { js: "function search(nums,target){\n  let l=0,r=nums.length-1;\n  while(l<=r){\n    const mid=Math.floor((l+r)/2);\n    if(nums[mid]===target) return mid;\n    if(nums[l]<=nums[mid]){\n      if(target>=nums[l]&&target<nums[mid]) r=mid-1;\n      else l=mid+1;\n    } else {\n      if(target>nums[mid]&&target<=nums[r]) l=mid+1;\n      else r=mid-1;\n    }\n  }\n  return -1;\n}", python: "def search(nums,target):\n    l,r=0,len(nums)-1\n    while l<=r:\n        mid=(l+r)//2\n        if nums[mid]==target: return mid\n        if nums[l]<=nums[mid]:\n            if nums[l]<=target<nums[mid]: r=mid-1\n            else: l=mid+1\n        else:\n            if nums[mid]<target<=nums[r]: l=mid+1\n            else: r=mid-1\n    return -1", java: "public int search(int[] nums,int target){\n    int l=0,r=nums.length-1;\n    while(l<=r){\n        int mid=l+(r-l)/2;\n        if(nums[mid]==target) return mid;\n        if(nums[l]<=nums[mid]){if(target>=nums[l]&&target<nums[mid])r=mid-1;else l=mid+1;}\n        else{if(target>nums[mid]&&target<=nums[r])l=mid+1;else r=mid-1;}\n    }\n    return -1;\n}", cpp: "int search(vector<int>& nums,int target){\n    int l=0,r=nums.size()-1;\n    while(l<=r){\n        int mid=l+(r-l)/2;\n        if(nums[mid]==target) return mid;\n        if(nums[l]<=nums[mid]){if(target>=nums[l]&&target<nums[mid])r=mid-1;else l=mid+1;}\n        else{if(target>nums[mid]&&target<=nums[r])l=mid+1;else r=mid-1;}\n    }\n    return -1;\n}" },
    acceptance: 46, submissions: 18900
  },
  {
    id: 20, title: "Product of Array Except Self", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Prefix Sum"], topic: "DSA",
    description: "Given an integer array <code>nums</code>, return an array <code>answer</code> such that <code>answer[i]</code> is equal to the product of all the elements of <code>nums</code> except <code>nums[i]</code>. You must solve it in O(n) time without using the division operation.",
    examples: [{ input: "nums = [1,2,3,4]", output: "[24,12,8,6]", explanation: "Product of all except each element." }],
    constraints: ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30"],
    hints: ["Build prefix product array", "Then multiply by suffix product from right"],
    solution: { js: "function productExceptSelf(nums){\n  const n=nums.length,res=new Array(n).fill(1);\n  let prefix=1;\n  for(let i=0;i<n;i++){res[i]=prefix;prefix*=nums[i];}\n  let suffix=1;\n  for(let i=n-1;i>=0;i--){res[i]*=suffix;suffix*=nums[i];}\n  return res;\n}", python: "def productExceptSelf(nums):\n    n=len(nums);res=[1]*n\n    p=1\n    for i in range(n): res[i]=p; p*=nums[i]\n    p=1\n    for i in range(n-1,-1,-1): res[i]*=p; p*=nums[i]\n    return res", java: "public int[] productExceptSelf(int[] nums){\n    int n=nums.length;int[] res=new int[n];\n    res[0]=1;for(int i=1;i<n;i++) res[i]=res[i-1]*nums[i-1];\n    int suf=1;for(int i=n-1;i>=0;i--){res[i]*=suf;suf*=nums[i];}\n    return res;\n}", cpp: "vector<int> productExceptSelf(vector<int>& nums){\n    int n=nums.size();vector<int> res(n,1);\n    for(int i=1;i<n;i++) res[i]=res[i-1]*nums[i-1];\n    int suf=1;for(int i=n-1;i>=0;i--){res[i]*=suf;suf*=nums[i];}\n    return res;\n}" },
    acceptance: 65, submissions: 22800
  },
  {
    id: 21, title: "Jump Game", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Greedy","Dynamic Programming"], topic: "DSA",
    description: "You are given an integer array <code>nums</code>. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.",
    examples: [{ input: "nums = [2,3,1,1,4]", output: "true", explanation: "Jump 1 step from index 0 to 1, then 3 steps to the last index." }],
    constraints: ["1 <= nums.length <= 10^4", "0 <= nums[i] <= 10^5"],
    hints: ["Track the maximum reachable index", "Greedy: maxReach = max(maxReach, i + nums[i])"],
    solution: { js: "function canJump(nums){\n  let maxReach=0;\n  for(let i=0;i<nums.length;i++){\n    if(i>maxReach) return false;\n    maxReach=Math.max(maxReach,i+nums[i]);\n  }\n  return true;\n}", python: "def canJump(nums):\n    reach=0\n    for i,n in enumerate(nums):\n        if i>reach: return False\n        reach=max(reach,i+n)\n    return True", java: "public boolean canJump(int[] nums){\n    int max=0;\n    for(int i=0;i<nums.length;i++){\n        if(i>max) return false;\n        max=Math.max(max,i+nums[i]);\n    }\n    return true;\n}", cpp: "bool canJump(vector<int>& nums){\n    int mx=0;\n    for(int i=0;i<nums.size();i++){\n        if(i>mx) return false;\n        mx=max(mx,(int)(i+nums[i]));\n    }\n    return true;\n}" },
    acceptance: 57, submissions: 20100
  },
  {
    id: 22, title: "Maximum Depth of Binary Tree", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Tree","DFS","BFS"], topic: "DSA",
    description: "Given the <code>root</code> of a binary tree, return its maximum depth. The maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "3", explanation: "Maximum depth is 3." }],
    constraints: ["The number of nodes is in [0, 10^4]", "-100 <= Node.val <= 100"],
    hints: ["Recursive DFS: return 1 + max(left, right)"],
    solution: { js: "function maxDepth(root){\n  if(!root) return 0;\n  return 1+Math.max(maxDepth(root.left),maxDepth(root.right));\n}", python: "def maxDepth(root):\n    if not root: return 0\n    return 1+max(maxDepth(root.left),maxDepth(root.right))", java: "public int maxDepth(TreeNode root){\n    if(root==null) return 0;\n    return 1+Math.max(maxDepth(root.left),maxDepth(root.right));\n}", cpp: "int maxDepth(TreeNode* root){\n    if(!root) return 0;\n    return 1+max(maxDepth(root->left),maxDepth(root->right));\n}" },
    acceptance: 87, submissions: 35400
  },
  {
    id: 23, title: "Palindrome Number", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Math"], topic: "DSA",
    description: "Given an integer <code>x</code>, return <code>true</code> if x is a palindrome, and false otherwise. An integer is a palindrome when it reads the same forward and backward.",
    examples: [{ input: "x = 121", output: "true", explanation: "121 reads the same from left to right and from right to left." }],
    constraints: ["-2^31 <= x <= 2^31-1"],
    hints: ["Negative numbers are never palindromes", "Convert to string and compare, or reverse half the digits"],
    solution: { js: "function isPalindrome(x){\n  if(x<0) return false;\n  const s=x.toString();\n  return s===s.split('').reverse().join('');\n}", python: "def isPalindrome(x):\n    return x>=0 and str(x)==str(x)[::-1]", java: "public boolean isPalindrome(int x){\n    if(x<0) return false;\n    String s=String.valueOf(x);\n    return s.equals(new StringBuilder(s).reverse().toString());\n}", cpp: "bool isPalindrome(int x){\n    if(x<0) return false;\n    string s=to_string(x);\n    return s==string(s.rbegin(),s.rend());\n}" },
    acceptance: 73, submissions: 42100
  },
  {
    id: 24, title: "Fibonacci Number", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Math","Dynamic Programming","Recursion","Memoization"], topic: "DSA",
    description: "The Fibonacci numbers, commonly denoted F(n), form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones. F(0) = 0, F(1) = 1. Given n, calculate F(n).",
    examples: [{ input: "n = 4", output: "3", explanation: "F(4) = F(3)+F(2) = 2+1 = 3." }],
    constraints: ["0 <= n <= 30"],
    hints: ["Bottom-up DP with O(1) space", "a, b = b, a+b"],
    solution: { js: "function fib(n){\n  if(n<=1) return n;\n  let a=0,b=1;\n  for(let i=2;i<=n;i++) [a,b]=[b,a+b];\n  return b;\n}", python: "def fib(n):\n    a,b=0,1\n    for _ in range(n): a,b=b,a+b\n    return a", java: "public int fib(int n){\n    if(n<=1) return n;\n    int a=0,b=1;\n    for(int i=2;i<=n;i++){int c=a+b;a=b;b=c;}\n    return b;\n}", cpp: "int fib(int n){\n    if(n<=1) return n;\n    int a=0,b=1;\n    for(int i=2;i<=n;i++){int c=a+b;a=b;b=c;}\n    return b;\n}" },
    acceptance: 90, submissions: 48200
  },
  {
    id: 25, title: "Move Zeroes", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Two Pointers"], topic: "DSA",
    description: "Given an integer array <code>nums</code>, move all 0's to the end of it while maintaining the relative order of the non-zero elements. You must do this in-place without making a copy of the array.",
    examples: [{ input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]", explanation: "Zeroes moved to end, non-zeroes maintain order." }],
    constraints: ["1 <= nums.length <= 10^4", "Return modified array in-place"],
    hints: ["Two pointer: write pointer for non-zeros"],
    solution: { js: "function moveZeroes(nums){\n  let w=0;\n  for(const n of nums) if(n!==0) nums[w++]=n;\n  while(w<nums.length) nums[w++]=0;\n}", python: "def moveZeroes(nums):\n    w=0\n    for n in nums:\n        if n!=0: nums[w]=n; w+=1\n    while w<len(nums): nums[w]=0; w+=1", java: "public void moveZeroes(int[] nums){\n    int w=0;\n    for(int n:nums) if(n!=0) nums[w++]=n;\n    while(w<nums.length) nums[w++]=0;\n}", cpp: "void moveZeroes(vector<int>& nums){\n    int w=0;\n    for(int n:nums) if(n!=0) nums[w++]=n;\n    while(w<nums.size()) nums[w++]=0;\n}" },
    acceptance: 76, submissions: 29300
  },
  // ── JavaScript Problems ──
  {
    id: 26, title: "JavaScript Closures", difficulty: "Medium",
    language: ["JavaScript"], tags: ["Closures","Functions","Scope"], topic: "JavaScript",
    description: "Write a function <code>makeCounter()</code> that returns a counter function. Each time the counter function is called, it should return an incrementing number starting from 0. Demonstrate closure by creating two independent counters.",
    examples: [{ input: "const counter = makeCounter(); counter(); counter(); counter();", output: "0, 1, 2", explanation: "Each call returns the next value." }],
    constraints: ["The counter starts at 0", "Each counter instance must be independent"],
    hints: ["A closure captures variables from its outer scope", "Use a local variable inside makeCounter"],
    solution: { js: "function makeCounter(){\n  let count=0;\n  return function(){\n    return count++;\n  };\n}\n// Usage\nconst c1=makeCounter();\nconst c2=makeCounter();\nconsole.log(c1()); // 0\nconsole.log(c1()); // 1\nconsole.log(c2()); // 0 (independent)" },
    acceptance: 71, submissions: 8400
  },
  {
    id: 27, title: "Promise Chaining", difficulty: "Medium",
    language: ["JavaScript"], tags: ["Promises","Async","Functions"], topic: "JavaScript",
    description: "Write a function <code>fetchUserData(userId)</code> that returns a Promise. Chain three async operations: fetch user, fetch their posts, then fetch comments on the first post. Handle errors with catch.",
    examples: [{ input: "fetchUserData(1).then(data => console.log(data))", output: "{ user, posts, comments }", explanation: "Chained promises resolve in order." }],
    constraints: ["Use only .then() and .catch() syntax", "Each step depends on the previous result"],
    hints: ["Return the promise from each .then() handler", "Error in any step bubbles to .catch()"],
    solution: { js: "function fetchUserData(userId){\n  return fetch('/users/'+userId)\n    .then(res=>res.json())\n    .then(user=>{\n      return fetch('/posts?userId='+user.id)\n        .then(res=>res.json())\n        .then(posts=>({user,posts}));\n    })\n    .then(({user,posts})=>{\n      return fetch('/comments?postId='+posts[0].id)\n        .then(res=>res.json())\n        .then(comments=>({user,posts,comments}));\n    })\n    .catch(err=>console.error('Error:',err));\n}" },
    acceptance: 65, submissions: 6200
  },
  {
    id: 28, title: "Debounce Function", difficulty: "Medium",
    language: ["JavaScript"], tags: ["Functions","Timing","Performance"], topic: "JavaScript",
    description: "Implement a <code>debounce(fn, delay)</code> function that returns a debounced version of <code>fn</code>. The debounced function delays invoking <code>fn</code> until after <code>delay</code> milliseconds have elapsed since the last time it was invoked.",
    examples: [{ input: "const debouncedSearch = debounce(search, 300); input.oninput = debouncedSearch;", output: "search() called 300ms after last input", explanation: "Prevents rapid-fire API calls." }],
    constraints: ["Return a new function", "Clear the previous timer on each call"],
    hints: ["Use setTimeout and clearTimeout", "Store timer in closure"],
    solution: { js: "function debounce(fn, delay){\n  let timer;\n  return function(...args){\n    clearTimeout(timer);\n    timer=setTimeout(()=>{\n      fn.apply(this,args);\n    }, delay);\n  };\n}" },
    acceptance: 68, submissions: 7800
  },
  {
    id: 29, title: "Flatten Nested Array", difficulty: "Easy",
    language: ["JavaScript"], tags: ["Array","Recursion"], topic: "JavaScript",
    description: "Write a function <code>flatten(arr)</code> that takes a nested array of any depth and returns a new flat array containing all the values.",
    examples: [{ input: "flatten([1,[2,[3,[4]]],5])", output: "[1,2,3,4,5]", explanation: "All nesting removed." }],
    constraints: ["Works for any nesting depth", "Does not modify original array"],
    hints: ["Use Array.isArray() to check nested arrays", "Recursive approach or Array.prototype.flat(Infinity)"],
    solution: { js: "// Recursive approach\nfunction flatten(arr){\n  return arr.reduce((flat,item)=>\n    flat.concat(Array.isArray(item)?flatten(item):item),[]);\n}\n// Or using flat()\nconst flatten2=arr=>arr.flat(Infinity);" },
    acceptance: 82, submissions: 11200
  },
  {
    id: 30, title: "Async/Await with Error Handling", difficulty: "Medium",
    language: ["JavaScript"], tags: ["Async","Error Handling","Promises"], topic: "JavaScript",
    description: "Rewrite a Promise chain using async/await syntax. Implement <code>getUserProfile(id)</code> as an async function that fetches user data, their avatar, and their recent activity. Handle all errors gracefully.",
    examples: [{ input: "const profile = await getUserProfile(42);", output: "{ user, avatar, activity }", explanation: "Async function awaits each step." }],
    constraints: ["Use try/catch for error handling", "Return null if any fetch fails"],
    hints: ["async functions always return a Promise", "await pauses execution until Promise resolves"],
    solution: { js: "async function getUserProfile(id){\n  try {\n    const userRes=await fetch('/users/'+id);\n    const user=await userRes.json();\n    const [avatarRes,activityRes]=await Promise.all([\n      fetch('/avatars/'+user.id),\n      fetch('/activity/'+user.id)\n    ]);\n    const avatar=await avatarRes.json();\n    const activity=await activityRes.json();\n    return {user,avatar,activity};\n  } catch(err){\n    console.error('Profile fetch failed:',err);\n    return null;\n  }\n}" },
    acceptance: 72, submissions: 9100
  },
  {
    id: 31, title: "Array Methods Mastery", difficulty: "Easy",
    language: ["JavaScript"], tags: ["Array","Functional Programming"], topic: "JavaScript",
    description: "Given an array of student objects with <code>name</code>, <code>grade</code>, and <code>score</code> properties, use Array methods to: (1) filter students with score >= 70, (2) sort by score descending, (3) return an array of their names.",
    examples: [{ input: "students = [{name:'Alice',grade:'A',score:95},{name:'Bob',grade:'D',score:55},{name:'Carol',grade:'B',score:80}]", output: "['Alice','Carol']", explanation: "Bob's score 55 < 70 is filtered out." }],
    constraints: ["Chain filter, sort, and map", "Do not use loops"],
    hints: ["Chain: .filter().sort().map()"],
    solution: { js: "function topStudents(students){\n  return students\n    .filter(s=>s.score>=70)\n    .sort((a,b)=>b.score-a.score)\n    .map(s=>s.name);\n}" },
    acceptance: 88, submissions: 15600
  },
  {
    id: 32, title: "Prototype Chain", difficulty: "Medium",
    language: ["JavaScript"], tags: ["OOP","Prototype","Inheritance"], topic: "JavaScript",
    description: "Create an <code>Animal</code> constructor with a <code>name</code> property and a <code>speak()</code> method. Create a <code>Dog</code> constructor that inherits from <code>Animal</code> and overrides <code>speak()</code> to say 'Woof!'. Use prototype-based inheritance (no ES6 classes).",
    examples: [{ input: "const d = new Dog('Rex'); d.speak();", output: "'Rex says Woof!'", explanation: "Dog inherits from Animal via prototype chain." }],
    constraints: ["Use only prototype-based inheritance", "Dog.prototype must chain to Animal.prototype"],
    hints: ["Dog.prototype = Object.create(Animal.prototype)", "Set Dog.prototype.constructor = Dog"],
    solution: { js: "function Animal(name){\n  this.name=name;\n}\nAnimal.prototype.speak=function(){\n  return this.name+' makes a sound.';\n};\nfunction Dog(name){\n  Animal.call(this,name);\n}\nDog.prototype=Object.create(Animal.prototype);\nDog.prototype.constructor=Dog;\nDog.prototype.speak=function(){\n  return this.name+' says Woof!';\n};" },
    acceptance: 59, submissions: 7200
  },
  {
    id: 33, title: "Event Loop Understanding", difficulty: "Medium",
    language: ["JavaScript"], tags: ["Event Loop","Async","Concurrency"], topic: "JavaScript",
    description: "Predict the output order of the following code involving setTimeout, Promise.resolve, and synchronous code. Explain the event loop phases and microtask vs macrotask queues.",
    examples: [{ input: "console.log('1'); setTimeout(()=>console.log('2'),0); Promise.resolve().then(()=>console.log('3')); console.log('4');", output: "1, 4, 3, 2", explanation: "Sync first, then microtasks (Promise), then macrotasks (setTimeout)." }],
    constraints: ["Explain both microtask and macrotask queues"],
    hints: ["Microtasks (Promises) run before macrotasks (setTimeout)", "Call stack must be empty before queue processing"],
    solution: { js: "// Order of execution:\n// 1. Synchronous: console.log('1') -> prints 1\n// 2. setTimeout callback -> goes to macrotask queue\n// 3. Promise.resolve().then -> goes to microtask queue\n// 4. Synchronous: console.log('4') -> prints 4\n// 5. Call stack empty: process microtasks\n//    -> Promise callback runs: prints 3\n// 6. Process macrotasks:\n//    -> setTimeout callback runs: prints 2\n// Output: 1, 4, 3, 2" },
    acceptance: 55, submissions: 8900
  },
  // ── Python Problems ──
  {
    id: 34, title: "List Comprehension", difficulty: "Easy",
    language: ["Python"], tags: ["Python","List","Comprehension"], topic: "Python",
    description: "Using list comprehension, write a function <code>transform(nums)</code> that returns a new list where each even number is doubled and each odd number is squared.",
    examples: [{ input: "transform([1,2,3,4,5])", output: "[1, 4, 9, 8, 25]", explanation: "Odd: 1^2=1, 3^2=9, 5^2=25. Even: 2*2=4, 4*2=8." }],
    constraints: ["Use list comprehension (one line)", "Do not use filter or map"],
    hints: ["[expression for item in iterable if condition]", "Use ternary in expression"],
    solution: { python: "def transform(nums):\n    return [n*2 if n%2==0 else n**2 for n in nums]" },
    acceptance: 85, submissions: 12400
  },
  {
    id: 35, title: "Python Decorators", difficulty: "Medium",
    language: ["Python"], tags: ["Python","Decorators","Functions"], topic: "Python",
    description: "Write a decorator <code>@timer</code> that measures and prints the execution time of any function it wraps. Also write a <code>@retry(n)</code> decorator factory that retries the decorated function up to n times on exception.",
    examples: [{ input: "@timer\ndef slow_function(): time.sleep(1)", output: "slow_function took 1.001s", explanation: "Decorator wraps the function and measures time." }],
    constraints: ["Use functools.wraps to preserve function metadata", "@retry should accept a parameter"],
    hints: ["A decorator is a function that takes a function and returns a function", "Use functools.wraps(func) on the wrapper"],
    solution: { python: "import time, functools\n\ndef timer(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start=time.perf_counter()\n        result=func(*args, **kwargs)\n        end=time.perf_counter()\n        print(f'{func.__name__} took {end-start:.3f}s')\n        return result\n    return wrapper\n\ndef retry(n):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            for attempt in range(n):\n                try:\n                    return func(*args, **kwargs)\n                except Exception as e:\n                    if attempt==n-1: raise\n            return wrapper\n        return decorator\n    return decorator" },
    acceptance: 62, submissions: 7100
  },
  {
    id: 36, title: "Python Generators", difficulty: "Medium",
    language: ["Python"], tags: ["Python","Generators","Iterators"], topic: "Python",
    description: "Write a generator function <code>fibonacci_gen()</code> that yields Fibonacci numbers indefinitely. Write another generator <code>take(n, gen)</code> that takes the first n values from any generator.",
    examples: [{ input: "list(take(8, fibonacci_gen()))", output: "[0, 1, 1, 2, 3, 5, 8, 13]", explanation: "First 8 Fibonacci numbers." }],
    constraints: ["fibonacci_gen must be infinite", "take must work with any generator"],
    hints: ["Use 'yield' to create a generator", "Use itertools.islice or a loop in take()"],
    solution: { python: "def fibonacci_gen():\n    a,b=0,1\n    while True:\n        yield a\n        a,b=b,a+b\n\ndef take(n, gen):\n    for _,val in zip(range(n),gen):\n        yield val\n\n# Usage\nprint(list(take(8,fibonacci_gen())))" },
    acceptance: 70, submissions: 6800
  },
  {
    id: 37, title: "Python OOP – Class Inheritance", difficulty: "Medium",
    language: ["Python"], tags: ["Python","OOP","Inheritance"], topic: "Python",
    description: "Create a class hierarchy: <code>Shape</code> (base) → <code>Circle</code> and <code>Rectangle</code>. Each shape should have an <code>area()</code> and <code>perimeter()</code> method. Shape should have a <code>describe()</code> method that uses these.",
    examples: [{ input: "c=Circle(5); print(c.area(), c.perimeter())", output: "78.54 31.42", explanation: "pi*r^2 and 2*pi*r for radius 5." }],
    constraints: ["Use super() in subclasses", "Shape.describe() must call area() and perimeter() polymorphically"],
    hints: ["Abstract base using ABC or just raise NotImplementedError", "super().__init__() in child classes"],
    solution: { python: "import math\n\nclass Shape:\n    def area(self): raise NotImplementedError\n    def perimeter(self): raise NotImplementedError\n    def describe(self):\n        return f'{type(self).__name__}: area={self.area():.2f}, perimeter={self.perimeter():.2f}'\n\nclass Circle(Shape):\n    def __init__(self,r): self.r=r\n    def area(self): return math.pi*self.r**2\n    def perimeter(self): return 2*math.pi*self.r\n\nclass Rectangle(Shape):\n    def __init__(self,w,h): self.w=w; self.h=h\n    def area(self): return self.w*self.h\n    def perimeter(self): return 2*(self.w+self.h)" },
    acceptance: 73, submissions: 9300
  },
  {
    id: 38, title: "Python Dictionary Operations", difficulty: "Easy",
    language: ["Python"], tags: ["Python","Dictionary","Data Structures"], topic: "Python",
    description: "Given a list of words, write a function <code>word_frequency(words)</code> that returns a dictionary mapping each word to its frequency. Then find the top 3 most frequent words.",
    examples: [{ input: "words = ['the','cat','sat','on','the','mat','the']", output: "{'the':3, 'cat':1, 'sat':1, 'on':1, 'mat':1} → top3: ['the','cat','sat']", explanation: "'the' appears 3 times." }],
    constraints: ["Case insensitive", "Return dict and top-3 list"],
    hints: ["Use collections.Counter", "sorted() with key=lambda"],
    solution: { python: "from collections import Counter\n\ndef word_frequency(words):\n    freq=Counter(w.lower() for w in words)\n    top3=sorted(freq,key=freq.get,reverse=True)[:3]\n    return freq, top3" },
    acceptance: 84, submissions: 13700
  },
  // ── SQL Problems ──
  {
    id: 39, title: "SQL Basic SELECT", difficulty: "Easy",
    language: ["SQL"], tags: ["SQL","SELECT","Filtering"], topic: "SQL",
    description: "Write a SQL query to find all employees in the <code>Employees</code> table who earn more than 50000 and work in the 'Engineering' department. Return their name, salary, and department, sorted by salary descending.",
    examples: [{ input: "Table: Employees(id, name, salary, department)", output: "SELECT name, salary, department FROM Employees WHERE salary>50000 AND department='Engineering' ORDER BY salary DESC", explanation: "Filter and sort query." }],
    constraints: ["Use WHERE with AND condition", "ORDER BY salary DESC"],
    hints: ["WHERE clause for filtering", "ORDER BY for sorting"],
    solution: { js: "SELECT name, salary, department\nFROM Employees\nWHERE salary > 50000\n  AND department = 'Engineering'\nORDER BY salary DESC;" },
    acceptance: 88, submissions: 18200
  },
  {
    id: 40, title: "SQL JOINs", difficulty: "Medium",
    language: ["SQL"], tags: ["SQL","JOIN","Relationships"], topic: "SQL",
    description: "Given tables <code>Orders</code> and <code>Customers</code>, write a query to find all orders with customer details. Include orders even if the customer was deleted (use appropriate JOIN type).",
    examples: [{ input: "Orders(id, customer_id, total), Customers(id, name, email)", output: "All orders with customer name and email, NULL for deleted customers.", explanation: "LEFT JOIN includes unmatched rows from Orders." }],
    constraints: ["Use LEFT JOIN", "Include order_id, total, customer name"],
    hints: ["LEFT JOIN includes all rows from the left table", "ON clause specifies the join condition"],
    solution: { js: "SELECT o.id as order_id, o.total,\n       c.name as customer_name, c.email\nFROM Orders o\nLEFT JOIN Customers c ON o.customer_id = c.id\nORDER BY o.id;" },
    acceptance: 78, submissions: 14600
  },
  {
    id: 41, title: "SQL GROUP BY and Aggregates", difficulty: "Medium",
    language: ["SQL"], tags: ["SQL","GROUP BY","Aggregation"], topic: "SQL",
    description: "Write a SQL query to find the total sales per product category, only including categories with more than 100 total sales. Order by total sales descending.",
    examples: [{ input: "Sales(id, product_id, amount, category)", output: "category, total_sales for categories with sum > 100", explanation: "GROUP BY with HAVING clause." }],
    constraints: ["Use GROUP BY and HAVING", "SUM() aggregate function"],
    hints: ["HAVING filters groups, WHERE filters rows", "GROUP BY category before aggregating"],
    solution: { js: "SELECT category, SUM(amount) as total_sales\nFROM Sales\nGROUP BY category\nHAVING SUM(amount) > 100\nORDER BY total_sales DESC;" },
    acceptance: 72, submissions: 11800
  },
  {
    id: 42, title: "SQL Window Functions", difficulty: "Hard",
    language: ["SQL"], tags: ["SQL","Window Functions","Advanced"], topic: "SQL",
    description: "Using window functions, write a query to rank employees within each department by salary, and find the top 2 highest-paid employees per department.",
    examples: [{ input: "Employees(id, name, salary, department_id)", output: "name, salary, department, rank within department", explanation: "ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC)." }],
    constraints: ["Use ROW_NUMBER() or RANK()", "PARTITION BY department"],
    hints: ["Window functions operate over a set of rows", "Wrap in CTE or subquery to filter rank <= 2"],
    solution: { js: "WITH ranked AS (\n  SELECT name, salary, department_id,\n         ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) as rn\n  FROM Employees\n)\nSELECT name, salary, department_id\nFROM ranked\nWHERE rn <= 2\nORDER BY department_id, rn;" },
    acceptance: 55, submissions: 8700
  },
  {
    id: 43, title: "SQL Subqueries", difficulty: "Medium",
    language: ["SQL"], tags: ["SQL","Subquery","Correlated"], topic: "SQL",
    description: "Write a SQL query to find all customers who have placed at least one order with a total greater than $500. Use a subquery (not a JOIN).",
    examples: [{ input: "Customers(id, name), Orders(id, customer_id, total)", output: "Names of customers with any order > 500", explanation: "Correlated subquery or IN with subquery." }],
    constraints: ["Must use subquery", "Return distinct customer names"],
    hints: ["WHERE id IN (SELECT customer_id FROM Orders WHERE total > 500)"],
    solution: { js: "SELECT DISTINCT name\nFROM Customers\nWHERE id IN (\n  SELECT customer_id\n  FROM Orders\n  WHERE total > 500\n)\nORDER BY name;" },
    acceptance: 73, submissions: 10200
  },
  // ── Java Problems ──
  {
    id: 44, title: "Java OOP – Interfaces", difficulty: "Medium",
    language: ["Java"], tags: ["Java","OOP","Interfaces"], topic: "Java",
    description: "Create a <code>Comparable</code>-like system: define an interface <code>Sortable</code> with a method <code>compareTo()</code>. Implement it in a <code>Student</code> class that compares students by GPA. Write a generic sort method that works with any Sortable.",
    examples: [{ input: "Student s1=new Student('Alice',3.9); Student s2=new Student('Bob',3.5); s1.compareTo(s2)", output: "1 (s1 > s2)", explanation: "Student implements Sortable by GPA." }],
    constraints: ["Interface with single compareTo method", "Generic sort using Sortable type"],
    hints: ["interface Sortable { int compareTo(Sortable other); }", "Return -1, 0, or 1"],
    solution: { java: "interface Sortable {\n    int compareTo(Sortable other);\n}\nclass Student implements Sortable {\n    String name; double gpa;\n    Student(String n, double g){name=n;gpa=g;}\n    public int compareTo(Sortable o){\n        Student s=(Student)o;\n        return Double.compare(this.gpa,s.gpa);\n    }\n}" },
    acceptance: 65, submissions: 7400
  },
  {
    id: 45, title: "Java Streams", difficulty: "Medium",
    language: ["Java"], tags: ["Java","Streams","Functional"], topic: "Java",
    description: "Given a list of <code>Employee</code> objects, use Java Streams to: (1) filter employees older than 30, (2) group by department, (3) find the average salary per department.",
    examples: [{ input: "List<Employee> employees", output: "Map<String, Double> dept -> avgSalary", explanation: "Stream pipeline with filter, collect, and groupingBy." }],
    constraints: ["Use Stream API only (no loops)", "Use Collectors.groupingBy and Collectors.averagingDouble"],
    hints: ["stream().filter().collect(Collectors.groupingBy(...))"],
    solution: { java: "Map<String,Double> avgByDept = employees.stream()\n    .filter(e -> e.age > 30)\n    .collect(Collectors.groupingBy(\n        e -> e.department,\n        Collectors.averagingDouble(e -> e.salary)\n    ));" },
    acceptance: 60, submissions: 6100
  },
  // ── React Problems ──
  {
    id: 46, title: "React useState Hook", difficulty: "Easy",
    language: ["React"], tags: ["React","Hooks","State"], topic: "React",
    description: "Build a counter component using the <code>useState</code> hook. It should display the current count and have three buttons: Increment, Decrement, and Reset. The count cannot go below 0.",
    examples: [{ input: "<Counter initialValue={0} />", output: "Renders counter with +, -, reset buttons", explanation: "State updates trigger re-render." }],
    constraints: ["Use functional component with useState", "Count must not go below 0"],
    hints: ["useState returns [state, setter]", "Pass a function to setState for safe updates"],
    solution: { js: "function Counter({ initialValue = 0 }) {\n  const [count, setCount] = React.useState(initialValue);\n  return (\n    <div>\n      <h2>Count: {count}</h2>\n      <button onClick={() => setCount(c => c + 1)}>+</button>\n      <button onClick={() => setCount(c => Math.max(0, c - 1))}>-</button>\n      <button onClick={() => setCount(initialValue)}>Reset</button>\n    </div>\n  );\n}" },
    acceptance: 90, submissions: 22400
  },
  {
    id: 47, title: "React useEffect Hook", difficulty: "Medium",
    language: ["React"], tags: ["React","Hooks","Side Effects"], topic: "React",
    description: "Create a component <code>UserCard</code> that fetches user data from an API when the component mounts and when the <code>userId</code> prop changes. Display a loading state while fetching and handle errors.",
    examples: [{ input: "<UserCard userId={1} />", output: "Shows loading, then user data", explanation: "useEffect with dependency array." }],
    constraints: ["Use useEffect with dependency array [userId]", "Show loading/error states"],
    hints: ["Return cleanup function from useEffect", "Check if component is still mounted before setState"],
    solution: { js: "function UserCard({ userId }) {\n  const [user, setUser] = React.useState(null);\n  const [loading, setLoading] = React.useState(true);\n  const [error, setError] = React.useState(null);\n\n  React.useEffect(() => {\n    let cancelled = false;\n    setLoading(true);\n    fetch('/api/users/' + userId)\n      .then(r => r.json())\n      .then(data => { if(!cancelled) { setUser(data); setLoading(false); } })\n      .catch(err => { if(!cancelled) { setError(err.message); setLoading(false); } });\n    return () => { cancelled = true; };\n  }, [userId]);\n\n  if(loading) return <div>Loading...</div>;\n  if(error) return <div>Error: {error}</div>;\n  return <div>{user.name}</div>;\n}" },
    acceptance: 72, submissions: 14100
  },
  {
    id: 48, title: "React Custom Hook", difficulty: "Hard",
    language: ["React"], tags: ["React","Custom Hooks","Reusability"], topic: "React",
    description: "Build a custom hook <code>useLocalStorage(key, initialValue)</code> that persists state to localStorage. It should behave exactly like useState but sync with localStorage. Handle JSON serialization and SSR compatibility.",
    examples: [{ input: "const [name, setName] = useLocalStorage('name', 'Alice');", output: "State persisted to localStorage under key 'name'", explanation: "Custom hook wraps useState with localStorage sync." }],
    constraints: ["Works like useState API", "Handles SSR (typeof window check)"],
    hints: ["Lazy initializer for useState", "Effect to sync on state changes"],
    solution: { js: "function useLocalStorage(key, initialValue) {\n  const [state, setState] = React.useState(() => {\n    try {\n      const item = window.localStorage.getItem(key);\n      return item ? JSON.parse(item) : initialValue;\n    } catch { return initialValue; }\n  });\n\n  const setValue = value => {\n    try {\n      const v = value instanceof Function ? value(state) : value;\n      setState(v);\n      window.localStorage.setItem(key, JSON.stringify(v));\n    } catch(e) { console.error(e); }\n  };\n  return [state, setValue];\n}" },
    acceptance: 65, submissions: 8900
  },
  // ── HTML/CSS Problems ──
  {
    id: 49, title: "Flexbox Layout", difficulty: "Easy",
    language: ["HTML","CSS"], tags: ["CSS","Flexbox","Layout"], topic: "HTML/CSS",
    description: "Create a responsive navigation bar using CSS Flexbox. The navbar should have a logo on the left, navigation links centered, and action buttons on the right. It should collapse to a hamburger menu on mobile screens (< 768px).",
    examples: [{ input: "Navbar with logo, links, buttons", output: "Horizontal layout on desktop, collapsed on mobile", explanation: "Flexbox distributes space between items." }],
    constraints: ["No CSS frameworks", "Mobile breakpoint at 768px", "Pure CSS transitions"],
    hints: ["display:flex; justify-content:space-between; align-items:center", "Use @media query for mobile"],
    solution: { js: ".navbar{display:flex;justify-content:space-between;align-items:center;padding:.5rem 1rem;}\n.nav-links{display:flex;gap:1rem;list-style:none;}\n.hamburger{display:none;}\n@media(max-width:768px){\n  .nav-links{display:none;}\n  .nav-links.open{display:flex;flex-direction:column;position:absolute;top:60px;left:0;right:0;background:#fff;}\n  .hamburger{display:block;}\n}" },
    acceptance: 80, submissions: 17500
  },
  {
    id: 50, title: "CSS Grid Card Layout", difficulty: "Easy",
    language: ["HTML","CSS"], tags: ["CSS","Grid","Responsive"], topic: "HTML/CSS",
    description: "Create a responsive card grid using CSS Grid. The grid should show 4 columns on desktop, 2 on tablet, and 1 on mobile. Each card should have an image, title, description, and a button. Cards should have a hover effect.",
    examples: [{ input: "Grid of cards with responsive columns", output: "4-col desktop, 2-col tablet, 1-col mobile", explanation: "CSS Grid with auto-fit and minmax." }],
    constraints: ["Use CSS Grid (not Flexbox)", "Use auto-fit with minmax", "Card hover: lift and shadow"],
    hints: ["grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))", "transition: transform .2s"],
    solution: { js: ".grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.5rem;padding:1rem;}\n.card{border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.1);transition:transform .2s,box-shadow .2s;}\n.card:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(0,0,0,.15);}\n.card-img{width:100%;height:180px;object-fit:cover;}\n.card-body{padding:1rem;}" },
    acceptance: 85, submissions: 20100
  },
  {
    id: 51, title: "CSS Animation", difficulty: "Medium",
    language: ["HTML","CSS"], tags: ["CSS","Animation","Keyframes"], topic: "HTML/CSS",
    description: "Create a loading spinner animation using pure CSS. The spinner should be a circular ring that rotates continuously. Add a pulsing effect to the center dot. Use CSS @keyframes and animation properties.",
    examples: [{ input: "<div class='spinner'></div>", output: "Rotating circular spinner with pulsing center", explanation: "@keyframes rotate { to { transform: rotate(360deg) } }"." }],
    constraints: ["No JavaScript", "Use @keyframes for all animations", "Cross-browser compatible"],
    hints: ["border-top-color for partial ring", "animation: spin 1s linear infinite"],
    solution: { js: ".spinner{width:48px;height:48px;position:relative;}\n.spinner::before{content:'';position:absolute;inset:0;border:4px solid #eee;border-top-color:#6366f1;border-radius:50%;animation:spin .8s linear infinite;}\n.spinner::after{content:'';position:absolute;inset:16px;background:#6366f1;border-radius:50%;animation:pulse 1s ease infinite;}\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.8);opacity:.5}}" },
    acceptance: 76, submissions: 11300
  },
  // ── More DSA Problems ──
  {
    id: 52, title: "Level Order Traversal", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Tree","BFS","Queue"], topic: "DSA",
    description: "Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).",
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]", explanation: "BFS traversal level by level." }],
    constraints: ["The number of nodes is in [0, 2000]"],
    hints: ["Use a queue", "Process all nodes at current level before moving to next"],
    solution: { js: "function levelOrder(root){\n  if(!root) return [];\n  const res=[],q=[root];\n  while(q.length){\n    const level=[];\n    for(let i=q.length;i>0;i--){\n      const node=q.shift();\n      level.push(node.val);\n      if(node.left) q.push(node.left);\n      if(node.right) q.push(node.right);\n    }\n    res.push(level);\n  }\n  return res;\n}", python: "def levelOrder(root):\n    if not root: return []\n    res,q=[],[root]\n    while q:\n        level=[]\n        for _ in range(len(q)):\n            node=q.pop(0)\n            level.append(node.val)\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        res.append(level)\n    return res", java: "public List<List<Integer>> levelOrder(TreeNode root){\n    List<List<Integer>> res=new ArrayList<>();\n    if(root==null) return res;\n    Queue<TreeNode> q=new LinkedList<>();\n    q.offer(root);\n    while(!q.isEmpty()){\n        List<Integer> level=new ArrayList<>();\n        for(int i=q.size();i>0;i--){TreeNode n=q.poll();level.add(n.val);if(n.left!=null)q.offer(n.left);if(n.right!=null)q.offer(n.right);}\n        res.add(level);\n    }\n    return res;\n}", cpp: "vector<vector<int>> levelOrder(TreeNode* root){\n    if(!root) return {};\n    vector<vector<int>> res;\n    queue<TreeNode*> q;\n    q.push(root);\n    while(!q.empty()){\n        vector<int> level;\n        for(int i=q.size();i>0;i--){auto n=q.front();q.pop();level.push_back(n->val);if(n->left)q.push(n->left);if(n->right)q.push(n->right);}\n        res.push_back(level);\n    }\n    return res;\n}" },
    acceptance: 65, submissions: 16400
  },
  {
    id: 53, title: "Symmetric Tree", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Tree","BFS","DFS","Recursion"], topic: "DSA",
    description: "Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).",
    examples: [{ input: "root = [1,2,2,3,4,4,3]", output: "true", explanation: "The tree is symmetric." }],
    constraints: ["The number of nodes is in [1, 1000]"],
    hints: ["Compare left and right subtrees recursively", "isMirror(left, right): check val, then cross-compare children"],
    solution: { js: "function isSymmetric(root){\n  function mirror(a,b){\n    if(!a&&!b) return true;\n    if(!a||!b) return false;\n    return a.val===b.val&&mirror(a.left,b.right)&&mirror(a.right,b.left);\n  }\n  return mirror(root.left,root.right);\n}", python: "def isSymmetric(root):\n    def mirror(a,b):\n        if not a and not b: return True\n        if not a or not b: return False\n        return a.val==b.val and mirror(a.left,b.right) and mirror(a.right,b.left)\n    return mirror(root.left,root.right)", java: "public boolean isSymmetric(TreeNode root){\n    return mirror(root.left,root.right);\n}\nboolean mirror(TreeNode a,TreeNode b){\n    if(a==null&&b==null) return true;\n    if(a==null||b==null) return false;\n    return a.val==b.val&&mirror(a.left,b.right)&&mirror(a.right,b.left);\n}", cpp: "bool mirror(TreeNode* a,TreeNode* b){if(!a&&!b)return true;if(!a||!b)return false;return a->val==b->val&&mirror(a->left,b->right)&&mirror(a->right,b->left);}\nbool isSymmetric(TreeNode* root){return mirror(root->left,root->right);}" },
    acceptance: 71, submissions: 23100
  },
  {
    id: 54, title: "Single Number", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Bit Manipulation"], topic: "DSA",
    description: "Given a non-empty array of integers <code>nums</code>, every element appears twice except for one. Find that single one. You must implement a solution with linear runtime complexity and use only constant extra space.",
    examples: [{ input: "nums = [4,1,2,1,2]", output: "4", explanation: "4 appears only once." }],
    constraints: ["1 <= nums.length <= 3*10^4", "Each element appears twice except for one"],
    hints: ["XOR of two equal numbers is 0", "XOR all elements: duplicates cancel out"],
    solution: { js: "function singleNumber(nums){\n  return nums.reduce((acc,n)=>acc^n,0);\n}", python: "def singleNumber(nums):\n    return functools.reduce(lambda a,b:a^b,nums)", java: "public int singleNumber(int[] nums){\n    int x=0;for(int n:nums)x^=n;return x;\n}", cpp: "int singleNumber(vector<int>& nums){\n    int x=0;for(int n:nums)x^=n;return x;\n}" },
    acceptance: 91, submissions: 38700
  },
  {
    id: 55, title: "Spiral Matrix", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Matrix","Simulation"], topic: "DSA",
    description: "Given an <code>m x n</code> matrix, return all elements of the matrix in spiral order.",
    examples: [{ input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[1,2,3,6,9,8,7,4,5]", explanation: "Traverse right, down, left, up, repeat." }],
    constraints: ["m == matrix.length", "n == matrix[i].length", "1 <= m,n <= 10"],
    hints: ["Maintain top, bottom, left, right boundaries", "Shrink boundaries after each direction pass"],
    solution: { js: "function spiralOrder(matrix){\n  const res=[];\n  let top=0,bottom=matrix.length-1,left=0,right=matrix[0].length-1;\n  while(top<=bottom&&left<=right){\n    for(let i=left;i<=right;i++) res.push(matrix[top][i]); top++;\n    for(let i=top;i<=bottom;i++) res.push(matrix[i][right]); right--;\n    if(top<=bottom){for(let i=right;i>=left;i--) res.push(matrix[bottom][i]); bottom--;}\n    if(left<=right){for(let i=bottom;i>=top;i--) res.push(matrix[i][left]); left++;}\n  }\n  return res;\n}", python: "def spiralOrder(matrix):\n    res=[]\n    top,bottom,left,right=0,len(matrix)-1,0,len(matrix[0])-1\n    while top<=bottom and left<=right:\n        for i in range(left,right+1): res.append(matrix[top][i])\n        top+=1\n        for i in range(top,bottom+1): res.append(matrix[i][right])\n        right-=1\n        if top<=bottom:\n            for i in range(right,left-1,-1): res.append(matrix[bottom][i])\n            bottom-=1\n        if left<=right:\n            for i in range(bottom,top-1,-1): res.append(matrix[i][left])\n            left+=1\n    return res", java: "public List<Integer> spiralOrder(int[][] matrix){\n    List<Integer> res=new ArrayList<>();\n    int t=0,b=matrix.length-1,l=0,r=matrix[0].length-1;\n    while(t<=b&&l<=r){\n        for(int i=l;i<=r;i++) res.add(matrix[t][i]); t++;\n        for(int i=t;i<=b;i++) res.add(matrix[i][r]); r--;\n        if(t<=b){for(int i=r;i>=l;i--) res.add(matrix[b][i]); b--;}\n        if(l<=r){for(int i=b;i>=t;i--) res.add(matrix[i][l]); l++;}\n    }\n    return res;\n}", cpp: "vector<int> spiralOrder(vector<vector<int>>& m){\n    vector<int> res;\n    int t=0,b=m.size()-1,l=0,r=m[0].size()-1;\n    while(t<=b&&l<=r){\n        for(int i=l;i<=r;i++) res.push_back(m[t][i]); t++;\n        for(int i=t;i<=b;i++) res.push_back(m[i][r]); r--;\n        if(t<=b){for(int i=r;i>=l;i--) res.push_back(m[b][i]); b--;}\n        if(l<=r){for(int i=b;i>=t;i--) res.push_back(m[i][l]); l++;}\n    }\n    return res;\n}" },
    acceptance: 51, submissions: 14800
  },
  {
    id: 56, title: "Edit Distance", difficulty: "Hard",
    language: ["JavaScript","Python","Java","C++"], tags: ["String","Dynamic Programming"], topic: "DSA",
    description: "Given two strings <code>word1</code> and <code>word2</code>, return the minimum number of operations (insert, delete, replace) required to convert word1 to word2.",
    examples: [{ input: 'word1 = "horse", word2 = "ros"', output: "3", explanation: "horse->rorse->rose->ros" }],
    constraints: ["0 <= word1.length, word2.length <= 500"],
    hints: ["Classic DP: dp[i][j] = edit distance for word1[0..i-1] and word2[0..j-1]"],
    solution: { js: "function minDistance(w1,w2){\n  const m=w1.length,n=w2.length;\n  const dp=Array.from({length:m+1},(_,i)=>new Array(n+1).fill(0).map((_,j)=>i||j));\n  for(let i=1;i<=m;i++)\n    for(let j=1;j<=n;j++)\n      if(w1[i-1]===w2[j-1]) dp[i][j]=dp[i-1][j-1];\n      else dp[i][j]=1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);\n  return dp[m][n];\n}", python: "def minDistance(w1,w2):\n    m,n=len(w1),len(w2)\n    dp=[[i+j if i==0 or j==0 else 0 for j in range(n+1)] for i in range(m+1)]\n    for i in range(1,m+1):\n        for j in range(1,n+1):\n            if w1[i-1]==w2[j-1]: dp[i][j]=dp[i-1][j-1]\n            else: dp[i][j]=1+min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1])\n    return dp[m][n]", java: "public int minDistance(String w1,String w2){\n    int m=w1.length(),n=w2.length();\n    int[][] dp=new int[m+1][n+1];\n    for(int i=0;i<=m;i++) dp[i][0]=i;\n    for(int j=0;j<=n;j++) dp[0][j]=j;\n    for(int i=1;i<=m;i++)\n        for(int j=1;j<=n;j++)\n            if(w1.charAt(i-1)==w2.charAt(j-1)) dp[i][j]=dp[i-1][j-1];\n            else dp[i][j]=1+Math.min(dp[i-1][j-1],Math.min(dp[i-1][j],dp[i][j-1]));\n    return dp[m][n];\n}", cpp: "int minDistance(string w1,string w2){\n    int m=w1.size(),n=w2.size();\n    vector<vector<int>> dp(m+1,vector<int>(n+1));\n    for(int i=0;i<=m;i++) dp[i][0]=i;\n    for(int j=0;j<=n;j++) dp[0][j]=j;\n    for(int i=1;i<=m;i++)\n        for(int j=1;j<=n;j++)\n            if(w1[i-1]==w2[j-1]) dp[i][j]=dp[i-1][j-1];\n            else dp[i][j]=1+min({dp[i-1][j-1],dp[i-1][j],dp[i][j-1]});\n    return dp[m][n];\n}" },
    acceptance: 45, submissions: 13200
  },
  {
    id: 57, title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Binary Search"], topic: "DSA",
    description: "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the sorted rotated array <code>nums</code> of unique elements, return the minimum element of this array. You must write an algorithm that runs in O(log n) time.",
    examples: [{ input: "nums = [3,4,5,1,2]", output: "1", explanation: "The original array was [1,2,3,4,5] rotated 3 times." }],
    constraints: ["n == nums.length", "1 <= n <= 5000", "All values are unique"],
    hints: ["Binary search on the rotation", "If nums[mid] > nums[right], minimum is in right half"],
    solution: { js: "function findMin(nums){\n  let l=0,r=nums.length-1;\n  while(l<r){\n    const mid=Math.floor((l+r)/2);\n    if(nums[mid]>nums[r]) l=mid+1;\n    else r=mid;\n  }\n  return nums[l];\n}", python: "def findMin(nums):\n    l,r=0,len(nums)-1\n    while l<r:\n        mid=(l+r)//2\n        if nums[mid]>nums[r]: l=mid+1\n        else: r=mid\n    return nums[l]", java: "public int findMin(int[] nums){\n    int l=0,r=nums.length-1;\n    while(l<r){int mid=l+(r-l)/2;if(nums[mid]>nums[r])l=mid+1;else r=mid;}\n    return nums[l];\n}", cpp: "int findMin(vector<int>& nums){\n    int l=0,r=nums.size()-1;\n    while(l<r){int mid=l+(r-l)/2;if(nums[mid]>nums[r])l=mid+1;else r=mid;}\n    return nums[l];\n}" },
    acceptance: 59, submissions: 17900
  },
  {
    id: 58, title: "Container With Most Water", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Two Pointers","Greedy"], topic: "DSA",
    description: "You are given an integer array <code>height</code> of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container that contains the most water.",
    examples: [{ input: "height = [1,8,6,2,5,4,8,3,7]", output: "49", explanation: "Lines at index 1 (h=8) and 8 (h=7) form max area." }],
    constraints: ["n == height.length", "2 <= n <= 10^5", "0 <= height[i] <= 10^4"],
    hints: ["Two pointers from both ends", "Move the pointer with smaller height inward"],
    solution: { js: "function maxArea(height){\n  let l=0,r=height.length-1,max=0;\n  while(l<r){\n    max=Math.max(max,Math.min(height[l],height[r])*(r-l));\n    if(height[l]<height[r]) l++;\n    else r--;\n  }\n  return max;\n}", python: "def maxArea(height):\n    l,r,mx=0,len(height)-1,0\n    while l<r:\n        mx=max(mx,min(height[l],height[r])*(r-l))\n        if height[l]<height[r]: l+=1\n        else: r-=1\n    return mx", java: "public int maxArea(int[] h){\n    int l=0,r=h.length-1,max=0;\n    while(l<r){max=Math.max(max,Math.min(h[l],h[r])*(r-l));if(h[l]<h[r])l++;else r--;}\n    return max;\n}", cpp: "int maxArea(vector<int>& h){\n    int l=0,r=h.size()-1,mx=0;\n    while(l<r){mx=max(mx,min(h[l],h[r])*(r-l));if(h[l]<h[r])l++;else r--;}\n    return mx;\n}" },
    acceptance: 56, submissions: 21300
  },
  {
    id: 59, title: "Remove Duplicates from Sorted Array", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Two Pointers"], topic: "DSA",
    description: "Given an integer array <code>nums</code> sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Return the number of unique elements k.",
    examples: [{ input: "nums = [0,0,1,1,1,2,2,3,3,4]", output: "5, nums = [0,1,2,3,4,...]" , explanation: "5 unique elements, modified in-place." }],
    constraints: ["1 <= nums.length <= 3*10^4", "nums is sorted"],
    hints: ["Two pointers: write pointer k and read pointer i"],
    solution: { js: "function removeDuplicates(nums){\n  let k=1;\n  for(let i=1;i<nums.length;i++)\n    if(nums[i]!==nums[i-1]) nums[k++]=nums[i];\n  return k;\n}", python: "def removeDuplicates(nums):\n    k=1\n    for i in range(1,len(nums)):\n        if nums[i]!=nums[i-1]:\n            nums[k]=nums[i]; k+=1\n    return k", java: "public int removeDuplicates(int[] nums){\n    int k=1;\n    for(int i=1;i<nums.length;i++) if(nums[i]!=nums[i-1]) nums[k++]=nums[i];\n    return k;\n}", cpp: "int removeDuplicates(vector<int>& nums){\n    int k=1;\n    for(int i=1;i<nums.size();i++) if(nums[i]!=nums[i-1]) nums[k++]=nums[i];\n    return k;\n}" },
    acceptance: 80, submissions: 36500
  },
  {
    id: 60, title: "Word Search", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Backtracking","DFS","Matrix"], topic: "DSA",
    description: "Given an <code>m x n</code> grid of characters <code>board</code> and a string <code>word</code>, return true if <code>word</code> exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.",
    examples: [{ input: 'board = [["A","B","C"],["S","F","C"],["A","D","E"]], word = "ABCCED"', output: "true", explanation: "Path exists: A->B->C->C->E->D." }],
    constraints: ["m == board.length", "n = board[i].length", "1 <= m, n <= 6", "word length <= 15"],
    hints: ["DFS with backtracking", "Mark cell as visited by temporarily changing its value"],
    solution: { js: "function exist(board,word){\n  const m=board.length,n=board[0].length;\n  function dfs(r,c,i){\n    if(i===word.length) return true;\n    if(r<0||c<0||r>=m||c>=n||board[r][c]!==word[i]) return false;\n    const tmp=board[r][c];\n    board[r][c]='#';\n    const res=dfs(r+1,c,i+1)||dfs(r-1,c,i+1)||dfs(r,c+1,i+1)||dfs(r,c-1,i+1);\n    board[r][c]=tmp;\n    return res;\n  }\n  for(let r=0;r<m;r++) for(let c=0;c<n;c++) if(dfs(r,c,0)) return true;\n  return false;\n}", python: "def exist(board,word):\n    m,n=len(board),len(board[0])\n    def dfs(r,c,i):\n        if i==len(word): return True\n        if r<0 or c<0 or r>=m or c>=n or board[r][c]!=word[i]: return False\n        tmp=board[r][c]; board[r][c]='#'\n        res=dfs(r+1,c,i+1) or dfs(r-1,c,i+1) or dfs(r,c+1,i+1) or dfs(r,c-1,i+1)\n        board[r][c]=tmp\n        return res\n    for r in range(m):\n        for c in range(n):\n            if dfs(r,c,0): return True\n    return False", java: "public boolean exist(char[][] board,String word){\n    for(int r=0;r<board.length;r++)\n        for(int c=0;c<board[0].length;c++)\n            if(dfs(board,word,r,c,0)) return true;\n    return false;\n}\nboolean dfs(char[][] b,String w,int r,int c,int i){\n    if(i==w.length()) return true;\n    if(r<0||c<0||r>=b.length||c>=b[0].length||b[r][c]!=w.charAt(i)) return false;\n    char tmp=b[r][c]; b[r][c]='#';\n    boolean res=dfs(b,w,r+1,c,i+1)||dfs(b,w,r-1,c,i+1)||dfs(b,w,r,c+1,i+1)||dfs(b,w,r,c-1,i+1);\n    b[r][c]=tmp; return res;\n}", cpp: "bool dfs(vector<vector<char>>& b,string& w,int r,int c,int i){\n    if(i==(int)w.size()) return true;\n    if(r<0||c<0||r>=(int)b.size()||c>=(int)b[0].size()||b[r][c]!=w[i]) return false;\n    char tmp=b[r][c]; b[r][c]='#';\n    bool res=dfs(b,w,r+1,c,i+1)||dfs(b,w,r-1,c,i+1)||dfs(b,w,r,c+1,i+1)||dfs(b,w,r,c-1,i+1);\n    b[r][c]=tmp; return res;\n}\nbool exist(vector<vector<char>>& b,string w){\n    for(int r=0;r<b.size();r++) for(int c=0;c<b[0].size();c++) if(dfs(b,w,r,c,0)) return true;\n    return false;\n}" },
    acceptance: 44, submissions: 15600
  },
  {
    id: 61, title: "Maximum Product Subarray", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Dynamic Programming"], topic: "DSA",
    description: "Given an integer array <code>nums</code>, find a subarray that has the largest product, and return the product.",
    examples: [{ input: "nums = [2,3,-2,4]", output: "6", explanation: "[2,3] has the largest product 6." }],
    constraints: ["1 <= nums.length <= 2*10^4", "-10 <= nums[i] <= 10"],
    hints: ["Track both max and min products (negatives flip sign)"],
    solution: { js: "function maxProduct(nums){\n  let max=nums[0],min=nums[0],res=nums[0];\n  for(let i=1;i<nums.length;i++){\n    if(nums[i]<0)[max,min]=[min,max];\n    max=Math.max(nums[i],max*nums[i]);\n    min=Math.min(nums[i],min*nums[i]);\n    res=Math.max(res,max);\n  }\n  return res;\n}", python: "def maxProduct(nums):\n    maxP=minP=res=nums[0]\n    for n in nums[1:]:\n        if n<0: maxP,minP=minP,maxP\n        maxP=max(n,maxP*n)\n        minP=min(n,minP*n)\n        res=max(res,maxP)\n    return res", java: "public int maxProduct(int[] nums){\n    int max=nums[0],min=nums[0],res=nums[0];\n    for(int i=1;i<nums.length;i++){\n        if(nums[i]<0){int t=max;max=min;min=t;}\n        max=Math.max(nums[i],max*nums[i]);\n        min=Math.min(nums[i],min*nums[i]);\n        res=Math.max(res,max);\n    }\n    return res;\n}", cpp: "int maxProduct(vector<int>& nums){\n    int mx=nums[0],mn=nums[0],res=nums[0];\n    for(int i=1;i<nums.size();i++){\n        if(nums[i]<0) swap(mx,mn);\n        mx=max(nums[i],mx*nums[i]);\n        mn=min(nums[i],mn*nums[i]);\n        res=max(res,mx);\n    }\n    return res;\n}" },
    acceptance: 48, submissions: 18200
  },
  {
    id: 62, title: "LRU Cache", difficulty: "Hard",
    language: ["JavaScript","Python","Java"], tags: ["Hash Table","Linked List","Design"], topic: "DSA",
    description: "Design a data structure that follows the Least Recently Used (LRU) cache constraints. Implement the <code>LRUCache</code> class with <code>get(key)</code> and <code>put(key, value)</code> methods, both running in O(1) average time complexity.",
    examples: [{ input: "LRUCache(2); put(1,1); put(2,2); get(1)->1; put(3,3); get(2)->-1", output: "Evicts LRU on overflow", explanation: "Capacity 2: when full, remove least recently used key." }],
    constraints: ["1 <= capacity <= 3000", "get and put must both be O(1)"],
    hints: ["HashMap + Doubly Linked List", "Move accessed node to head; tail is LRU"],
    solution: { js: "class LRUCache {\n  constructor(capacity) {\n    this.cap = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    else if (this.map.size >= this.cap) this.map.delete(this.map.keys().next().value);\n    this.map.set(key, value);\n  }\n}", python: "from collections import OrderedDict\nclass LRUCache:\n    def __init__(self,cap):\n        self.cap=cap\n        self.cache=OrderedDict()\n    def get(self,key):\n        if key not in self.cache: return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n    def put(self,key,val):\n        if key in self.cache: self.cache.move_to_end(key)\n        self.cache[key]=val\n        if len(self.cache)>self.cap: self.cache.popitem(last=False)", java: "class LRUCache extends LinkedHashMap<Integer,Integer> {\n    private int cap;\n    public LRUCache(int capacity){super(capacity,0.75f,true);this.cap=capacity;}\n    public int get(int key){return super.getOrDefault(key,-1);}\n    public void put(int key,int value){super.put(key,value);}\n    protected boolean removeEldestEntry(Map.Entry<Integer,Integer> e){return size()>cap;}\n}" },
    acceptance: 42, submissions: 12800
  },
  {
    id: 63, title: "Rotate Image", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Math","Matrix"], topic: "DSA",
    description: "You are given an <code>n x n</code> 2D matrix representing an image. Rotate the image by 90 degrees clockwise in-place.",
    examples: [{ input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", output: "[[7,4,1],[8,5,2],[9,6,3]]", explanation: "Rotated 90° clockwise." }],
    constraints: ["n == matrix.length == matrix[i].length", "1 <= n <= 20"],
    hints: ["First transpose, then reverse each row"],
    solution: { js: "function rotate(matrix){\n  const n=matrix.length;\n  for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) [matrix[i][j],matrix[j][i]]=[matrix[j][i],matrix[i][j]];\n  for(let row of matrix) row.reverse();\n}", python: "def rotate(matrix):\n    n=len(matrix)\n    for i in range(n):\n        for j in range(i+1,n):\n            matrix[i][j],matrix[j][i]=matrix[j][i],matrix[i][j]\n    for row in matrix: row.reverse()", java: "public void rotate(int[][] m){\n    int n=m.length;\n    for(int i=0;i<n;i++) for(int j=i+1;j<n;j++){int t=m[i][j];m[i][j]=m[j][i];m[j][i]=t;}\n    for(int[] row:m){int l=0,r=row.length-1;while(l<r){int t=row[l];row[l]=row[r];row[r]=t;l++;r--;}}\n}", cpp: "void rotate(vector<vector<int>>& m){\n    int n=m.size();\n    for(int i=0;i<n;i++) for(int j=i+1;j<n;j++) swap(m[i][j],m[j][i]);\n    for(auto& row:m) reverse(row.begin(),row.end());\n}" },
    acceptance: 70, submissions: 19400
  },
  {
    id: 64, title: "Decode Ways", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["String","Dynamic Programming"], topic: "DSA",
    description: "A message containing letters from A-Z can be encoded into numbers using 'A'->1, 'B'->2, ..., 'Z'->26. Given a string <code>s</code> containing only digits, return the number of ways to decode it.",
    examples: [{ input: 's = "226"', output: "3", explanation: '"226" could be decoded as "BZ" (2 26), "VF" (22 6), or "BBF" (2 2 6).' }],
    constraints: ["1 <= s.length <= 100", "s contains only digits"],
    hints: ["DP: dp[i] = ways to decode s[0..i-1]", "Check single digit and two-digit combinations"],
    solution: { js: "function numDecodings(s){\n  const n=s.length;\n  const dp=new Array(n+1).fill(0);\n  dp[0]=1;dp[1]=s[0]!=='0'?1:0;\n  for(let i=2;i<=n;i++){\n    if(s[i-1]!=='0') dp[i]+=dp[i-1];\n    const two=parseInt(s.slice(i-2,i));\n    if(two>=10&&two<=26) dp[i]+=dp[i-2];\n  }\n  return dp[n];\n}", python: "def numDecodings(s):\n    n=len(s)\n    dp=[0]*(n+1)\n    dp[0]=1; dp[1]=1 if s[0]!='0' else 0\n    for i in range(2,n+1):\n        if s[i-1]!='0': dp[i]+=dp[i-1]\n        two=int(s[i-2:i])\n        if 10<=two<=26: dp[i]+=dp[i-2]\n    return dp[n]", java: "public int numDecodings(String s){\n    int n=s.length();int[] dp=new int[n+1];\n    dp[0]=1;dp[1]=s.charAt(0)!='0'?1:0;\n    for(int i=2;i<=n;i++){\n        if(s.charAt(i-1)!='0') dp[i]+=dp[i-1];\n        int two=Integer.parseInt(s.substring(i-2,i));\n        if(two>=10&&two<=26) dp[i]+=dp[i-2];\n    }\n    return dp[n];\n}", cpp: "int numDecodings(string s){\n    int n=s.size();vector<int> dp(n+1,0);\n    dp[0]=1;dp[1]=s[0]!='0'?1:0;\n    for(int i=2;i<=n;i++){\n        if(s[i-1]!='0') dp[i]+=dp[i-1];\n        int two=stoi(s.substr(i-2,2));\n        if(two>=10&&two<=26) dp[i]+=dp[i-2];\n    }\n    return dp[n];\n}" },
    acceptance: 46, submissions: 15700
  },
  {
    id: 65, title: "Merge Two Sorted Lists", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Linked List","Recursion"], topic: "DSA",
    description: "You are given the heads of two sorted linked lists <code>list1</code> and <code>list2</code>. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
    examples: [{ input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]", explanation: "Merged sorted list." }],
    constraints: ["The number of nodes in both lists is in [0, 50]", "-100 <= Node.val <= 100", "Both lists are sorted"],
    hints: ["Use a dummy head node", "Compare current nodes and advance the smaller one"],
    solution: { js: "function mergeTwoLists(l1,l2){\n  const dummy={next:null};\n  let cur=dummy;\n  while(l1&&l2){\n    if(l1.val<=l2.val){cur.next=l1;l1=l1.next;}\n    else{cur.next=l2;l2=l2.next;}\n    cur=cur.next;\n  }\n  cur.next=l1||l2;\n  return dummy.next;\n}", python: "def mergeTwoLists(l1,l2):\n    dummy=ListNode(0); cur=dummy\n    while l1 and l2:\n        if l1.val<=l2.val: cur.next=l1; l1=l1.next\n        else: cur.next=l2; l2=l2.next\n        cur=cur.next\n    cur.next=l1 or l2\n    return dummy.next", java: "public ListNode mergeTwoLists(ListNode l1,ListNode l2){\n    ListNode dummy=new ListNode(0),cur=dummy;\n    while(l1!=null&&l2!=null){\n        if(l1.val<=l2.val){cur.next=l1;l1=l1.next;}\n        else{cur.next=l2;l2=l2.next;}\n        cur=cur.next;\n    }\n    cur.next=l1!=null?l1:l2;\n    return dummy.next;\n}", cpp: "ListNode* mergeTwoLists(ListNode* l1,ListNode* l2){\n    ListNode dummy(0),*cur=&dummy;\n    while(l1&&l2){\n        if(l1->val<=l2->val){cur->next=l1;l1=l1->next;}\n        else{cur->next=l2;l2=l2->next;}\n        cur=cur->next;\n    }\n    cur->next=l1?l1:l2;\n    return dummy.next;\n}" },
    acceptance: 73, submissions: 41200
  },
  {
    id: 66, title: "Anagram Check", difficulty: "Easy",
    language: ["JavaScript","Python","Java","C++"], tags: ["Hash Table","String","Sorting"], topic: "DSA",
    description: "Given two strings <code>s</code> and <code>t</code>, return true if <code>t</code> is an anagram of <code>s</code>, and false otherwise. An anagram is a word or phrase formed by rearranging all letters of another.",
    examples: [{ input: 's = "anagram", t = "nagaram"', output: "true", explanation: "Both strings have the same character frequencies." }],
    constraints: ["1 <= s.length, t.length <= 5*10^4", "s and t consist of lowercase English letters"],
    hints: ["Sort both strings and compare", "Or use a frequency map"],
    solution: { js: "function isAnagram(s,t){\n  if(s.length!==t.length) return false;\n  return s.split('').sort().join('')===t.split('').sort().join('');\n}", python: "def isAnagram(s,t):\n    return sorted(s)==sorted(t)", java: "public boolean isAnagram(String s,String t){\n    if(s.length()!=t.length()) return false;\n    char[] a=s.toCharArray(),b=t.toCharArray();\n    Arrays.sort(a);Arrays.sort(b);\n    return Arrays.equals(a,b);\n}", cpp: "bool isAnagram(string s,string t){\n    sort(s.begin(),s.end());sort(t.begin(),t.end());\n    return s==t;\n}" },
    acceptance: 80, submissions: 32100
  },
  {
    id: 67, title: "Find First and Last Position", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Binary Search"], topic: "DSA",
    description: "Given an array of integers <code>nums</code> sorted in non-decreasing order, find the starting and ending position of a given <code>target</code> value. If target is not found, return [-1, -1]. Must be O(log n).",
    examples: [{ input: "nums = [5,7,7,8,8,10], target = 8", output: "[3,4]", explanation: "8 appears at positions 3 and 4." }],
    constraints: ["0 <= nums.length <= 10^5", "Sorted in non-decreasing order"],
    hints: ["Two binary searches: find leftmost and rightmost"],
    solution: { js: "function searchRange(nums,target){\n  function findLeft(arr,t){let l=0,r=arr.length-1,res=-1;while(l<=r){const m=Math.floor((l+r)/2);if(arr[m]===t){res=m;r=m-1;}else if(arr[m]<t)l=m+1;else r=m-1;}return res;}\n  function findRight(arr,t){let l=0,r=arr.length-1,res=-1;while(l<=r){const m=Math.floor((l+r)/2);if(arr[m]===t){res=m;l=m+1;}else if(arr[m]<t)l=m+1;else r=m-1;}return res;}\n  return[findLeft(nums,target),findRight(nums,target)];\n}", python: "import bisect\ndef searchRange(nums,target):\n    l=bisect.bisect_left(nums,target)\n    r=bisect.bisect_right(nums,target)-1\n    if l<=r and nums[l]==target: return[l,r]\n    return[-1,-1]", java: "public int[] searchRange(int[] nums,int target){\n    return new int[]{findLeft(nums,target),findRight(nums,target)};\n}\nint findLeft(int[] n,int t){int l=0,r=n.length-1,res=-1;while(l<=r){int m=l+(r-l)/2;if(n[m]==t){res=m;r=m-1;}else if(n[m]<t)l=m+1;else r=m-1;}return res;}\nint findRight(int[] n,int t){int l=0,r=n.length-1,res=-1;while(l<=r){int m=l+(r-l)/2;if(n[m]==t){res=m;l=m+1;}else if(n[m]<t)l=m+1;else r=m-1;}return res;}", cpp: "int fl(vector<int>& n,int t){int l=0,r=n.size()-1,res=-1;while(l<=r){int m=l+(r-l)/2;if(n[m]==t){res=m;r=m-1;}else if(n[m]<t)l=m+1;else r=m-1;}return res;}\nint fr(vector<int>& n,int t){int l=0,r=n.size()-1,res=-1;while(l<=r){int m=l+(r-l)/2;if(n[m]==t){res=m;l=m+1;}else if(n[m]<t)l=m+1;else r=m-1;}return res;}\nvector<int> searchRange(vector<int>& nums,int target){return{fl(nums,target),fr(nums,target);};}" },
    acceptance: 50, submissions: 19800
  },
  {
    id: 68, title: "Palindrome Partitioning", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["String","Dynamic Programming","Backtracking"], topic: "DSA",
    description: "Given a string <code>s</code>, partition <code>s</code> such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of <code>s</code>.",
    examples: [{ input: 's = "aab"', output: '[["a","a","b"],["aa","b"]]', explanation: "Two valid palindrome partitions." }],
    constraints: ["1 <= s.length <= 16"],
    hints: ["Backtracking: try all substrings starting at current position", "Check if each substring is a palindrome before recursing"],
    solution: { js: "function partition(s){\n  const res=[];\n  function isPalin(s,l,r){while(l<r)if(s[l++]!==s[r--])return false;return true;}\n  function bt(start,curr){\n    if(start===s.length){res.push([...curr]);return;}\n    for(let end=start;end<s.length;end++){\n      if(isPalin(s,start,end)){curr.push(s.slice(start,end+1));bt(end+1,curr);curr.pop();}\n    }\n  }\n  bt(0,[]);return res;\n}", python: "def partition(s):\n    res=[]\n    def isPal(x): return x==x[::-1]\n    def bt(start,curr):\n        if start==len(s): res.append(curr[:]);return\n        for end in range(start,len(s)):\n            if isPal(s[start:end+1]):\n                curr.append(s[start:end+1])\n                bt(end+1,curr)\n                curr.pop()\n    bt(0,[]);return res", java: "public List<List<String>> partition(String s){\n    List<List<String>> res=new ArrayList<>();\n    bt(s,0,new ArrayList<>(),res);return res;\n}\nvoid bt(String s,int start,List<String> curr,List<List<String>> res){\n    if(start==s.length()){res.add(new ArrayList<>(curr));return;}\n    for(int end=start;end<s.length();end++)\n        if(isPal(s,start,end)){curr.add(s.substring(start,end+1));bt(s,end+1,curr,res);curr.remove(curr.size()-1);}\n}\nboolean isPal(String s,int l,int r){while(l<r)if(s.charAt(l++)!=s.charAt(r--))return false;return true;}", cpp: "bool isPal(string& s,int l,int r){while(l<r)if(s[l++]!=s[r--])return false;return true;}\nvoid bt(string& s,int start,vector<string>& curr,vector<vector<string>>& res){\n    if(start==(int)s.size()){res.push_back(curr);return;}\n    for(int end=start;end<(int)s.size();end++)\n        if(isPal(s,start,end)){curr.push_back(s.substr(start,end-start+1));bt(s,end+1,curr,res);curr.pop_back();}\n}\nvector<vector<string>> partition(string s){\n    vector<vector<string>> res;vector<string> curr;bt(s,0,curr,res);return res;\n}" },
    acceptance: 73, submissions: 11600
  },
  {
    id: 69, title: "TypeScript Generics", difficulty: "Medium",
    language: ["TypeScript"], tags: ["TypeScript","Generics","Type Safety"], topic: "TypeScript",
    description: "Write a generic function <code>first<T>(arr: T[]): T | undefined</code> that returns the first element of an array. Write a generic <code>Stack<T></code> class with push, pop, peek, and isEmpty methods.",
    examples: [{ input: "const s = new Stack<number>(); s.push(1); s.peek()", output: "1", explanation: "Generic Stack works for any type." }],
    constraints: ["Full TypeScript type safety required", "Stack must be fully typed"],
    hints: ["T is a type parameter", "Constraints: T extends SomeType"],
    solution: { js: "function first<T>(arr: T[]): T | undefined {\n  return arr[0];\n}\n\nclass Stack<T> {\n  private items: T[] = [];\n  push(item: T): void { this.items.push(item); }\n  pop(): T | undefined { return this.items.pop(); }\n  peek(): T | undefined { return this.items[this.items.length - 1]; }\n  isEmpty(): boolean { return this.items.length === 0; }\n  size(): number { return this.items.length; }\n}" },
    acceptance: 70, submissions: 7800
  },
  {
    id: 70, title: "Node.js Event Emitter", difficulty: "Medium",
    language: ["JavaScript","TypeScript"], tags: ["Node.js","Events","Backend"], topic: "Node.js",
    description: "Implement a simple EventEmitter class with <code>on(event, listener)</code>, <code>off(event, listener)</code>, and <code>emit(event, ...args)</code> methods. It should support multiple listeners per event.",
    examples: [{ input: "const ee = new EventEmitter(); ee.on('data', cb); ee.emit('data', {msg:'hi'})", output: "cb called with {msg:'hi'}", explanation: "Event listeners are called when event is emitted." }],
    constraints: ["Support multiple listeners", "off() removes specific listener"],
    hints: ["Store listeners in a Map<string, Set<Function>>"],
    solution: { js: "class EventEmitter {\n  constructor() { this.events = new Map(); }\n  on(event, listener) {\n    if (!this.events.has(event)) this.events.set(event, new Set());\n    this.events.get(event).add(listener);\n    return this;\n  }\n  off(event, listener) {\n    if (this.events.has(event)) this.events.get(event).delete(listener);\n    return this;\n  }\n  emit(event, ...args) {\n    if (this.events.has(event)) this.events.get(event).forEach(l => l(...args));\n    return this;\n  }\n}" },
    acceptance: 65, submissions: 6400
  },
  {
    id: 71, title: "Go Goroutines and Channels", difficulty: "Medium",
    language: ["Go"], tags: ["Go","Concurrency","Channels"], topic: "Go",
    description: "Write a Go program that uses goroutines to process a list of numbers concurrently and collects results through a channel. Compute the square of each number using a goroutine per number.",
    examples: [{ input: "squareAll([]int{1,2,3,4,5})", output: "[1,4,9,16,25] (order may vary)", explanation: "Each number squared by a separate goroutine." }],
    constraints: ["Use goroutines", "Use a buffered channel to collect results"],
    hints: ["make(chan int, len(nums)) for buffered channel", "go func() inside range loop"],
    solution: { js: "package main\n\nfunc squareAll(nums []int) []int {\n    ch := make(chan int, len(nums))\n    for _, n := range nums {\n        n := n // capture loop var\n        go func() { ch <- n * n }()\n    }\n    results := make([]int, len(nums))\n    for i := range results { results[i] = <-ch }\n    return results\n}" },
    acceptance: 58, submissions: 5100
  },
  {
    id: 72, title: "Rust Ownership", difficulty: "Hard",
    language: ["Rust"], tags: ["Rust","Ownership","Borrowing"], topic: "Rust",
    description: "Demonstrate Rust's ownership system by writing a function that takes a String by value, processes it, and returns the modified String. Then write another version using borrowing (&str) that doesn't take ownership.",
    examples: [{ input: "let s = String::from(\"hello\"); let s2 = process(s);", output: "s2 = \"HELLO\"", explanation: "Ownership transferred into function and returned." }],
    constraints: ["Show both owned and borrowed versions", "Demonstrate borrow checker concepts"],
    hints: ["fn f(s: String) -> String takes ownership", "fn f(s: &str) -> String borrows"],
    solution: { js: "// Owned version - takes and returns ownership\nfn process_owned(s: String) -> String {\n    s.to_uppercase()\n}\n\n// Borrowed version - doesn't take ownership\nfn process_borrowed(s: &str) -> String {\n    s.to_uppercase()\n}\n\nfn main() {\n    let s1 = String::from(\"hello\");\n    let s2 = process_owned(s1); // s1 moved, unusable\n    let s3 = String::from(\"world\");\n    let s4 = process_borrowed(&s3); // s3 still usable\n    println!(\"{} {}\", s2, s3); // OK: s3 still owned here\n}" },
    acceptance: 45, submissions: 3800
  },
  {
    id: 73, title: "PHP MVC Controller", difficulty: "Medium",
    language: ["PHP"], tags: ["PHP","MVC","OOP"], topic: "PHP",
    description: "Create a simple MVC controller in PHP. Implement a <code>UserController</code> class with methods <code>index()</code>, <code>show($id)</code>, and <code>store($data)</code>. Use a <code>UserModel</code> class for data operations.",
    examples: [{ input: "$ctrl = new UserController(); $ctrl->show(1);", output: "User data for id 1", explanation: "Controller delegates to Model." }],
    constraints: ["Separate controller and model concerns", "Use PHP namespaces"],
    hints: ["Controller calls Model methods", "Model handles data"],
    solution: { js: "<?php\nclass UserModel {\n    private array $users = [];\n    public function findById(int $id): ?array {\n        return $this->users[$id] ?? null;\n    }\n    public function create(array $data): array {\n        $id = count($this->users) + 1;\n        $this->users[$id] = array_merge(['id' => $id], $data);\n        return $this->users[$id];\n    }\n}\nclass UserController {\n    public function __construct(private UserModel $model) {}\n    public function index(): array { return $this->model->all(); }\n    public function show(int $id): ?array { return $this->model->findById($id); }\n    public function store(array $data): array { return $this->model->create($data); }\n}" },
    acceptance: 65, submissions: 5700
  },
  {
    id: 74, title: "Swift Protocol-Oriented Programming", difficulty: "Medium",
    language: ["Swift"], tags: ["Swift","Protocols","OOP"], topic: "Swift",
    description: "Define a Swift protocol <code>Drawable</code> with a <code>draw()</code> method. Create structs <code>Circle</code> and <code>Square</code> that conform to it. Write a function that draws any Drawable.",
    examples: [{ input: "let shapes: [Drawable] = [Circle(r:5), Square(s:3)]; shapes.forEach { $0.draw() }", output: "Drawing circle r=5\nDrawing square s=3", explanation: "Protocol polymorphism in Swift." }],
    constraints: ["Use struct not class", "Protocol extension for default implementation"],
    hints: ["protocol Drawable { func draw() }", "Extend protocol to add default draw() behavior"],
    solution: { js: "protocol Drawable {\n    func draw()\n    var color: String { get }\n}\nextension Drawable {\n    func draw() { print(\"Drawing \\(color) shape\") }\n}\nstruct Circle: Drawable {\n    let radius: Double\n    var color = \"red\"\n    func draw() { print(\"Circle r=\\(radius)\") }\n}\nstruct Square: Drawable {\n    let side: Double\n    var color = \"blue\"\n}\nfunc drawAll(_ shapes: [Drawable]) {\n    shapes.forEach { $0.draw() }\n}" },
    acceptance: 62, submissions: 4200
  },
  {
    id: 75, title: "Minimum Window Substring", difficulty: "Hard",
    language: ["JavaScript","Python","Java","C++"], tags: ["Hash Table","String","Sliding Window"], topic: "DSA",
    description: "Given two strings <code>s</code> and <code>t</code> of lengths m and n respectively, return the minimum window substring of <code>s</code> such that every character in <code>t</code> (including duplicates) is included in the window. If there is no such substring, return the empty string.",
    examples: [{ input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: "Minimum window containing A, B, C." }],
    constraints: ["m == s.length", "n == t.length", "1 <= m, n <= 10^5"],
    hints: ["Sliding window with frequency maps", "Expand right pointer, shrink left when window is valid"],
    solution: { js: "function minWindow(s,t){\n  const need=new Map();\n  for(const c of t) need.set(c,(need.get(c)||0)+1);\n  let have=0,req=need.size,l=0,res='',resLen=Infinity;\n  const window=new Map();\n  for(let r=0;r<s.length;r++){\n    const c=s[r];\n    window.set(c,(window.get(c)||0)+1);\n    if(need.has(c)&&window.get(c)===need.get(c)) have++;\n    while(have===req){\n      if(r-l+1<resLen){resLen=r-l+1;res=s.slice(l,r+1);}\n      window.set(s[l],window.get(s[l])-1);\n      if(need.has(s[l])&&window.get(s[l])<need.get(s[l])) have--;\n      l++;\n    }\n  }\n  return res;\n}", python: "from collections import Counter\ndef minWindow(s,t):\n    need=Counter(t);window={}\n    have=req=len(need);l=0;res='';resLen=float('inf')\n    for r,c in enumerate(s):\n        window[c]=window.get(c,0)+1\n        if c in need and window[c]==need[c]: have-=1\n        while have==0:\n            if r-l+1<resLen: resLen=r-l+1;res=s[l:r+1]\n            window[s[l]]-=1\n            if s[l] in need and window[s[l]]<need[s[l]]: have+=1\n            l+=1\n    return res", java: "public String minWindow(String s,String t){\n    Map<Character,Integer> need=new HashMap<>();\n    for(char c:t.toCharArray()) need.merge(c,1,Integer::sum);\n    int have=0,req=need.size(),l=0,resL=0,resR=Integer.MAX_VALUE;\n    Map<Character,Integer> win=new HashMap<>();\n    for(int r=0;r<s.length();r++){\n        char c=s.charAt(r);win.merge(c,1,Integer::sum);\n        if(need.containsKey(c)&&win.get(c).equals(need.get(c)))have++;\n        while(have==req){if(r-l<resR-resL){resL=l;resR=r;}\n            char lc=s.charAt(l);win.merge(lc,-1,Integer::sum);\n            if(need.containsKey(lc)&&win.get(lc)<need.get(lc))have--;\n            l++;\n        }\n    }\n    return resR==Integer.MAX_VALUE?\"\":s.substring(resL,resR+1);\n}", cpp: "string minWindow(string s,string t){\n    unordered_map<char,int> need,win;\n    for(char c:t) need[c]++;\n    int have=0,req=need.size(),l=0,resL=0,resLen=INT_MAX;\n    for(int r=0;r<s.size();r++){\n        win[s[r]]++;\n        if(need.count(s[r])&&win[s[r]]==need[s[r]]) have++;\n        while(have==(int)req){\n            if(r-l+1<resLen){resLen=r-l+1;resL=l;}\n            if(need.count(s[l])&&win[s[l]]==need[s[l]])have--;\n            win[s[l]]--;l++;\n        }\n    }\n    return resLen==INT_MAX?\"\":s.substr(resL,resLen);\n}" },
    acceptance: 42, submissions: 14300
  },
  {
    id: 76, title: "Kotlin Data Classes", difficulty: "Easy",
    language: ["Kotlin"], tags: ["Kotlin","Data Classes","OOP"], topic: "Kotlin",
    description: "Create a Kotlin data class <code>Person</code> with name, age, and email. Use Kotlin's built-in data class features: destructuring, copy, toString, equals, hashCode. Write an extension function <code>greet()</code>.",
    examples: [{ input: "val p = Person('Alice', 30, 'a@a.com'); val older = p.copy(age=31)", output: "Person(name=Alice, age=30, ...)", explanation: "Data class auto-generates methods." }],
    constraints: ["Use data class keyword", "Demonstrate copy() and destructuring"],
    hints: ["data class auto-generates equals, hashCode, toString, copy"],
    solution: { js: "data class Person(\n    val name: String,\n    val age: Int,\n    val email: String\n)\n\nfun Person.greet(): String = \"Hello, I'm $name, $age years old!\"\n\nfun main() {\n    val alice = Person(\"Alice\", 30, \"alice@example.com\")\n    val older = alice.copy(age = 31)\n    val (name, age, _) = alice // destructuring\n    println(alice.greet())\n    println(older)\n}" },
    acceptance: 82, submissions: 9200
  },
  {
    id: 77, title: "C# LINQ Queries", difficulty: "Medium",
    language: ["C#"], tags: ["C#","LINQ","Functional"], topic: "C#",
    description: "Given a list of <code>Product</code> objects, use LINQ to: (1) filter products with price > 100, (2) group by category, (3) return the category name and average price for each group.",
    examples: [{ input: "var products = new List<Product> {...};", output: "{ Category, AvgPrice } for each group", explanation: "LINQ GroupBy + Average." }],
    constraints: ["Use method syntax (not query syntax)", "Products under 100 excluded"],
    hints: ["Where().GroupBy().Select()"],
    solution: { js: "var result = products\n    .Where(p => p.Price > 100)\n    .GroupBy(p => p.Category)\n    .Select(g => new {\n        Category = g.Key,\n        AveragePrice = g.Average(p => p.Price),\n        Count = g.Count()\n    })\n    .OrderByDescending(x => x.AveragePrice)\n    .ToList();" },
    acceptance: 70, submissions: 7100
  },
  {
    id: 78, title: "Merge K Sorted Lists", difficulty: "Hard",
    language: ["JavaScript","Python","Java","C++"], tags: ["Linked List","Divide and Conquer","Heap"], topic: "DSA",
    description: "You are given an array of <code>k</code> linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
    examples: [{ input: "lists = [[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]", explanation: "All k lists merged and sorted." }],
    constraints: ["k == lists.length", "0 <= k <= 10^4", "Node values in [-10^4, 10^4]"],
    hints: ["Divide and conquer: merge pairs recursively", "Or use a min-heap of size k"],
    solution: { js: "function mergeKLists(lists){\n  function merge(l1,l2){\n    const dummy={next:null};let cur=dummy;\n    while(l1&&l2){if(l1.val<=l2.val){cur.next=l1;l1=l1.next;}else{cur.next=l2;l2=l2.next;}cur=cur.next;}\n    cur.next=l1||l2;return dummy.next;\n  }\n  function helper(arr,l,r){\n    if(l>r) return null;\n    if(l===r) return arr[l];\n    const mid=Math.floor((l+r)/2);\n    return merge(helper(arr,l,mid),helper(arr,mid+1,r));\n  }\n  return helper(lists,0,lists.length-1);\n}", python: "import heapq\ndef mergeKLists(lists):\n    dummy=ListNode(0);cur=dummy\n    h=[(n.val,i,n) for i,n in enumerate(lists) if n]\n    heapq.heapify(h)\n    while h:\n        val,i,node=heapq.heappop(h)\n        cur.next=node;cur=cur.next\n        if node.next: heapq.heappush(h,(node.next.val,i,node.next))\n    return dummy.next", java: "public ListNode mergeKLists(ListNode[] lists){\n    return helper(lists,0,lists.length-1);\n}\nListNode helper(ListNode[] l,int lo,int hi){\n    if(lo>hi) return null;\n    if(lo==hi) return l[lo];\n    int mid=lo+(hi-lo)/2;\n    return merge(helper(l,lo,mid),helper(l,mid+1,hi));\n}\nListNode merge(ListNode a,ListNode b){\n    ListNode dummy=new ListNode(0),cur=dummy;\n    while(a!=null&&b!=null){if(a.val<=b.val){cur.next=a;a=a.next;}else{cur.next=b;b=b.next;}cur=cur.next;}\n    cur.next=a!=null?a:b;return dummy.next;\n}", cpp: "ListNode* merge(ListNode* a,ListNode* b){ListNode dummy(0),*cur=&dummy;while(a&&b){if(a->val<=b->val){cur->next=a;a=a->next;}else{cur->next=b;b=b->next;}cur=cur->next;}cur->next=a?a:b;return dummy.next;}\nListNode* helper(vector<ListNode*>& l,int lo,int hi){if(lo>hi)return nullptr;if(lo==hi)return l[lo];int mid=lo+(hi-lo)/2;return merge(helper(l,lo,mid),helper(l,mid+1,hi));}\nListNode* mergeKLists(vector<ListNode*>& lists){return helper(lists,0,lists.size()-1);}" },
    acceptance: 44, submissions: 13700
  },
  {
    id: 79, title: "CSS Accessibility", difficulty: "Easy",
    language: ["HTML","CSS"], tags: ["CSS","Accessibility","ARIA"], topic: "HTML/CSS",
    description: "Create an accessible modal dialog with proper ARIA attributes. The modal should be announced by screen readers, trap focus when open, support Escape key to close, and return focus to the trigger button on close.",
    examples: [{ input: "<button id='open'>Open Modal</button>", output: "Accessible modal with aria-modal, aria-labelledby, focus trap", explanation: "ARIA attributes make modal accessible." }],
    constraints: ["No JavaScript frameworks", "Must pass basic WCAG 2.1 AA", "Keyboard navigable"],
    hints: ["role='dialog' aria-modal='true'", "tabindex for focus management"],
    solution: { js: "<!-- HTML -->\n<button id='openBtn' aria-haspopup='dialog'>Open</button>\n<div id='modal' role='dialog' aria-modal='true' aria-labelledby='title' hidden>\n  <h2 id='title'>Dialog Title</h2>\n  <p>Content here...</p>\n  <button id='closeBtn'>Close</button>\n</div>\n// JS\nconst modal=document.getElementById('modal');\ndocument.getElementById('openBtn').onclick=()=>{modal.hidden=false;modal.querySelector('button').focus();}\ndocument.getElementById('closeBtn').onclick=()=>{modal.hidden=true;document.getElementById('openBtn').focus();}\ndocument.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('closeBtn').click();})" },
    acceptance: 72, submissions: 8400
  },
  {
    id: 80, title: "React Context API", difficulty: "Medium",
    language: ["React"], tags: ["React","Context","State Management"], topic: "React",
    description: "Implement a theme context using React's Context API. Create a <code>ThemeProvider</code> component that provides light/dark theme values and a toggle function. Create a <code>useTheme</code> hook for consuming it.",
    examples: [{ input: "<ThemeProvider><App /></ThemeProvider>", output: "Theme accessible anywhere in tree without prop drilling", explanation: "Context avoids prop drilling." }],
    constraints: ["useContext hook", "Context must have TypeScript types if using TS"],
    hints: ["createContext, Provider, useContext"],
    solution: { js: "const ThemeContext = React.createContext({theme:'light',toggle:()=>{}});\n\nfunction ThemeProvider({children}){\n  const [theme,setTheme]=React.useState('light');\n  const toggle=()=>setTheme(t=>t==='light'?'dark':'light');\n  return(\n    <ThemeContext.Provider value={{theme,toggle}}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}\n\nfunction useTheme(){\n  const ctx=React.useContext(ThemeContext);\n  if(!ctx) throw new Error('useTheme must be inside ThemeProvider');\n  return ctx;\n}" },
    acceptance: 76, submissions: 11200
  },
  {
    id: 81, title: "Dynamic Programming — Tabulation", difficulty: "Medium",
    language: ["JavaScript","Python"], tags: ["Dynamic Programming","Optimization"], topic: "DSA",
    description: "Explain the difference between memoization (top-down) and tabulation (bottom-up) DP. Solve the Unbounded Knapsack problem using bottom-up tabulation.",
    examples: [{ input: "weights=[2,3,4], values=[3,4,5], capacity=8", output: "10", explanation: "Best: two items of weight 2 (value 3 each) + one item of weight 4 (value 5) = 11... recalculate for optimal." }],
    constraints: ["0 <= capacity <= 10^3"],
    hints: ["dp[w] = max value achievable with capacity w", "For each item, iterate all capacities"],
    solution: { js: "function unboundedKnapsack(weights,values,cap){\n  const dp=new Array(cap+1).fill(0);\n  for(let w=0;w<=cap;w++)\n    for(let i=0;i<weights.length;i++)\n      if(weights[i]<=w)\n        dp[w]=Math.max(dp[w],dp[w-weights[i]]+values[i]);\n  return dp[cap];\n}", python: "def unboundedKnapsack(weights,values,cap):\n    dp=[0]*(cap+1)\n    for w in range(cap+1):\n        for i,wt in enumerate(weights):\n            if wt<=w:\n                dp[w]=max(dp[w],dp[w-wt]+values[i])\n    return dp[cap]" },
    acceptance: 55, submissions: 9800
  },
  {
    id: 82, title: "Graph BFS Shortest Path", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Graph","BFS","Shortest Path"], topic: "DSA",
    description: "Given a directed graph represented as an adjacency list and two nodes <code>src</code> and <code>dst</code>, find the shortest path (by number of edges) from src to dst using BFS.",
    examples: [{ input: "graph={0:[1,2],1:[3],2:[3],3:[]}, src=0, dst=3", output: "2", explanation: "Shortest path is 0->1->3 or 0->2->3, both length 2." }],
    constraints: ["All edges have equal weight"],
    hints: ["BFS naturally finds shortest path in unweighted graph", "Track visited nodes"],
    solution: { js: "function shortestPath(graph,src,dst){\n  const q=[[src,0]],visited=new Set([src]);\n  while(q.length){\n    const[node,dist]=q.shift();\n    if(node===dst) return dist;\n    for(const nb of (graph[node]||[])){\n      if(!visited.has(nb)){visited.add(nb);q.push([nb,dist+1]);}\n    }\n  }\n  return -1;\n}", python: "from collections import deque\ndef shortestPath(graph,src,dst):\n    q=deque([(src,0)]);visited={src}\n    while q:\n        node,dist=q.popleft()\n        if node==dst: return dist\n        for nb in graph.get(node,[]):\n            if nb not in visited:\n                visited.add(nb);q.append((nb,dist+1))\n    return -1", java: "public int shortestPath(Map<Integer,List<Integer>> g,int src,int dst){\n    Queue<int[]> q=new LinkedList<>();\n    q.offer(new int[]{src,0});\n    Set<Integer> visited=new HashSet<>(Set.of(src));\n    while(!q.isEmpty()){\n        int[]curr=q.poll();\n        if(curr[0]==dst)return curr[1];\n        for(int nb:g.getOrDefault(curr[0],List.of()))\n            if(visited.add(nb))q.offer(new int[]{nb,curr[1]+1});\n    }\n    return -1;\n}", cpp: "int shortestPath(unordered_map<int,vector<int>>& g,int src,int dst){\n    queue<pair<int,int>> q;q.push({src,0});\n    unordered_set<int> vis={src};\n    while(!q.empty()){auto[node,dist]=q.front();q.pop();if(node==dst)return dist;for(int nb:g[node])if(!vis.count(nb)){vis.insert(nb);q.push({nb,dist+1});}}\n    return -1;\n}" },
    acceptance: 62, submissions: 12400
  },
  {
    id: 83, title: "Trie Data Structure", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Trie","Design","String"], topic: "DSA",
    description: "Implement a Trie with <code>insert(word)</code>, <code>search(word)</code>, and <code>startsWith(prefix)</code> methods.",
    examples: [{ input: "trie.insert('apple'); trie.search('apple') -> true; trie.startsWith('app') -> true; trie.search('app') -> false", output: "As described", explanation: "Trie stores words character by character." }],
    constraints: ["All words consist of lowercase English letters"],
    hints: ["Each node has children[26] and isEnd boolean"],
    solution: { js: "class Trie {\n  constructor(){this.root={};}\n  insert(word){let n=this.root;for(const c of word){if(!n[c])n[c]={};n=n[c];}n.$=true;}\n  search(word){let n=this.root;for(const c of word){if(!n[c])return false;n=n[c];}return !!n.$;}\n  startsWith(pre){let n=this.root;for(const c of pre){if(!n[c])return false;n=n[c];}return true;}\n}", python: "class Trie:\n    def __init__(self):\n        self.root={}\n    def insert(self,word):\n        n=self.root\n        for c in word: n=n.setdefault(c,{})\n        n['$']=True\n    def search(self,word):\n        n=self.root\n        for c in word:\n            if c not in n: return False\n            n=n[c]\n        return '$' in n\n    def startsWith(self,pre):\n        n=self.root\n        for c in pre:\n            if c not in n: return False\n            n=n[c]\n        return True", java: "class Trie{\n    private Trie[] ch=new Trie[26];\n    private boolean end;\n    public void insert(String w){Trie n=this;for(char c:w.toCharArray()){int i=c-'a';if(n.ch[i]==null)n.ch[i]=new Trie();n=n.ch[i];}n.end=true;}\n    public boolean search(String w){Trie n=this;for(char c:w.toCharArray()){int i=c-'a';if(n.ch[i]==null)return false;n=n.ch[i];}return n.end;}\n    public boolean startsWith(String p){Trie n=this;for(char c:p.toCharArray()){int i=c-'a';if(n.ch[i]==null)return false;n=n.ch[i];}return true;}\n}", cpp: "struct Trie{\n    Trie* ch[26]={};bool end=false;\n    void insert(string w){Trie* n=this;for(char c:w){int i=c-'a';if(!n->ch[i])n->ch[i]=new Trie();n=n->ch[i];}n->end=true;}\n    bool search(string w){Trie* n=this;for(char c:w){int i=c-'a';if(!n->ch[i])return false;n=n->ch[i];}return n->end;}\n    bool startsWith(string p){Trie* n=this;for(char c:p){int i=c-'a';if(!n->ch[i])return false;n=n->ch[i];}return true;}\n};" },
    acceptance: 56, submissions: 11700
  },
  {
    id: 84, title: "SQL Self Join", difficulty: "Hard",
    language: ["SQL"], tags: ["SQL","Self Join","Hierarchical"], topic: "SQL",
    description: "Given an <code>Employees</code> table where each employee has a <code>manager_id</code>, write a query to find all employees along with their manager's name. Employees without a manager should still appear (show NULL for manager).",
    examples: [{ input: "Employees(id, name, salary, manager_id)", output: "employee_name, manager_name", explanation: "Self JOIN on manager_id = id." }],
    constraints: ["Include employees with no manager (NULL manager_id)"],
    hints: ["Self join: LEFT JOIN Employees AS managers ON e.manager_id = managers.id"],
    solution: { js: "SELECT e.name AS employee_name,\n       m.name AS manager_name\nFROM Employees e\nLEFT JOIN Employees m ON e.manager_id = m.id\nORDER BY e.name;" },
    acceptance: 71, submissions: 9800
  },
  {
    id: 85, title: "Topological Sort", difficulty: "Hard",
    language: ["JavaScript","Python","Java","C++"], tags: ["Graph","DFS","Topological Sort"], topic: "DSA",
    description: "Given a list of <code>numCourses</code> courses (0-indexed) and a list of <code>prerequisites</code> where prerequisites[i] = [a, b] means you must take course b before a, determine if you can finish all courses (detect cycle in DAG).",
    examples: [{ input: "numCourses = 2, prerequisites = [[1,0]]", output: "true", explanation: "Take 0 then 1. No cycle." }],
    constraints: ["1 <= numCourses <= 2000", "0 <= prerequisites.length <= 5000"],
    hints: ["Kahn's algorithm (BFS) or DFS with visited/path tracking", "Cycle means impossible"],
    solution: { js: "function canFinish(n,prereqs){\n  const graph=Array.from({length:n},()=>[]);\n  const indegree=new Array(n).fill(0);\n  for(const[a,b] of prereqs){graph[b].push(a);indegree[a]++;}\n  const q=[];\n  for(let i=0;i<n;i++) if(indegree[i]===0) q.push(i);\n  let count=0;\n  while(q.length){\n    const course=q.shift();count++;\n    for(const next of graph[course]){\n      if(--indegree[next]===0) q.push(next);\n    }\n  }\n  return count===n;\n}", python: "from collections import deque\ndef canFinish(n,prereqs):\n    graph=[[] for _ in range(n)]\n    ind=[0]*n\n    for a,b in prereqs: graph[b].append(a);ind[a]+=1\n    q=deque(i for i in range(n) if ind[i]==0)\n    count=0\n    while q:\n        c=q.popleft();count+=1\n        for nb in graph[c]:\n            ind[nb]-=1\n            if ind[nb]==0: q.append(nb)\n    return count==n", java: "public boolean canFinish(int n,int[][] pre){\n    List<List<Integer>> g=new ArrayList<>();\n    int[] ind=new int[n];\n    for(int i=0;i<n;i++) g.add(new ArrayList<>());\n    for(int[] p:pre){g.get(p[1]).add(p[0]);ind[p[0]]++;}\n    Queue<Integer> q=new LinkedList<>();\n    for(int i=0;i<n;i++) if(ind[i]==0) q.offer(i);\n    int cnt=0;\n    while(!q.isEmpty()){int c=q.poll();cnt++;for(int nb:g.get(c)) if(--ind[nb]==0) q.offer(nb);}\n    return cnt==n;\n}", cpp: "bool canFinish(int n,vector<vector<int>>& pre){\n    vector<vector<int>> g(n);vector<int> ind(n,0);\n    for(auto& p:pre){g[p[1]].push_back(p[0]);ind[p[0]]++;}\n    queue<int> q;\n    for(int i=0;i<n;i++) if(!ind[i]) q.push(i);\n    int cnt=0;\n    while(!q.empty()){int c=q.front();q.pop();cnt++;for(int nb:g[c]) if(!--ind[nb]) q.push(nb);}\n    return cnt==n;\n}" },
    acceptance: 49, submissions: 16200
  },
  {
    id: 86, title: "Subset Sum", difficulty: "Medium",
    language: ["JavaScript","Python"], tags: ["Dynamic Programming","Backtracking","Array"], topic: "DSA",
    description: "Given an integer array <code>nums</code> and a target integer <code>target</code>, return true if there is a subset of <code>nums</code> whose elements sum to <code>target</code>.",
    examples: [{ input: "nums = [3,34,4,12,5,2], target = 9", output: "true", explanation: "Subset {4,5} sums to 9." }],
    constraints: ["1 <= nums.length <= 200", "1 <= nums[i] <= 1000", "1 <= target <= 10^4"],
    hints: ["DP: dp[i] = can we make sum i?", "Iterate in reverse to avoid reuse"],
    solution: { js: "function subsetSum(nums,target){\n  const dp=new Array(target+1).fill(false);\n  dp[0]=true;\n  for(const n of nums)\n    for(let j=target;j>=n;j--)\n      dp[j]=dp[j]||dp[j-n];\n  return dp[target];\n}", python: "def subsetSum(nums,target):\n    dp=[False]*(target+1)\n    dp[0]=True\n    for n in nums:\n        for j in range(target,n-1,-1):\n            dp[j]=dp[j] or dp[j-n]\n    return dp[target]" },
    acceptance: 55, submissions: 10200
  },
  {
    id: 87, title: "Python File I/O", difficulty: "Easy",
    language: ["Python"], tags: ["Python","File I/O","Context Manager"], topic: "Python",
    description: "Write a function <code>word_count(filepath)</code> that reads a text file and returns a dictionary of word frequencies. Handle file not found errors. Write another function <code>write_csv(data, filepath)</code> that writes a list of dicts to a CSV file.",
    examples: [{ input: "word_count('poem.txt')", output: "{'the': 5, 'quick': 2, ...}", explanation: "Reads and counts words." }],
    constraints: ["Use context managers (with statement)", "Handle FileNotFoundError"],
    hints: ["with open(file) as f:", "Use csv.DictWriter for CSV output"],
    solution: { python: "from collections import Counter\nimport csv\n\ndef word_count(filepath):\n    try:\n        with open(filepath,'r') as f:\n            words=f.read().lower().split()\n            return dict(Counter(words))\n    except FileNotFoundError:\n        print(f'File {filepath} not found')\n        return {}\n\ndef write_csv(data,filepath):\n    if not data: return\n    with open(filepath,'w',newline='') as f:\n        writer=csv.DictWriter(f,fieldnames=data[0].keys())\n        writer.writeheader()\n        writer.writerows(data)" },
    acceptance: 80, submissions: 14200
  },
  {
    id: 88, title: "Java Collections Framework", difficulty: "Medium",
    language: ["Java"], tags: ["Java","Collections","Data Structures"], topic: "Java",
    description: "Demonstrate the Java Collections Framework by: creating a HashMap of student grades, finding the student with the highest grade using Stream API, and sorting a LinkedList of students by grade.",
    examples: [{ input: "Map<String,Integer> grades = new HashMap<>();", output: "Sorted students, top student", explanation: "Collections.sort and Stream max." }],
    constraints: ["Use HashMap, LinkedList, TreeMap", "No manual sorting loops"],
    hints: ["Collections.sort(list, Comparator.comparingInt(...))"],
    solution: { java: "Map<String,Integer> grades = new HashMap<>();\ngrades.put(\"Alice\",95);grades.put(\"Bob\",80);grades.put(\"Carol\",88);\n// Top student\nString top = grades.entrySet().stream()\n    .max(Map.Entry.comparingByValue())\n    .map(Map.Entry::getKey).orElse(\"\");\n// Sorted\nList<Map.Entry<String,Integer>> sorted = new ArrayList<>(grades.entrySet());\nsorted.sort(Map.Entry.comparingByValue(Comparator.reverseOrder()));" },
    acceptance: 70, submissions: 8300
  },
  {
    id: 89, title: "React Memo and useCallback", difficulty: "Medium",
    language: ["React"], tags: ["React","Performance","Memoization"], topic: "React",
    description: "Optimize a React component that renders a list of items. Use React.memo to prevent unnecessary re-renders of list items, and useCallback to memoize event handlers passed as props.",
    examples: [{ input: "<ItemList items={items} onDelete={handleDelete} />", output: "ItemList only re-renders when items change", explanation: "memo + useCallback prevents unnecessary renders." }],
    constraints: ["Parent re-renders should not cause child re-renders unless props change"],
    hints: ["React.memo wraps the component", "useCallback memoizes function reference"],
    solution: { js: "const ListItem = React.memo(function ListItem({ item, onDelete }) {\n  console.log('Rendering:', item.id);\n  return (\n    <li>\n      {item.name}\n      <button onClick={() => onDelete(item.id)}>Delete</button>\n    </li>\n  );\n});\n\nfunction ItemList({ items }) {\n  const [list, setList] = React.useState(items);\n  const handleDelete = React.useCallback((id) => {\n    setList(prev => prev.filter(item => item.id !== id));\n  }, []);\n  return <ul>{list.map(item => <ListItem key={item.id} item={item} onDelete={handleDelete} />)}</ul>;\n}" },
    acceptance: 68, submissions: 9700
  },
  {
    id: 90, title: "Sliding Window Maximum", difficulty: "Hard",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Sliding Window","Deque"], topic: "DSA",
    description: "You are given an array of integers <code>nums</code> and an integer <code>k</code>. There is a sliding window of size k which is moving from the very left of the array to the very right. For each window position, return the maximum value.",
    examples: [{ input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]", explanation: "Maximum of each window of size 3." }],
    constraints: ["1 <= nums.length <= 10^5", "1 <= k <= nums.length"],
    hints: ["Use a deque (double-ended queue)", "Maintain indices of useful elements (decreasing order)"],
    solution: { js: "function maxSlidingWindow(nums,k){\n  const dq=[],res=[];\n  for(let i=0;i<nums.length;i++){\n    while(dq.length&&dq[0]<i-k+1) dq.shift();\n    while(dq.length&&nums[dq[dq.length-1]]<nums[i]) dq.pop();\n    dq.push(i);\n    if(i>=k-1) res.push(nums[dq[0]]);\n  }\n  return res;\n}", python: "from collections import deque\ndef maxSlidingWindow(nums,k):\n    dq=deque();res=[]\n    for i,n in enumerate(nums):\n        while dq and dq[0]<i-k+1: dq.popleft()\n        while dq and nums[dq[-1]]<n: dq.pop()\n        dq.append(i)\n        if i>=k-1: res.append(nums[dq[0]])\n    return res", java: "public int[] maxSlidingWindow(int[] nums,int k){\n    int n=nums.length;int[] res=new int[n-k+1];\n    Deque<Integer> dq=new ArrayDeque<>();\n    for(int i=0;i<n;i++){\n        while(!dq.isEmpty()&&dq.peekFirst()<i-k+1) dq.pollFirst();\n        while(!dq.isEmpty()&&nums[dq.peekLast()]<nums[i]) dq.pollLast();\n        dq.offerLast(i);\n        if(i>=k-1) res[i-k+1]=nums[dq.peekFirst()];\n    }\n    return res;\n}", cpp: "vector<int> maxSlidingWindow(vector<int>& nums,int k){\n    deque<int> dq;vector<int> res;\n    for(int i=0;i<nums.size();i++){\n        while(!dq.empty()&&dq.front()<i-k+1) dq.pop_front();\n        while(!dq.empty()&&nums[dq.back()]<nums[i]) dq.pop_back();\n        dq.push_back(i);\n        if(i>=k-1) res.push_back(nums[dq.front()]);\n    }\n    return res;\n}" },
    acceptance: 46, submissions: 14900
  },
  {
    id: 91, title: "Alien Dictionary", difficulty: "Hard",
    language: ["JavaScript","Python"], tags: ["Graph","Topological Sort","String"], topic: "DSA",
    description: "Given a list of words sorted in an alien language's lexicographic order, derive the order of characters in the alien alphabet. Return the character order as a string, or '' if no valid order exists.",
    examples: [{ input: 'words = ["wrt","wrf","er","ett","rftt"]', output: '"wertf"', explanation: "Characters ordered by comparing adjacent words." }],
    constraints: ["1 <= words.length <= 100", "Characters are lowercase English letters"],
    hints: ["Build a directed graph from character comparisons", "Topological sort on the graph"],
    solution: { js: "function alienOrder(words){\n  const adj=new Map();\n  const indegree=new Map();\n  for(const w of words) for(const c of w){if(!adj.has(c))adj.set(c,[]);if(!indegree.has(c))indegree.set(c,0);}\n  for(let i=0;i<words.length-1;i++){\n    const w1=words[i],w2=words[i+1];\n    const minLen=Math.min(w1.length,w2.length);\n    if(w1.length>w2.length&&w1.startsWith(w2)) return '';\n    for(let j=0;j<minLen;j++){\n      if(w1[j]!==w2[j]){adj.get(w1[j]).push(w2[j]);indegree.set(w2[j],(indegree.get(w2[j])||0)+1);break;}\n    }\n  }\n  const q=[...indegree.keys()].filter(k=>indegree.get(k)===0);\n  let res='';\n  while(q.length){const c=q.shift();res+=c;for(const nb of adj.get(c)){indegree.set(nb,indegree.get(nb)-1);if(indegree.get(nb)===0)q.push(nb);}}\n  return res.length===adj.size?res:'';\n}", python: "from collections import deque,defaultdict\ndef alienOrder(words):\n    adj=defaultdict(set);ind={c:0 for w in words for c in w}\n    for i in range(len(words)-1):\n        w1,w2=words[i],words[i+1]\n        if len(w1)>len(w2) and w1.startswith(w2): return ''\n        for c1,c2 in zip(w1,w2):\n            if c1!=c2:\n                if c2 not in adj[c1]: adj[c1].add(c2);ind[c2]+=1\n                break\n    q=deque(c for c in ind if ind[c]==0)\n    res=''\n    while q:\n        c=q.popleft();res+=c\n        for nb in adj[c]:\n            ind[nb]-=1\n            if ind[nb]==0: q.append(nb)\n    return res if len(res)==len(ind) else ''" },
    acceptance: 35, submissions: 8400
  },
  {
    id: 92, title: "Minimum Spanning Tree", difficulty: "Hard",
    language: ["JavaScript","Python"], tags: ["Graph","Greedy","Union Find"], topic: "DSA",
    description: "Given a connected, undirected graph with weighted edges, find the minimum spanning tree cost using Kruskal's algorithm.",
    examples: [{ input: "n=4, edges=[[0,1,1],[0,2,4],[1,2,2],[1,3,3],[2,3,5]]", output: "6", explanation: "MST edges: (0,1,1)+(1,2,2)+(1,3,3) = 6." }],
    constraints: ["n vertices, weighted edges", "Graph is connected"],
    hints: ["Sort edges by weight, use Union-Find to avoid cycles"],
    solution: { js: "function minCostConnectPoints(n,edges){\n  edges.sort((a,b)=>a[2]-b[2]);\n  const parent=Array.from({length:n},(_,i)=>i);\n  function find(x){return parent[x]===x?x:parent[x]=find(parent[x]);}\n  let cost=0,count=0;\n  for(const[u,v,w] of edges){\n    const pu=find(u),pv=find(v);\n    if(pu!==pv){parent[pu]=pv;cost+=w;if(++count===n-1)break;}\n  }\n  return cost;\n}", python: "def minCostMST(n,edges):\n    edges.sort(key=lambda x:x[2])\n    parent=list(range(n))\n    def find(x):\n        if parent[x]!=x: parent[x]=find(parent[x])\n        return parent[x]\n    cost=count=0\n    for u,v,w in edges:\n        pu,pv=find(u),find(v)\n        if pu!=pv:\n            parent[pu]=pv;cost+=w;count+=1\n            if count==n-1: break\n    return cost" },
    acceptance: 44, submissions: 7600
  },
  {
    id: 93, title: "Python asyncio", difficulty: "Hard",
    language: ["Python"], tags: ["Python","Async","Concurrency"], topic: "Python",
    description: "Write an async Python program that fetches data from multiple URLs concurrently using <code>asyncio</code> and <code>aiohttp</code>. Collect all results, handle timeouts, and return them.",
    examples: [{ input: "urls = ['http://api1.com', 'http://api2.com']", output: "[response1, response2] fetched concurrently", explanation: "asyncio.gather() runs coroutines concurrently." }],
    constraints: ["Use asyncio.gather()", "5-second timeout per request"],
    hints: ["async def fetch(url, session): ...", "asyncio.gather(*tasks)"],
    solution: { python: "import asyncio, aiohttp\n\nasync def fetch(url, session, timeout=5):\n    try:\n        async with session.get(url, timeout=aiohttp.ClientTimeout(total=timeout)) as resp:\n            return await resp.json()\n    except Exception as e:\n        return {'error': str(e)}\n\nasync def fetch_all(urls):\n    async with aiohttp.ClientSession() as session:\n        tasks = [fetch(url, session) for url in urls]\n        return await asyncio.gather(*tasks)\n\n# Run:\n# results = asyncio.run(fetch_all(urls))" },
    acceptance: 55, submissions: 5900
  },
  {
    id: 94, title: "Find Duplicate Number", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["Array","Two Pointers","Bit Manipulation"], topic: "DSA",
    description: "Given an array of integers nums containing n+1 integers where each integer is in the range [1, n], there is exactly one repeated number. Find and return this repeated number. Must use O(1) extra space and O(n) time.",
    examples: [{ input: "nums = [1,3,4,2,2]", output: "2", explanation: "2 is the duplicate." }],
    constraints: ["No modify array", "O(1) extra space", "O(n) time"],
    hints: ["Floyd's cycle detection algorithm", "Treat array as linked list: index -> nums[index]"],
    solution: { js: "function findDuplicate(nums){\n  let slow=nums[0],fast=nums[0];\n  do{slow=nums[slow];fast=nums[nums[fast]];}while(slow!==fast);\n  fast=nums[0];\n  while(slow!==fast){slow=nums[slow];fast=nums[fast];}\n  return slow;\n}", python: "def findDuplicate(nums):\n    slow=fast=nums[0]\n    while True:\n        slow=nums[slow];fast=nums[nums[fast]]\n        if slow==fast: break\n    fast=nums[0]\n    while slow!=fast: slow=nums[slow];fast=nums[fast]\n    return slow", java: "public int findDuplicate(int[] nums){\n    int slow=nums[0],fast=nums[0];\n    do{slow=nums[slow];fast=nums[nums[fast]];}while(slow!=fast);\n    fast=nums[0];\n    while(slow!=fast){slow=nums[slow];fast=nums[fast];}\n    return slow;\n}", cpp: "int findDuplicate(vector<int>& nums){\n    int slow=nums[0],fast=nums[0];\n    do{slow=nums[slow];fast=nums[nums[fast]];}while(slow!=fast);\n    fast=nums[0];\n    while(slow!=fast){slow=nums[slow];fast=nums[fast];}\n    return slow;\n}" },
    acceptance: 59, submissions: 16400
  },
  {
    id: 95, title: "Longest Palindromic Substring", difficulty: "Medium",
    language: ["JavaScript","Python","Java","C++"], tags: ["String","Dynamic Programming","Two Pointers"], topic: "DSA",
    description: "Given a string <code>s</code>, return the longest palindromic substring in s.",
    examples: [{ input: 's = "babad"', output: '"bab"', explanation: '"bab" and "aba" are both valid answers.' }],
    constraints: ["1 <= s.length <= 1000"],
    hints: ["Expand around center for each character", "Try both odd and even length palindromes"],
    solution: { js: "function longestPalindrome(s){\n  let res='';\n  function expand(l,r){\n    while(l>=0&&r<s.length&&s[l]===s[r]){l--;r++;}\n    return s.slice(l+1,r);\n  }\n  for(let i=0;i<s.length;i++){\n    const odd=expand(i,i),even=expand(i,i+1);\n    if(odd.length>res.length) res=odd;\n    if(even.length>res.length) res=even;\n  }\n  return res;\n}", python: "def longestPalindrome(s):\n    res=''\n    def expand(l,r):\n        while l>=0 and r<len(s) and s[l]==s[r]: l-=1;r+=1\n        return s[l+1:r]\n    for i in range(len(s)):\n        for sub in [expand(i,i),expand(i,i+1)]:\n            if len(sub)>len(res): res=sub\n    return res", java: "public String longestPalindrome(String s){\n    String res=\"\";\n    for(int i=0;i<s.length();i++){\n        for(int[] pair:new int[][]{{i,i},{i,i+1}}){\n            int l=pair[0],r=pair[1];\n            while(l>=0&&r<s.length()&&s.charAt(l)==s.charAt(r)){l--;r++;}\n            if(r-l-1>res.length()) res=s.substring(l+1,r);\n        }\n    }\n    return res;\n}", cpp: "string longestPalindrome(string s){\n    string res=\"\";\n    for(int i=0;i<s.size();i++){\n        for(int d:vector<int>{0,1}){\n            int l=i,r=i+d;\n            while(l>=0&&r<s.size()&&s[l]==s[r]){l--;r++;}\n            if(r-l-1>(int)res.size()) res=s.substr(l+1,r-l-1);\n        }\n    }\n    return res;\n}" },
    acceptance: 54, submissions: 22700
  },
  {
    id: 96, title: "Count Islands with BFS", difficulty: "Medium",
    language: ["JavaScript","Python"], tags: ["Graph","BFS","Matrix"], topic: "DSA",
    description: "Given an m x n grid with '1' (land) and '0' (water), count the number of islands using BFS. An island is formed by connecting adjacent land cells horizontally or vertically.",
    examples: [{ input: 'grid=[["1","1"],["0","1"]]', output: "1", explanation: "Connected land forms one island." }],
    constraints: ["m == grid.length", "n == grid[i].length", "1 <= m,n <= 300"],
    hints: ["BFS from each unvisited land cell"],
    solution: { js: "function numIslandsBFS(grid){\n  const m=grid.length,n=grid[0].length;\n  let count=0;\n  const dirs=[[1,0],[-1,0],[0,1],[0,-1]];\n  for(let r=0;r<m;r++)\n    for(let c=0;c<n;c++)\n      if(grid[r][c]==='1'){\n        count++;\n        const q=[[r,c]];grid[r][c]='0';\n        while(q.length){\n          const[cr,cc]=q.shift();\n          for(const[dr,dc] of dirs){\n            const nr=cr+dr,nc=cc+dc;\n            if(nr>=0&&nc>=0&&nr<m&&nc<n&&grid[nr][nc]==='1'){\n              grid[nr][nc]='0';q.push([nr,nc]);\n            }\n          }\n        }\n      }\n  return count;\n}", python: "from collections import deque\ndef numIslandsBFS(grid):\n    m,n=len(grid),len(grid[0])\n    count=0\n    for r in range(m):\n        for c in range(n):\n            if grid[r][c]=='1':\n                count+=1; grid[r][c]='0'\n                q=deque([(r,c)])\n                while q:\n                    cr,cc=q.popleft()\n                    for dr,dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n                        nr,nc=cr+dr,cc+dc\n                        if 0<=nr<m and 0<=nc<n and grid[nr][nc]=='1':\n                            grid[nr][nc]='0'; q.append((nr,nc))\n    return count" },
    acceptance: 59, submissions: 18700
  },
  {
    id: 97, title: "CSS Variables and Theming", difficulty: "Easy",
    language: ["HTML","CSS"], tags: ["CSS","Variables","Theming"], topic: "HTML/CSS",
    description: "Create a theming system using CSS custom properties (variables). Define light and dark theme variables at the :root level. Create a toggle button that switches between themes by adding a class to the body element.",
    examples: [{ input: "<body class='dark-theme'>", output: "Dark theme applied via CSS variables", explanation: "CSS variables cascade from :root." }],
    constraints: ["No JavaScript frameworks", "Smooth transition between themes"],
    hints: ["--color-bg: #fff; in :root", "body.dark-theme { --color-bg: #0a0e1a; }"],
    solution: { js: ":root {\n  --bg: #ffffff;\n  --text: #111827;\n  --primary: #6366f1;\n}\nbody.dark {\n  --bg: #0a0e1a;\n  --text: #f9fafb;\n  --primary: #818cf8;\n}\nbody { background: var(--bg); color: var(--text); transition: .3s ease; }\n// JS\nfunction toggleTheme(){document.body.classList.toggle('dark');}" },
    acceptance: 85, submissions: 16800
  },
  {
    id: 98, title: "Python Context Managers", difficulty: "Medium",
    language: ["Python"], tags: ["Python","Context Manager","Resource Management"], topic: "Python",
    description: "Create a custom context manager <code>Timer</code> using both class-based (__enter__/__exit__) and generator-based (contextlib.contextmanager) approaches. The timer should measure and print execution time.",
    examples: [{ input: "with Timer('my_op'):\n    time.sleep(0.5)", output: "my_op: 0.500s", explanation: "Context manager measures block execution." }],
    constraints: ["Show both approaches", "Handle exceptions in __exit__"],
    hints: ["__exit__ receives exc_type, exc_val, exc_tb", "Return False to re-raise exceptions"],
    solution: { python: "import time, contextlib\n\n# Class-based\nclass Timer:\n    def __init__(self, name=''):\n        self.name = name\n    def __enter__(self):\n        self.start = time.perf_counter()\n        return self\n    def __exit__(self, *args):\n        elapsed = time.perf_counter() - self.start\n        print(f'{self.name}: {elapsed:.3f}s')\n        return False  # re-raise exceptions\n\n# Generator-based\n@contextlib.contextmanager\ndef timer(name=''):\n    start = time.perf_counter()\n    try:\n        yield\n    finally:\n        print(f'{name}: {time.perf_counter()-start:.3f}s')\n\n# Usage\nwith Timer('test'):\n    time.sleep(0.1)" },
    acceptance: 65, submissions: 7200
  },
  {
    id: 99, title: "Throttle Function", difficulty: "Medium",
    language: ["JavaScript"], tags: ["Functions","Timing","Performance"], topic: "JavaScript",
    description: "Implement a <code>throttle(fn, limit)</code> function that ensures <code>fn</code> is called at most once per <code>limit</code> milliseconds. Unlike debounce, throttle executes immediately on first call and then caps the rate.",
    examples: [{ input: "const throttledScroll = throttle(onScroll, 100); window.onscroll = throttledScroll;", output: "onScroll called at most every 100ms", explanation: "Throttle limits call frequency." }],
    constraints: ["First call executes immediately", "Subsequent calls within limit are ignored"],
    hints: ["Track lastCall timestamp", "Check if Date.now() - lastCall >= limit"],
    solution: { js: "function throttle(fn, limit) {\n  let lastCall = 0;\n  return function(...args) {\n    const now = Date.now();\n    if (now - lastCall >= limit) {\n      lastCall = now;\n      return fn.apply(this, args);\n    }\n  };\n}" },
    acceptance: 70, submissions: 8100
  },
  {
    id: 100, title: "Matrix Chain Multiplication", difficulty: "Hard",
    language: ["JavaScript","Python"], tags: ["Dynamic Programming","Matrix","Optimization"], topic: "DSA",
    description: "Given the dimensions of a sequence of matrices as an array <code>dims</code>, find the minimum number of scalar multiplications needed to multiply the chain. dims[i-1] x dims[i] is the dimension of matrix i.",
    examples: [{ input: "dims = [10,30,5,60]", output: "4500", explanation: "Optimal: ((M1 x M2) x M3) = 10*30*5 + 10*5*60 = 1500+3000 = 4500." }],
    constraints: ["2 <= dims.length <= 50"],
    hints: ["DP: dp[i][j] = min cost to multiply matrices i through j", "Try all split points k"],
    solution: { js: "function matrixChainOrder(dims){\n  const n=dims.length-1;\n  const dp=Array.from({length:n},()=>new Array(n).fill(0));\n  for(let len=2;len<=n;len++)\n    for(let i=0;i<=n-len;i++){\n      const j=i+len-1;\n      dp[i][j]=Infinity;\n      for(let k=i;k<j;k++)\n        dp[i][j]=Math.min(dp[i][j],dp[i][k]+dp[k+1][j]+dims[i]*dims[k+1]*dims[j+1]);\n    }\n  return dp[0][n-1];\n}", python: "def matrixChainOrder(dims):\n    n=len(dims)-1\n    dp=[[0]*n for _ in range(n)]\n    for length in range(2,n+1):\n        for i in range(n-length+1):\n            j=i+length-1\n            dp[i][j]=float('inf')\n            for k in range(i,j):\n                cost=dp[i][k]+dp[k+1][j]+dims[i]*dims[k+1]*dims[j+1]\n                dp[i][j]=min(dp[i][j],cost)\n    return dp[0][n-1]" },
    acceptance: 40, submissions: 6800
  }
];

// Export for use in other modules
if (typeof module !== 'undefined') module.exports = { PROBLEMS };
