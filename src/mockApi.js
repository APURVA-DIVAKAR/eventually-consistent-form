export function submitForm(data, requestId) {
   
  return new Promise((resolve, reject) => {
    const random = Math.random();

    // Temporary failure
    if (random < 0.3) {
      return setTimeout(() => {
        reject({ status: 503 });
      }, 800);
    }

    // Delayed success
    if (random < 0.6) {
      const delay = 5000 + Math.random() * 5000;
      return setTimeout(() => {
        resolve({ status: 200, requestId });
      }, delay);
    }

    // Immediate success
    return setTimeout(() => {
      resolve({ status: 200, requestId });
    }, 800);
  });
}
