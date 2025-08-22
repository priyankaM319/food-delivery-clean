// import userModel from "../models/userModel.js";


// const addToCart = async (req, res) => {
//   try {
//     const userData = await userModel.findById(req.userId);

//     if (!userData) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     // Ensure cartData exists
//     let cartData = userData.cartData || {};

//     if (!cartData[req.body.itemId]) {
//       cartData[req.body.itemId] = 1;
//     } else {
//       cartData[req.body.itemId] += 1;
//     }

//     await userModel.findByIdAndUpdate(req.userId, { cartData });
//     res.json({ success: true, message: "Added to cart" });
//   } catch (error) {
//     console.error("AddToCart Error:", error.message);
//     res.json({ success: false, message: "Error adding to cart" });
//   }
// };

//  const removeFromCart = async (req, res) => {
//   try {
//     const userData = await userModel.findById(req.userId);

//     if (!userData) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

   

//     if (cartData[req.body.itemId] > 0) {
//       cartData[req.body.itemId] = -1;
//     }

//     await userModel.findByIdAndUpdate(req.userId, { cartData });
//     res.json({ success: true, message: "Removed from cart" });
//   } catch (error) {
//     console.error("RemoveFromCart Error:", error.message);
//     res.json({ success: false, message: "Error removing from cart" });
//   }
// };




// const getCart = async (req, res) => {
//   try {
//     const userData = await userModel.findById(req.userId);

//     if (!userData) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     res.json({ success: true, cartData: userData.cartData || {} });
//   } catch (error) {
//     console.error("GetCart Error:", error.message);
//     res.json({ success: false, message: "Error fetching cart" });
//   }
// };

// export { addToCart, removeFromCart, getCart };
import userModel from "../models/userModel.js";

const addToCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.userId);

    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }

    await userModel.findByIdAndUpdate(req.userId, { cartData });
    res.json({ success: true, message: "Added to cart", cartData });
  } catch (error) {
    console.error("AddToCart Error:", error.message);
    res.json({ success: false, message: "Error adding to cart" });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.userId);

    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (cartData[req.body.itemId] > 1) {
      cartData[req.body.itemId] -= 1;
    } else {
      delete cartData[req.body.itemId]; // remove item completely
    }

    await userModel.findByIdAndUpdate(req.userId, { cartData });
    res.json({ success: true, message: "Removed from cart", cartData });
  } catch (error) {
    console.error("RemoveFromCart Error:", error.message);
    res.json({ success: false, message: "Error removing from cart" });
  }
};

const getCart = async (req, res) => {
  try {
    const userData = await userModel.findById(req.userId);

    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, cartData: userData.cartData || {} });
  } catch (error) {
    console.error("GetCart Error:", error.message);
    res.json({ success: false, message: "Error fetching cart" });
  }
};

export { addToCart, removeFromCart, getCart };
