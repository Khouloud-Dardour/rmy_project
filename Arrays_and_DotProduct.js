// Problem 1: Sum of elements present in exactly one of two arrays (symmetric difference)
function sumDistinctElements(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  let sum = 0;

  for (const v of set1) {
    if (!set2.has(v)) sum += v;
  }
  for (const v of set2) {
    if (!set1.has(v)) sum += v;
  }
  return sum;
}

// Problem 2: Dot product
// Procedure-style: writes result into psHolder.ps
function dotProductProcedure(v1, v2, psHolder) {
  if (!Array.isArray(v1) || !Array.isArray(v2)) throw new Error('Vectors must be arrays');
  if (v1.length !== v2.length) throw new Error('Vectors must have same length');
  let s = 0;
  for (let i = 0; i < v1.length; i++) s += v1[i] * v2[i];
  psHolder.ps = s;
}

// Function-style: returns the dot product
function dotProductFunction(v1, v2) {
  if (!Array.isArray(v1) || !Array.isArray(v2)) throw new Error('Vectors must be arrays');
  if (v1.length !== v2.length) throw new Error('Vectors must have same length');
  let s = 0;
  for (let i = 0; i < v1.length; i++) s += v1[i] * v2[i];
  return s;
}

// Check orthogonality for n pairs of vectors
// pairs: array of [v1, v2]
// useProcedure: if true, use procedure-style passing (psHolder), otherwise use function-style
function checkOrthogonality(pairs, useProcedure = true, eps = 1e-10) {
  return pairs.map(([v1, v2]) => {
    if (useProcedure) {
      const holder = { ps: 0 };
      dotProductProcedure(v1, v2, holder);
      return Math.abs(holder.ps) <= eps;
    } else {
      return Math.abs(dotProductFunction(v1, v2)) <= eps;
    }
  });
}

// Example runs
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log('Problem 1 example:');
console.log('Set1 =', set1);
console.log('Set2 =', set2);
console.log('Sum of distinct (symmetric difference) =', sumDistinctElements(set1, set2));

console.log('\nProblem 2 examples:');
const vA = [1, 2, 3];
const vB = [0, 0, 0];
const vC = [2, -1, 0.5];
const vD = [0.5, 1, -6];

console.log('Dot product (function) of vA and vB =', dotProductFunction(vA, vB));
const holder = { ps: 0 };
dotProductProcedure(vA, vB, holder);
console.log('Dot product (procedure) of vA and vB =', holder.ps);

const pairs = [ [vA, vB], [vC, vD], [vA, vC] ];
console.log('Orthogonality using procedure:', checkOrthogonality(pairs, true));
console.log('Orthogonality using function:', checkOrthogonality(pairs, false));

module.exports = {
  sumDistinctElements,
  dotProductProcedure,
  dotProductFunction,
  checkOrthogonality,
};
