let str = "my name is rohan";
let arr = [];
let j = 0;

// copy characters
for (let i = 0; str[i] !== undefined; i++) {
    arr[i] = str[i];
}

// reverse in place
let left = 0;
let right = arr.length - 1;
while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
}

// build string
let result = "";
for (let i = 0; i < arr.length; i++) {
    result += arr[i];
}

console.log(result);
