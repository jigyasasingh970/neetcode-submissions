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
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        if (head === null || head.next === null) 
            return head;
        let current = head.next;
        let prev = head;
        head.next = null;
        while (current!=null) {
            let temp = current;
            current = current.next;
            temp.next = prev;
            prev = temp;
        }
        return prev;
    }
}
