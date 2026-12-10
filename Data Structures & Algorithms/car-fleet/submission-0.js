class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const cars = position.map((p,i)=>[p, (target-p)/speed[i]])
                        .sort((a,b)=>b[0]-a[0]);
        let leadTime = 0;
        let fleet = 0;
        for (const [, time] of cars) {
            if (time > leadTime) {
                fleet++;
                leadTime = time;
            }
        }
        return fleet;
    }
}
