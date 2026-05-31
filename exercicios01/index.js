const arrayUtils = require('./arrayutils');

const sampleArray = [1, 2, 3, 4, 5];
const sampleArray2 = [5, 4, 3, 2, 1];
const sampleValue = 2;

const exportsObject = typeof arrayUtils === 'function' ? { default: arrayUtils } : arrayUtils;

console.log('Demonstrando o funcionamento de cada função do arquivo arrayutils.js');

Object.entries(exportsObject).forEach(([key, fn]) => {
  if (typeof fn !== 'function') {
    console.log(`${key}: valor exportado não é uma função`, fn);
    return;
  }

  const args = [];

  if (fn.length === 0) {
    // sem argumentos
  } else if (fn.length === 1) {
    args.push(sampleArray);
  } else if (fn.length === 2) {
    args.push(sampleArray, sampleValue);
  } else {
    args.push(sampleArray, sampleArray2, sampleValue);
  }

  try {
    const result = fn(...args);
    console.log(`${key}(${args.map(JSON.stringify).join(', ')}) =>`, result);
  } catch (error) {
    console.log(`${key}(${args.map(JSON.stringify).join(', ')}) => erro: ${error.message}`);
  }
});
