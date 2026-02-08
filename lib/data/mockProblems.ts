import type { Boss, BossProblem } from "@/types/boss";

/**
 * Graph Theory Golem - Level 5 Boss
 */
export const GRAPH_THEORY_BOSS: Boss = {
  id: "graph-golem-01",
  name: "Graph Theory Golem",
  level: 5,
  maxHealth: 3,
  description: "A legendary construct forged from interconnected nodes and edges. Masters of pathfinding and cycle detection.",
  lore: "Born from the chaos of unsolved NP-complete problems, this golem guards the gateway to advanced algorithmic mastery. Only those who understand the language of graphs may pass.",
  imageUrl: "/bosses/graph-golem.png", // Placeholder
};

/**
 * Three challenging problems for the boss battle
 */
export const MOCK_PROBLEMS: [BossProblem, BossProblem, BossProblem] = [
  // Problem A - Easy (Warmup)
  {
    id: "A",
    title: "Two Sum Variant",
    difficulty: "Easy",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
      "Only one valid answer exists",
    ],
    examples: [
      {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "[0, 1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3, 2, 4], target = 6",
        output: "[1, 2]",
        explanation: "nums[1] + nums[2] = 2 + 4 = 6",
      },
      {
        input: "nums = [3, 3], target = 6",
        output: "[0, 1]",
      },
    ],
    testCases: [
      {
        input: "[2, 7, 11, 15], 9",
        output: "[0, 1]",
      },
      {
        input: "[3, 2, 4], 6",
        output: "[1, 2]",
      },
      {
        input: "[-1, -2, -3, -4, -5], -8",
        output: "[2, 4]",
      },
    ],
    hints: [
      "Think about using a hash map to store values you've seen.",
      "For each number, check if (target - number) exists in your map.",
    ],
  },

  // Problem B - Medium (The Meat)
  {
    id: "B",
    title: "Shortest Path in Grid",
    difficulty: "Medium",
    description: `You are given an \`m x n\` grid where each cell is either **0** (empty) or **1** (obstacle). You can move **up, down, left, or right** from an empty cell to another empty cell.

Return the length of the **shortest clear path** from the top-left corner \`(0, 0)\` to the bottom-right corner \`(m-1, n-1)\`. If no such path exists, return **-1**.

A **clear path** is a path where all visited cells are 0.`,
    constraints: [
      "m == grid.length",
      "n == grid[i].length",
      "1 ≤ m, n ≤ 100",
      "grid[i][j] is 0 or 1",
      "grid[0][0] and grid[m-1][n-1] are always 0",
    ],
    examples: [
      {
        input: "grid = [[0,0,0],[1,1,0],[0,0,0]]",
        output: "5",
        explanation: "The shortest clear path is: (0,0) → (0,1) → (0,2) → (1,2) → (2,2)",
      },
      {
        input: "grid = [[0,1],[1,0]]",
        output: "-1",
        explanation: "There is no clear path from top-left to bottom-right.",
      },
      {
        input: "grid = [[0,0],[0,0]]",
        output: "3",
        explanation: "(0,0) → (0,1) → (1,1) or (0,0) → (1,0) → (1,1)",
      },
    ],
    testCases: [
      {
        input: "[[0,0,0],[1,1,0],[0,0,0]]",
        output: "5",
      },
      {
        input: "[[0,1],[1,0]]",
        output: "-1",
      },
      {
        input: "[[0]]",
        output: "1",
      },
    ],
    hints: [
      "This is a classic BFS (Breadth-First Search) problem.",
      "Use a queue to explore the grid level by level.",
      "Mark visited cells to avoid infinite loops.",
    ],
  },

  // Problem C - Hard (The Finisher)
  {
    id: "C",
    title: "Detect Cycle in Directed Graph",
    difficulty: "Hard",
    description: `Given a directed graph with \`n\` nodes labeled from \`0\` to \`n-1\`, represented as an edge list \`edges\` where \`edges[i] = [from, to]\`, determine if the graph contains a **cycle**.

A cycle exists if you can start at some node and follow the directed edges back to that same node.

Return \`true\` if the graph contains at least one cycle, otherwise return \`false\`.`,
    constraints: [
      "1 ≤ n ≤ 2000",
      "0 ≤ edges.length ≤ 5000",
      "edges[i].length == 2",
      "0 ≤ from, to < n",
      "All edges are directed",
      "The graph may contain self-loops and multiple edges",
    ],
    examples: [
      {
        input: "n = 4, edges = [[0,1],[1,2],[2,3],[3,1]]",
        output: "true",
        explanation: "There is a cycle: 1 → 2 → 3 → 1",
      },
      {
        input: "n = 4, edges = [[0,1],[1,2],[2,3]]",
        output: "false",
        explanation: "This is a directed acyclic graph (DAG). No cycles exist.",
      },
      {
        input: "n = 2, edges = [[0,1],[1,0]]",
        output: "true",
        explanation: "Cycle: 0 → 1 → 0",
      },
      {
        input: "n = 1, edges = [[0,0]]",
        output: "true",
        explanation: "Self-loop creates a cycle.",
      },
    ],
    testCases: [
      {
        input: "4, [[0,1],[1,2],[2,3],[3,1]]",
        output: "true",
      },
      {
        input: "4, [[0,1],[1,2],[2,3]]",
        output: "false",
      },
      {
        input: "5, [[0,1],[1,2],[2,0],[3,4]]",
        output: "true",
      },
    ],
    hints: [
      "Use DFS (Depth-First Search) with a recursion stack to detect back edges.",
      "Maintain three states for each node: unvisited, visiting, visited.",
      "If you encounter a node in the 'visiting' state, you've found a cycle.",
      "Alternative: Use Kahn's algorithm (Topological Sort) - if you can't sort all nodes, there's a cycle.",
    ],
  },
];

/**
 * Get problem by ID
 */
export function getProblemById(id: string): BossProblem | undefined {
  return MOCK_PROBLEMS.find((p) => p.id === id);
}

/**
 * Get problem by index
 */
export function getProblemByIndex(index: number): BossProblem | undefined {
  return MOCK_PROBLEMS[index];
}
