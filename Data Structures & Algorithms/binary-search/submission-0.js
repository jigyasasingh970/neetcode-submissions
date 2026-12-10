class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {

        function binarySearch(start, end, target) {
            if (start > end) return -1;
            const middle = Math.trunc((start+end)/2);
            if (target === nums[middle])
                return middle;
            if (target < nums[middle])
                return binarySearch(start, middle-1, target);
            else 
                return binarySearch(middle+1, end, target);
        }

        return binarySearch(0, nums.length-1, target);

    }
}
