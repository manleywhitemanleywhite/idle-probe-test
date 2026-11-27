module.exports = async (req, res) => {
  const t0 = Date.now();
  const want = Number(req.query.s || 310);
  await new Promise((r) => setTimeout(r, want * 1000));
  res.status(200).json({ slept: (Date.now() - t0) / 1000, want });
};
