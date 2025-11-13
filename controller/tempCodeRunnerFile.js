async function AddHome(req, res) {
  const { property_name, price, owner, size, locality } = req.body;

  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  const token = req.cookies?.uid;
  
  if (!token) return res.redirect("/login");

  // ✅ Decode token to get user ID
  const decoded = jwt.verify(token, SECRET_KEY);
  const user = await User.findById(decoded._id); // This returns a Mongoose doc

  user.profileImage = req.file.path; // Store image path in DB

  const home = new Home({
    property_name: property_name,
    price: price,
    owner: owner,
    size: size,
    locality: locality,
    image: req.file ? req.file.filename : undefined,
  });
  await home.save();
  return res.redirect("/home/showhome")
}