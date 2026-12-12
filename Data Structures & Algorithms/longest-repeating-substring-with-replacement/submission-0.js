class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let count = new Array(26).fill(0);
        const a = "A".charCodeAt(0);
        let left = 0;
        let best = 0;

        for (let right=0; right<s.length; right++) {
            count[s.charCodeAt(right)-a]++;

            while((right-left+1)-Math.max(...count) > k) {
                count[s.charCodeAt(left)-a]--;
                left++;
            }
            best = Math.max(best, right-left+1);
        }
        return best;
    }
}
