
const {
  randomBytes,
  scrypt,
  timingSafeEqual
} = require('node:crypto');

const { promisify } = require('node:util');

const scryptAsync = promisify(scrypt);

const KEY_LENGTH = 64;

const SCRYPT_OPTIONS = {
  N: 32768,
  r: 8,
  p: 3,
  maxmem: 64 * 1024 * 1024
};

async function hashPassword(password) {
  if (
    typeof password !== 'string' ||
    password.length < 12 ||
    password.length > 128
  ) {
    throw new Error(
      'Password must contain 12 to 128 characters.'
    );
  }

  const salt = randomBytes(32).toString('hex');

  const derivedKey = await scryptAsync(
    password,
    salt,
    KEY_LENGTH,
    SCRYPT_OPTIONS
  );

  return `scrypt:${salt}:${derivedKey.toString('hex')}`;
}

async function verifyPassword(password, storedHash) {
  if (
    typeof password !== 'string' ||
    password.length > 128 ||
    typeof storedHash !== 'string'
  ) {
    return false;
  }

  const parts = storedHash.split(':');

  if (parts.length !== 3) {
    return false;
  }

  const [algorithm, salt, hash] = parts;

  if (
    algorithm !== 'scrypt' ||
    !/^[a-f0-9]{64}$/.test(salt) ||
    !/^[a-f0-9]{128}$/.test(hash)
  ) {
    return false;
  }

  const storedKey = Buffer.from(hash, 'hex');

  const derivedKey = await scryptAsync(
    password,
    salt,
    KEY_LENGTH,
    SCRYPT_OPTIONS
  );

  return timingSafeEqual(storedKey, derivedKey);
}

module.exports = {
  hashPassword,
  verifyPassword
};
