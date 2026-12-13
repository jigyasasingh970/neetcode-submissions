/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {

        function merge(list1, list2) {
            if (list1 === null)
                return list2;
            if (list2 === null)
                return list1;
            // case1: list1 is the head of the sorted linked list
        if (list1.val <= list2.val) {
            list1.next = merge(list1.next, list2);
            return list1;
        }
        // case2: list2 is the head of the sorted linked list 
        else {
            list2.next = merge(list1, list2.next);
            return list2;
        }
        }

        return merge(list1, list2);

        
    }
}
