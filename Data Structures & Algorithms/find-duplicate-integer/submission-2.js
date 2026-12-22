class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        let slow = nums[0];
        let fast = nums[0];

        // step 1-  find the meeting point of slow and fast pointers
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow!==fast)

        let slow2 = nums[0];

        //step 2 - find the start the cycle which is the duplicate number
        while (slow!==slow2) {
            slow = nums[slow];
            slow2 = nums[slow2];
        } 

        return slow;
    }
}
