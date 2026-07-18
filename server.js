const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 3000;

// =========================
// FILE PATHS
// =========================

const productsFile = path.join(__dirname, "products.json");
const settingsFile = path.join(__dirname, "settings.json");

// =========================
// MIDDLEWARE
// =========================

app.use(express.json());

app.use(session({

    secret: "TaylorMadeSolutions2026",

    resave: false,

    saveUninitialized: false,

    cookie: {

        maxAge: 1000 * 60 * 60 * 8

    }

}));

// =========================
// PROTECT ADMIN PAGE
// =========================

app.get("/admin.html", (req, res) => {

    if (!req.session.loggedIn) {

        return res.redirect("/login.html");

    }

    res.sendFile(path.join(__dirname, "public", "admin.html"));

});

app.use(express.static(path.join(__dirname, "public")));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// =========================
// MULTER
// =========================

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {

        const uniqueName = Date.now() + "-" + file.originalname;

        cb(null, uniqueName);

    }

});


const upload = multer({
    storage: storage
});

// =========================
// HOME PAGE
// =========================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// =========================
// ADMIN LOGIN
// =========================

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "TaylorMade2026";

app.post("/api/login", (req, res) => {

    const { username, password } = req.body;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {

        req.session.loggedIn = true;

        return res.json({
            success: true,
            message: "Login successful."
        });

    }

    res.json({
        success: false,
        message: "Invalid username or password."
    });

});

// =========================
// ADMIN LOGOUT
// =========================

app.post("/api/logout", (req, res) => {

    req.session.destroy(() => {

        res.json({
            success: true
        });

    });

});

// =========================
// GET PRODUCTS
// =========================

app.get("/api/products", (req, res) => {

    fs.readFile(productsFile, "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                error: "Unable to read products."
            });
        }

        res.json(JSON.parse(data));

    });

});

// =========================
// SAVE PRODUCT
// =========================

app.post("/api/products", upload.array("images"), (req, res) => {

    const newProduct = {
        id: Date.now(),
        ...req.body,
        images: req.files.map(file => file.filename)
    };

    fs.readFile(productsFile, "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                error: "Unable to read products."
            });
        }

        const products = JSON.parse(data);

        products.push(newProduct);

        fs.writeFile(
            productsFile,
            JSON.stringify(products, null, 2),
            (err) => {

                if (err) {
                    return res.status(500).json({
                        error: "Unable to save product."
                    });
                }

                res.json({
                    message: "Product saved successfully!",
                    product: newProduct
                });

            }
        );

    });

});

// =========================
// UPDATE PRODUCT
// =========================

app.put("/api/products/:id", upload.array("images"), (req, res) => {

    const id = Number(req.params.id);

    fs.readFile(productsFile, "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                error: "Unable to read products."
            });
        }

        const products = JSON.parse(data);

        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            return res.status(404).json({
                error: "Product not found."
            });
        }

        products[index] = {
            ...products[index],
            ...req.body,
            images: req.files.length > 0
                ? req.files.map(file => file.filename)
                : products[index].images
        };

        fs.writeFile(
            productsFile,
            JSON.stringify(products, null, 2),
            (err) => {

                if (err) {
                    return res.status(500).json({
                        error: "Unable to update product."
                    });
                }

                res.json({
                    message: "Product updated successfully!"
                });

            }
        );

    });

});

// =========================
// DELETE PRODUCT
// =========================

app.delete("/api/products/:id", (req, res) => {

    const id = Number(req.params.id);

    fs.readFile(productsFile, "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                error: "Unable to read products."
            });
        }

        const products = JSON.parse(data);

        const product = products.find(p => p.id === id);

        if (!product) {
            return res.status(404).json({
                error: "Product not found."
            });
        }

        if (product.images && product.images.length > 0) {

            product.images.forEach(image => {

                const imagePath = path.join(__dirname, "uploads", image);

                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath);
                }

            });

        }

        const updatedProducts = products.filter(p => p.id !== id);

        fs.writeFile(
            productsFile,
            JSON.stringify(updatedProducts, null, 2),
            (err) => {

                if (err) {
                    return res.status(500).json({
                        error: "Unable to delete product."
                    });
                }

                res.json({
                    message: "Product deleted successfully."
                });

            }
        );

    });

});

// =========================
// GET SETTINGS
// =========================

app.get("/api/settings", (req, res) => {

    fs.readFile(settingsFile, "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                error: "Unable to read settings."
            });
        }

        res.json(JSON.parse(data));

    });

});

// =========================
// SAVE SETTINGS
// =========================

app.put("/api/settings", upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "favicon", maxCount: 1 },
    { name: "heroImage", maxCount: 1 }
]), (req, res) => {

    fs.readFile(settingsFile, "utf8", (err, data) => {

        if (err) {
            return res.status(500).json({
                error: "Unable to read settings."
            });
        }

        const settings = JSON.parse(data);

        const updatedSettings = {
            ...settings,
            ...req.body
        };

        if (req.files.logo) {
    updatedSettings.logo = req.files.logo[0].filename;
}


if (req.files.favicon) {
    updatedSettings.favicon = req.files.favicon[0].filename;
}


if (req.files.heroImage) {
    updatedSettings.heroImage = req.files.heroImage[0].filename;
}

        fs.writeFile(
            settingsFile,
            JSON.stringify(updatedSettings, null, 2),
            (err) => {

                if (err) {
                    return res.status(500).json({
                        error: "Unable to save settings."
                    });
                }

                res.json({
                    message: "Settings saved successfully!"
                });
            }
        );

    });

});

// =========================
// START SERVER
// =========================

app.listen(PORT, () => {
    console.log(`TaylorMade Solutions is running at http://localhost:${PORT}`);
});