function delayedPromise(value, ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
}
const promises = [
  delayedPromise("A", 1500),
  delayedPromise("B", 3000),
  delayedPromise("C", 2000),
  delayedPromise("D", 4000),
  delayedPromise("E", 1000),
];
Promise.all(promises)
  .then((results) => {
    console.log("Результат всіх промісів:", results);
  })
  .catch((error) => {
    console.error("Сталася помилка:", error);
  });

function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000;
  return delayedPromise(value, delay);
}
const randomPromises = [
  randomDelay("Гравець-1"),
  randomDelay("Гравець-2"),
  randomDelay("Гравець-3"),
  randomDelay("Гравець-4"),
  randomDelay("Гравець-5"),
];
Promise.race(randomPromises)
  .then((result) => {
    console.log("Перший:", result);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });
