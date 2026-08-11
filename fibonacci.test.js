import { fibs, fibsRec } from './fibonacci';

test('Gives fibonacci number 0', () => {
  expect(fibs(0)).toBe(0);
});

test('Gives fibonacci number 1', () => {
  expect(fibs(1)).toBe(1);
});

test.skip('Gives fibonacci number 2', () => {
  expect(fibs(2)).toBe(1);
});

test.skip('Gives fibonacci number 3', () => {
  expect(fibs(3)).toBe(2);
});

test.skip('Gives fibonacci number 7', () => {
  expect(fibs(7)).toBe(13);
});

test.skip('Recursive: Gives fibonacci number 0', () => {
  expect(fibsRec(0)).toBe(0);
});

test.skip('Recursive: Gives fibonacci number 1', () => {
  expect(fibsRec(1)).toBe(1);
});

test.skip('Recursive: Gives fibonacci number 2', () => {
  expect(fibsRec(2)).toBe(1);
});

test.skip('Recursive: Gives fibonacci number 3', () => {
  expect(fibsRec(3)).toBe(2);
});

test.skip('Recursive: Gives fibonacci number 7', () => {
  expect(fibsRec(7)).toBe(13);
});
