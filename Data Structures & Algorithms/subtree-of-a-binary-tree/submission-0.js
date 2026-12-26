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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        // helper function to check if two trees are same
        function isSame(p, q) {
            if (p===null && q===null) return true;
            if (p===null || q===null) return false;
            if (p.val !== q.val) return false;
            const left = isSame(p.left, q.left);
            const right = isSame(p.right, q.right);
            return left&&right;
        }
        if (root === null) return false;
        if (isSame(root, subRoot)) return true;

        return (this.isSubtree(root.left, subRoot) 
            || this.isSubtree(root.right, subRoot));
    }
}
