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
        let diff = 0;

        function height(node){
            if (node === null) return 0;
            const left = height(node.left);
            const right = height(node.right);
            
            // calculate difference at each node and record 
            diff = Math.max(diff, Math.abs(left-right));
            // return height to its parent
            return 1 + Math.max(left, right);
        }
        height(root);
        return (diff > 1) ? false: true;
    }
}
