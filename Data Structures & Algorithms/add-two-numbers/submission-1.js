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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        const l3 = new ListNode(0);
        let current = l3;
        let carry = 0;
        while(l1!==null || l2!==null ) {
            let v1 = l1!==null? l1.val : 0;
            let v2 = l2!==null? l2.val : 0;
            let sum = v1+v2;
            current.val = (sum+carry)%10;
            carry = Math.floor((sum+carry)/10);
            current.next = new ListNode(0);
            current = current.next;
            l1 = l1!==null? l1.next: null;
            l2 = l2!==null? l2.next: null;
        }
        if (carry!==0) {
            current.val=carry;
        } else {
            current = l3;
            while(current.next.next!=null) {
                current = current.next;
            }
            current.next = null;
        }
        return l3;
    }
}
