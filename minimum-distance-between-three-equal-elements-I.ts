/*
  OBS: I dont now if this is the best approach, I will come back later to improve it
  Things I learned:
    - How to iterate in tuples
*/

function minimumDistance(nums: number[]): number {
    let tuple = new Set();
    let dist = -1;

    for (let i = 0 ; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            
            if (nums[i] === nums[j]) {
                tuple.add(i)
                tuple.add(j)
            }

            if (tuple.size === 3) break
        }

        if (tuple.size === 3) {
            const iterator = tuple.values();

            const i  = iterator.next().value
            const j  = iterator.next().value
            const k  = iterator.next().value
            if (dist === -1) {
                dist = Math.abs(i-j) + Math.abs(j-k) + Math.abs(k-i)
            } else {
                dist = Math.min(dist, Math.abs(i-j) + Math.abs(j-k) + Math.abs(k-i))
            }
        }
        tuple.clear()   
    }

    return dist;
};
