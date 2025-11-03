
const express  = require('express');
const mongoose = require('mongoose');

const MenuItem = require('./model/Menuitem.js');
const Category = require('./model/Category');
const User = require('./model/User');
const Order = require('./model/Order');
const { static } = require('express');

const multer = require('multer');
const path = require('path');
// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + path.extname(file.originalname));
    },
  });
  
  const upload = multer({ storage: storage });
  

const conn = "mongodb+srv://pizzata:VWyvLdXItTwQtRh2@cluster0.sapwb2k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(conn, { useNewUrlParser: true, useUnifiedTopology: true });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

var cors = require('cors');

app.use(
    cors({
        origin:true,
      // Allow follow-up middleware to override this CORS for options
      preflightContinue: true,
      credentials: true
    }),
  );

  app.post("/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
  
    // For simplicity, return the path to the uploaded file
    res.status(200).json({ url: `http://localhost:8080/uploads/${req.file.filename}` });
  });

  app.use('/uploads/', static('./uploads/'));
  

function md5(str) {
    return require('crypto').createHash('md5').update(str).digest('hex');
}

app.get('/login', async (req, res) => {
    const { email, password } = req.query;

    const user = await User.findOne({ email, password: md5(password) });

    if (user) {
        if (user.banned) {
            res.send('You are banned!');
            return;
        }

        res.send(user);
    } else {
        res.send('failed');
    }
});

app.get('/users', async (req, res) => {
    const users = await User.find();
    res.send(users);
});

app.get('/ban', async (req, res) => {
    const { email } = req.query;

    const user = await User.findOne({ email });

    if (!user) {
        res.send('failed');
        return;
    }

    user.banned = !user.banned;

    try {
        await user.save();
        res.send(user);
    }
    catch (e) {
        res.send(e.message);
    }
});

app.get('/profile', async (req, res) => {
    const { email } = req.query;

    const user = await User.findOne({ email, banned: false });

    if (user) {
        res.send(user);
    } else {
        res.send('failed');
    }
});

app.get('/categories', async (req, res) => {
    const categories = await Category.find();
    res.send(categories);
});

app.post('/categories', async (req, res) => {
    const { name, restaurantId } = req.body;

    const category = new Category({ name, restaurantId });

    try {
        await category.save();
        res.send(category);
    }
    catch (e) {
        res.send(e.message);
    }
});

app.put('/categories', async (req, res) => {
    const { _id, name, restaurantId } = req.body;

    const category = await Category.findOne({ _id });

    if (!category) {
        res.send('failed');
        return;
    }

    category.name = name;
    category.restaurantId = restaurantId;

    try {
        await category.save();
        res.send(category);
    }
    catch (e) {
        res.send(e.message);
    }
});

app.delete('/categories', async (req, res) => {
    const { _id } = req.body;

    const category = await Category
        .findOne({_id});

    if (!category) {
        res.send('failed');
        return;
    }

    try {
        await category.deleteOne();
        res.send('success');
    }
    catch (e) {
        console.log(e);
        res.send(e.message);
    }
});

app.get('/menuitems', async (req, res) => {
    const items = await MenuItem.find({ });

    res.send(items);
});

app.post('/menuitems',  async (req, res) => {
    const item = new MenuItem({ ...req.body });

    try {
        await item.save();
        res.send(item);
    }
    catch (e) {
        console.log(e);
        res.send(e.message);
    }
});

app.put('/menuitems', async (req, res) => {
    const { _id } = req.body;
    
    try {
        const item = await MenuItem.findByIdAndUpdate(_id, req.body);
        res.send(item);
    } catch (e) {
        console.log(e);
        res.send(e.message);
    }
});

app.delete('/menuitems', async (req, res) => {
    const { _id } = req.body;

    const item = await MenuItem.findById(_id);

    if (!item) {
        res.send('failed');
        return;
    }

    try {
        await item.deleteOne();
        res.send('success');
    }
    catch (e) {
        res.send(e.message);
    }
});

app.get('/register', async (req, res) => {
    const { name, email, password, phone, street, postal, city, country, role } = req.query;

    const user = new User({
        name,
        email,
        password: md5(password),
        phone,
        streetAddress: street,
        postalCode: postal,
        city,
        country,
        role
    });

    if (user.role === 'Restaurant') {
        user.image = "/pizzastandard.png";
    }
    if (user.role === 'User') {
        user.image = "/userstandard.png";
    }

    try {
        await user.save();
        res.send('success');
    }
    catch (e) {
        res.send(e.message);
    }
});

app.get('/orders', async (req, res) => {    
    
    const orders = await Order.find({ });

    if (orders) {
        res.send(orders);
    } else {
        res.send('failed');
    }
});

app.get('/orders/:id', async (req, res) => {
    const { id } = req.params;

    const order = await Order.findOne({ _id: id });

    if (order) {
        res.send(order);
        return;
    }

    res.send('failed');
});

app.put('/orders/:id', async (req, res) => {
    const { id } = req.params;

    const order = await Order.findByIdAndUpdate(id, req.body);

    if (!order) {
        res.send('failed');
        return;
    }

    res.send(order);
});

app.post('/orders', async (req, res) => {    
    const orders = new Order({ ...req.body });

    console.log(orders);

    try {
        await orders.save();
        res.send(orders);
    }
    catch (e) {
        res.send(e.message);
        console.log(e);
    }
});


app.put('/update', async (req, res) => {
    const { name, email, phone, streetAddress, postalCode, city, country, } = req.body;

    const user = await User.findOne({ email: email });

    if (!user) {
        res.send('failed');
        return;
    }

    user.name = name;
    user.phone = phone;
    user.streetAddress = streetAddress;
    user.postalCode = postalCode;
    user.city = city;
    user.country = country;

    try {
        await user.save();
        res.send(user);
    }
    catch (e) {
        res.send(e.message);
    }
});

app.get('/restaurants', async (req, res) => {
    const users = await User.find({ role: 'Restaurant' });
    res.send(users);
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});