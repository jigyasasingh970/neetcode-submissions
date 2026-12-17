// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        let oldToCopy = new Map();
        oldToCopy.set(null, null); // for the null nodes
        let current = head;

        // pass 1: create copies and populate the hashmap
        while (current!==null) {
            let copy = new Node(current.val);
            oldToCopy.set(current, copy);
            current = current.next;
        }

        //pass 2: link the pointers
        current = head;
        while (current!=null) {
            let copy = oldToCopy.get(current);
            copy.next = oldToCopy.get(current.next);
            copy.random = oldToCopy.get(current.random);
            current = current.next;
        }

        return oldToCopy.get(head);
    }
}
