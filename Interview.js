let nums = [1, 1, 1, 2, 2, 3,3,3,3,5];
let k = 2;

let count = {};

for (let i = 0; i < nums.length; i++) {
    let value = nums[i];

    if (count[value]) {
        count[value]++;
    } else {
        count[value] = 1;
    }
}

console.log(count);