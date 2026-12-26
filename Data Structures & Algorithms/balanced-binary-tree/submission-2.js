/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root) {
        // optimised solution where the instead
        // of calculating for every node return -1
        // straight up once the unbalanced node has been 
        // found

        function height(node) {
            if (node===null) return 0;
            const left = height(node.left);
            if (left === -1) return -1;
            const right = height(node.right);
            if (right === -1) return -1;
            // if tree is unbalanced, return -1
            // instead of heigh to the parent
            if (Math.abs(left-right) > 1) return -1;
            return 1+Math.max(left, right);
        }
        return height(root)!==-1;
    }
}
