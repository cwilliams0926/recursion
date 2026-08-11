const mergeSort = (array) => {
  // base case: single or empty array
  const n = array.length;
  if (n < 2) return array;

  const midpoint = Math.ceil(n / 2);
  const leftHalf = array.slice(0, midpoint);
  const rightHalf = array.slice(midpoint);

  // Sort left half
  const sortedLeft = mergeSort(leftHalf);

  // Sort right half
  const sortedRight = mergeSort(rightHalf);

  // Merge the sorted halves
  return merge(sortedLeft, sortedRight);
};

const merge = (left, right, m = left.length, n = right.length) => {
  let i = 0;
  let j = 0;
  let k = 0;
  let mergedArray = Array.from({ length: m + n });
  while (i < m && j < n) {
    if (left[i] < right[j]) {
      mergedArray[k++] = left[i++];
    } else {
      mergedArray[k++] = right[j++];
    }
  }
  for (; i < m; i++) {
    mergedArray[k++] = left[i];
  }
  for (; j < n; j++) {
    mergedArray[k++] = right[j];
  }
  return mergedArray;
};

export default mergeSort;
