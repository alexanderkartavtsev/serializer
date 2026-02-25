const singleChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@[]^_{|}~"; // 71 символ для односимвольной кодировки чисел 1-71
const doubleChars = "!#$%&()*+,-./:<="; // 16 символов для двусимвольной кодировки (16х16) чисел 72-300

const SINGLE_MAX = singleChars.length - 1;
const DOUBLE_LEN = doubleChars.length;

const MAX_NUMBER = 300;

function serialize(arr) {
  let res = "";
  for (let n of arr) {
    if (n <= SINGLE_MAX) {
      res += singleChars[n - 1];
    } else {
      const index = n - SINGLE_MAX - 1;
      const high = Math.floor(index / DOUBLE_LEN);
      const low = index % DOUBLE_LEN;
      res += doubleChars[high] + doubleChars[low];
    }
  }
  return res;
}

function deserialize(str) {
  const res = [];
  for (let i = 0; i < str.length;) {
    const c = str[i];
    const singleIndex = singleChars.indexOf(c);
    if (singleIndex !== -1) {
      res.push(singleIndex + 1);
      i += 1;
    } else {
      const high = doubleChars.indexOf(str[i]);
      const low = doubleChars.indexOf(str[i+1]);
      const n = SINGLE_MAX + 1 + high * DOUBLE_LEN + low;
      res.push(n);
      i += 2;
    }
  }
  return res;
}

/** Генераторы данных */

function randomArray(len, max = MAX_NUMBER, min = 1) {
  return Array.from({ length: len }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

/** Тесты */

const tests = [
  { name: "Случайные 10 чисел", array: randomArray(10) },
  { name: "Случайные 25 чисел", array: randomArray(25) },
  { name: "Случайные 50 чисел", array: randomArray(50) },
  { name: "Случайные 100 чисел", array: randomArray(100) },
  { name: "Случайные 250 чисел", array: randomArray(250) },
  { name: "Случайные 500 чисел", array: randomArray(500) },
  { name: "Случайные 1000 чисел", array: randomArray(1000) },
  { name: "Все числа 1 знака", array: Array.from({ length: 9 }, (_, i) => i + 1) },
  { name: "Случайные 100 чисел одного знака", array: randomArray(100, 9) },
  { name: "Все числа 2 знака", array: Array.from({ length: 90 }, (_, i) => i + 10) },
  { name: "Случайные 100 чисел 2 знака", array: randomArray(100, 100, 10) },
  { name: "Все числа 3 знака (<=300)", array: Array.from({ length: 201 }, (_, i) => i + 100) },
  { name: "Случайные 100 чисел 3 знака (<= 300)", array: randomArray(100, MAX_NUMBER, 100) },
  { name: "Каждое число по 3 раза (1..300)", array: Array.from({ length: MAX_NUMBER }, (_, n) => Array(3).fill(n + 1)).flat() }
];

tests.forEach((t, idx) => {
  const regular = t.array.join(",");
  const serialized = serialize(t.array);
  const deserialized = deserialize(serialized);

  console.log(`Тест ${idx+1}: ${t.name}`);
  console.log("Обычная длина:", regular.length);
  console.log("Сжатая длина:", serialized.length);
  console.log("Коэффициент сжатия:", (regular.length / serialized.length).toFixed(2));
  console.log("Корректность десериализации:", JSON.stringify(t.array) === JSON.stringify(deserialized));
  console.log("------");
});
