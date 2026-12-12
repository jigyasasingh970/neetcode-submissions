class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const inWindow = new Set();
        let left = 0;
        let best = 0;

        for (let right=0; right<s.length; right++) {
            while(inWindow.has(s[right])) {
                inWindow.delete(s[left]);
                left++;
            }
            inWindow.add(s[right]);
            best = Math.max(best, right-left+1);
        }
        return best;
    }
}
