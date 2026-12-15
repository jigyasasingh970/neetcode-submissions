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
     * @return {void}
     */
    reorderList(head) {
        // step 1: find the middle 
        let slow = head;
        let fast = head;
        while (fast.next !=null && fast.next.next!=null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        // step 2: break the list and reverse the second half
        let second = slow.next;
        slow.next = null
        let prev = null;
        while (second!=null) {
            let next = second.next;
            second.next = prev;
            prev = second;
            second = next;
        }
        // step 3: weave one node at a time 
        let first = head;
        second = prev;
        while (second!=null) {
            let t1 = first.next;
            let t2 = second.next;
            first.next = second;
            second.next = t1;
            first = t1;
            second = t2;
        }
        return head;
    }
}
