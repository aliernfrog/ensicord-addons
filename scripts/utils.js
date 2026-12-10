export function randomNum(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export function randomize(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}