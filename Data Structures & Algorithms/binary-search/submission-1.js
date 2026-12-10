class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        // iterative solution because it has O(1) space complexity
        let start = 0;
        let end = nums.length;

        while (start <= end) {
            const mid = Math.floor((start+end)/2);
            if (nums[mid]===target) return mid;
            if (nums[mid] < target) start=mid+1;
            else 
            end = mid-1;

        }
        return -1;
    }
}
