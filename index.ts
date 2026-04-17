// 1. Reverse a string
function reverseStringLoop(s: string): string {
  let result = "";
  for (let i = s.length - 1; i >= 0; i--) {
    result += s[i];
  }
  return result;
}

// 2. Fizzbuzz
function fizzBuzz(n: number): string[] {
  const result: string[] = [];

  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i.toString());
  }

  return result;
}

// 3. Find the largest number in an array
function findMax(nums: number[]): number {
  let max = nums[0];

  for (let num of nums) {
    if (num > max) {
      max = num;
    }
  }

  return max;
}

// 4. Check for palindrome
function isPalindrome(s: string): boolean {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

// 5. Sum of array elements
function sumArray(nums: number[]): number {
  let sum = 0;

  for (let num of nums) {
    sum += num;
  }

  return sum;
}

// 6. Count vowels
function countVowels(s: string): number {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  let count = 0;

  for (let char of s.toLowerCase()) {
    if (vowels.has(char)) {
      count++;
    }
  }

  return count;
}

// 7. Factorial calculation
function factorial(n: number): number {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

// 8. Even or Odd List
function getEvenNumbers(nums: number[]): number[] {
  return nums.filter((num) => num % 2 === 0);
}

// 9. Fibonacci sequence
function fibonacci(n: number): number[] {
  if (n === 1) return [0];

  const result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;
}

// 10. Find the minimum in an array
function findMin(nums: number[]): number {
  let min = nums[0];

  for (let num of nums) {
    if (num < min) {
      min = num;
    }
  }

  return min;
}
