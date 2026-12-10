class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        let best = 0;
        const s = [];
        

        for (let i=0; i<heights.length; i++) {
            let start = i;
            while (s.length>0 && s[s.length-1][1] > heights[i]) {
                const [idx, height] = s.pop();
                best = Math.max(best, height*(i-idx));
                start = idx;
            }
            s.push([start, heights[i]]);
        }

        for (const [idx, height] of s) {
            best = Math.max(best, height*(heights.length-idx));
        }

        return best;
    }
}
