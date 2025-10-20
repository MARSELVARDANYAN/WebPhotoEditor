import axios from "axios";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

export const facebookAuth = async (req, res) => {
  const { code } = req.query;

  try {
    const tokenResponse = await axios.get(
      `https://graph.facebook.com/v17.0/oauth/access_token`, {
        params: {
          client_id: process.env.FACEBOOK_APP_ID,
          client_secret: process.env.FACEBOOK_APP_SECRET,
          redirect_uri: process.env.FACEBOOK_REDIRECT_URI,
          code,
        },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    const profileResponse = await axios.get(
      `https://graph.facebook.com/me`,
      {
        params: {
          fields: "id,name,email,picture",
          access_token: accessToken,
        },
      }
    );

    const { id, name, email, picture } = profileResponse.data;
    
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email,
        password: null,
        avatar_url: picture?.data?.url,
        facebookId: id,
      });
    }
    
    console.log(user);
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.redirect(`http://localhost:5173/auth/success/facebook?token=${token}&id=${user._id}`);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ message: "Facebook login failed" });
  }
};

export const googleAuth = async (req, res) => {
  const { code } = req.query;

  try {
    // 🔹 1. Get access token from Google
    const tokenResponse = await axios.post(
      "https://oauth2.googleapis.com/token",
      {
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        grant_type: "authorization_code",
        code,
      }
    );

    const { access_token } = tokenResponse.data;

    const profileResponse = await axios.get("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    const { id, name, email, picture } = profileResponse.data;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email,
        googleId: id,
        profilePic: picture,
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    const encodedUser = Buffer.from(
      JSON.stringify({
        id: user._id,
        name: user.name,
        email: user.email,
        picture: user.profilePic,
      })
    ).toString("base64");

    res.redirect(`http://localhost:5173/auth/success/google?token=${token}&user=${encodedUser}`);
  } catch (error) {
    console.error("Google Auth Error:", error.response?.data || error.message);
    res.status(500).json({ message: "Google login failed" });
  }
};

export const appleAuthMock = async (req, res) => {
  try {
    const mockUser = {
      id: "apple-mock-12345",
      name: "Apple Test User",
      email: "appleuser@example.com",
      picture: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fstock.adobe.com%2Fsearch%3Fk%3Dicon%2Bprofile%2Bpicture&psig=AOvVaw2_p7BUx9EbU88_j64KstxD&ust=1760792272758000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKDJku-kq5ADFQAAAAAdAAAAABAE",
    };

    const token = jwt.sign({ id: mockUser.id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    const encodedUser = Buffer.from(JSON.stringify(mockUser)).toString("base64");

    res.redirect(`http://localhost:5173/auth/success/apple?token=${token}&user=${encodedUser}`);
  } catch (error) {
    console.error("Apple mock auth failed:", error);
    res.status(500).json({ message: "Apple mock login failed" });
  }
};
