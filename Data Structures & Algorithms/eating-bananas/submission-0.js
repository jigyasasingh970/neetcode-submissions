class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let start = 1;
        let end = Math.max(...piles);
        let answer = end;

        while (start<=end) {
            const mid = Math.floor((start+end)/2);
            let hours = 0;
            
            for(const pile of piles) {
                hours+=Math.ceil(pile/mid);
            }
            if (hours<=h) {
                answer = mid;
                end = mid-1;
            } else {
                start = mid+1;
            }
        }
        return answer;
    }
}
