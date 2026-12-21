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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        // helper function to merge two sorted lists
        function mergeTwo(a,b) {
            if (a===null) return b;
            if (b===null) return a;
            if (a.val<=b.val) {
                a.next = mergeTwo(a.next, b);
                return a;
            }
            else {
                b.next = mergeTwo(a, b.next);
                return b;
            }
        }
        if (lists.length === 0) return null;
        while (lists.length > 1) {
            const merged = [];
            for (let i=0; i<lists.length; i+=2) {
                const a = lists[i];
                const b = (i+1) < lists.length ? lists[i+1] : null;
                merged.push(mergeTwo(a,b));
            }
            lists = merged;
        }
        return lists[0];

    }
}
