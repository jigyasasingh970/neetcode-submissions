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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        // count no. of nodes
        let c = 0;
        let count = head;
        while (count!== null) {
            c++;
            count = count.next;
        }
        let position = c-n;
        let current = head;
        if (position===0) {
            head = current.next;
            return head;
        }
        let temp = 0;
        while(position!=0){
            temp = current;
            current = current.next;
            position--;
        }
        temp.next = current.next;
        return head;

    }
}
