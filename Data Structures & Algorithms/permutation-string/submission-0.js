class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length)
            return false;
        
        const a = "a".charCodeAt(0);
        const need = new Array(26).fill(0);
        const windowCount = new Array(26).fill(0);

        for (let i=0; i<s1.length; i++) {
            need[s1.charCodeAt(i)-a]++;
            windowCount[s2.charCodeAt(i)-a]++;
        }

        const same = () => need.every((c,idx)=>c===windowCount[idx]);
        if (same()) return true;

        // check for all windows
        for (let right=s1.length; right<s2.length; right++) {
            windowCount[s2.charCodeAt(right)-a]++; // letter enters
            windowCount[s2.charCodeAt(right-s1.length)-a]--; // letter leaves
            if (same()) return true;
        }
        return false;
    }
}
