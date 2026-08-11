import mergeSort from './mergeSort';

test('Sorts empty array', () => {
  expect(mergeSort([])).toBe([]);
});

test.skip('Sorts array of length 1', () => {
  expect(mergeSort([73])).toBe([73]);
});

test.skip('Sorts an already sorted array', () => {
  expect(mergeSort([1, 2, 3, 4, 5])).toBe([1, 2, 3, 4, 5]);
});

test.skip('Sorts a long unsorted array', () => {
  expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toBe([0, 1, 1, 2, 3, 5, 8, 13]);
});

test.skip('Sorts an array of big numbers', () => {
  expect(mergeSort([105, 79, 100, 110])).toBe([79, 100, 105, 110]);
});
