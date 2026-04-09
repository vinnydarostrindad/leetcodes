/*
  Things I learned:
  - Bitwise XOR in TS
  - Importance of carefully reading problem constraints before implementation
*/

function xorAfterQueries(nums: number[], queries: number[][]): number {
    for (let [l, r, k, v] of queries) {
        for (let i = l; i <= r; i += k) {
            nums[i] = (nums[i] * v) % (1e9 + 7)
        }
    }

    return nums.reduce((acc, cur) => {
        return acc ^ cur
    }, 0)
};
