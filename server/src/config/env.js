const required = (name) => {
  const v = process.env[name];
  if (!v || typeof v !== 'string' || !v.trim()) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return v;
};

module.exports = {
  PORT: Number(required('PORT')),
  MONGO_URI: required('MONGO_URI')
};

