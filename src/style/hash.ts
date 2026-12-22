/* eslint-disable no-bitwise */
// MurmurHash2 (32 bit), the hash react-native-web uses for its class names.
// Based on https://github.com/garycourt/murmurhash-js (MIT).
const multiply = (value: number) =>
  (value & 0xffff) * 0x5bd1e995 +
  ((((value >>> 16) * 0x5bd1e995) & 0xffff) << 16);

function murmurhash2(str: string, seed: number) {
  let l = str.length;
  let h = seed ^ l;
  let i = 0;

  while (l >= 4) {
    let k =
      (str.charCodeAt(i) & 0xff) |
      ((str.charCodeAt(i + 1) & 0xff) << 8) |
      ((str.charCodeAt(i + 2) & 0xff) << 16) |
      ((str.charCodeAt(i + 3) & 0xff) << 24);
    k = multiply(k);
    k ^= k >>> 24;
    k = multiply(k);
    h = multiply(h) ^ k;
    l -= 4;
    i += 4;
  }

  if (l >= 3) {
    h ^= (str.charCodeAt(i + 2) & 0xff) << 16;
  }
  if (l >= 2) {
    h ^= (str.charCodeAt(i + 1) & 0xff) << 8;
  }
  if (l >= 1) {
    h ^= str.charCodeAt(i) & 0xff;
    h = multiply(h);
  }

  h ^= h >>> 13;
  h = multiply(h);
  h ^= h >>> 15;

  return h >>> 0;
}

export default function hash(str: string) {
  return murmurhash2(str, 1).toString(36);
}
